/**
 * Local Agent File-System Synchronizer (agentFileSync.ts)
 * Synchronizes skills with local developer environment:
 * - Configurable global & project directories:
 *   - Claude Code (~/.claude/skills/ & <project>/.claude/skills/)
 *   - Google Antigravity (~/.gemini/antigravity/skills/ or ~/.gemini/config/skills/ & <project>/.agents/skills/)
 *   - Cursor (~/.cursor/rules/ & <project>/.cursor/rules/)
 *   - Codex (<project>/.codex/skills/)
 * - scanExistingSkills(): reads raw files from disk into UniversalSkill app state
 * - toggleSkillOnDisk(skill, targetAgent, isActive): writes or removes skill files directly on disk
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';
import { AgentDirectoryConfig, DiskSyncResult, ScannedSkillResult, TargetAgent, UniversalSkill } from './types.js';
import { UniversalSkillTranslator } from './skillTranslator.js';

export interface FileSystemAdapter {
  existsSync(p: string): boolean;
  mkdirSync(p: string, options?: { recursive?: boolean }): void;
  readFileSync(p: string, encoding: string): string;
  writeFileSync(p: string, content: string, encoding?: string): void;
  unlinkSync(p: string): void;
  readdirSync(p: string): string[];
  statSync(p: string): { isDirectory(): boolean; isFile(): boolean };
}

export class NodeFileSystemAdapter implements FileSystemAdapter {
  public existsSync(p: string): boolean {
    return fs.existsSync(p);
  }
  public mkdirSync(p: string, options?: { recursive?: boolean }): void {
    fs.mkdirSync(p, options);
  }
  public readFileSync(p: string, encoding = 'utf-8'): string {
    return fs.readFileSync(p, encoding as BufferEncoding);
  }
  public writeFileSync(p: string, content: string, encoding = 'utf-8'): void {
    fs.writeFileSync(p, content, encoding as BufferEncoding);
  }
  public unlinkSync(p: string): void {
    fs.unlinkSync(p);
  }
  public readdirSync(p: string): string[] {
    return fs.readdirSync(p);
  }
  public statSync(p: string): { isDirectory(): boolean; isFile(): boolean } {
    return fs.statSync(p);
  }
}

/**
 * Virtual In-Memory File System (for browser or unit testing)
 */
export class MemoryFileSystemAdapter implements FileSystemAdapter {
  private files = new Map<string, string>();
  private dirs = new Set<string>();

  constructor() {
    this.dirs.add('/');
  }

  public existsSync(p: string): boolean {
    const normalized = path.normalize(p);
    return this.files.has(normalized) || this.dirs.has(normalized);
  }

  public mkdirSync(p: string): void {
    let current = path.normalize(p);
    while (current && current !== path.dirname(current)) {
      this.dirs.add(current);
      current = path.dirname(current);
    }
  }

  public readFileSync(p: string): string {
    const normalized = path.normalize(p);
    const content = this.files.get(normalized);
    if (content === undefined) {
      throw new Error(`ENOENT: no such file, open '${p}'`);
    }
    return content;
  }

  public writeFileSync(p: string, content: string): void {
    const normalized = path.normalize(p);
    this.mkdirSync(path.dirname(normalized));
    this.files.set(normalized, content);
  }

  public unlinkSync(p: string): void {
    const normalized = path.normalize(p);
    if (!this.files.delete(normalized)) {
      throw new Error(`ENOENT: no such file, unlink '${p}'`);
    }
  }

  public readdirSync(p: string): string[] {
    const normalized = path.normalize(p);
    const results = new Set<string>();

    for (const filePath of this.files.keys()) {
      if (path.dirname(filePath) === normalized) {
        results.add(path.basename(filePath));
      }
    }
    for (const dirPath of this.dirs) {
      if (path.dirname(dirPath) === normalized && dirPath !== normalized) {
        results.add(path.basename(dirPath));
      }
    }
    return Array.from(results);
  }

  public statSync(p: string): { isDirectory(): boolean; isFile(): boolean } {
    const normalized = path.normalize(p);
    const isDir = this.dirs.has(normalized);
    const isFile = this.files.has(normalized);
    if (!isDir && !isFile) {
      throw new Error(`ENOENT: no such file or directory, stat '${p}'`);
    }
    return {
      isDirectory: () => isDir,
      isFile: () => isFile,
    };
  }
}

export class AgentFileSyncManager {
  private fsAdapter: FileSystemAdapter;
  private homeDir: string;
  private projectDir: string;

  public static readonly DEFAULT_CONFIGS: Record<TargetAgent, AgentDirectoryConfig> = {
    'claude-code': {
      agent: 'claude-code',
      globalPath: path.join('~', '.claude', 'skills'),
      projectRelativePath: path.join('.claude', 'skills'),
      defaultFilename: 'SKILL.md',
    },
    antigravity: {
      agent: 'antigravity',
      globalPath: path.join('~', '.gemini', 'config', 'skills'),
      projectRelativePath: path.join('.agents', 'skills'),
      defaultFilename: 'SKILL.md',
    },
    cursor: {
      agent: 'cursor',
      globalPath: path.join('~', '.cursor', 'rules'),
      projectRelativePath: path.join('.cursor', 'rules'),
      defaultFilename: 'rule.mdc',
    },
    codex: {
      agent: 'codex',
      globalPath: path.join('~', '.codex', 'skills'),
      projectRelativePath: path.join('.codex', 'skills'),
      defaultFilename: 'skill.json',
    },
    'gemini-cli': {
      agent: 'gemini-cli',
      globalPath: path.join('~', '.agents', 'skills'),
      projectRelativePath: path.join('.agents', 'skills'),
      defaultFilename: 'SKILL.md',
    },
    opencode: {
      agent: 'opencode',
      globalPath: path.join('~', '.config', 'opencode', 'skills'),
      projectRelativePath: path.join('.opencode', 'skills'),
      defaultFilename: 'SKILL.md',
    },
    hermes: {
      agent: 'hermes',
      globalPath: path.join('~', '.hermes', 'skills'),
      projectRelativePath: path.join('.hermes', 'skills'),
      defaultFilename: 'SKILL.md',
    },
  };

  private configs: Record<TargetAgent, AgentDirectoryConfig>;

  constructor(
    options?: {
      fsAdapter?: FileSystemAdapter;
      homeDir?: string;
      projectDir?: string;
      customConfigs?: Partial<Record<TargetAgent, Partial<AgentDirectoryConfig>>>;
    }
  ) {
    this.fsAdapter = options?.fsAdapter || new NodeFileSystemAdapter();
    this.homeDir = options?.homeDir || os.homedir();
    this.projectDir = options?.projectDir || process.cwd();

    this.configs = { ...AgentFileSyncManager.DEFAULT_CONFIGS };
    if (options?.customConfigs) {
      for (const [agent, cfg] of Object.entries(options.customConfigs)) {
        if (cfg) {
          this.configs[agent as TargetAgent] = {
            ...this.configs[agent as TargetAgent],
            ...cfg,
          };
        }
      }
    }
  }

  public resolvePath(p: string, baseDir?: string): string {
    if (p.startsWith('~')) {
      return path.join(this.homeDir, p.slice(1));
    }
    if (path.isAbsolute(p)) {
      return p;
    }
    return path.join(baseDir || this.projectDir, p);
  }

  public setProjectDirectory(projectDir: string): void {
    this.projectDir = projectDir;
  }

  public getProjectDirectory(): string {
    return this.projectDir;
  }

  /**
   * Scan existing skills on disk for specified target agents
   */
  public scanExistingSkills(agents: TargetAgent[] = ['claude-code', 'antigravity', 'cursor', 'codex']): ScannedSkillResult[] {
    const results: ScannedSkillResult[] = [];

    for (const agent of agents) {
      const config = this.configs[agent];
      if (!config) continue;

      // 1. Scan Global Directory
      const globalDir = this.resolvePath(config.globalPath);
      this.scanDirectory(globalDir, agent, 'global', results);

      // 2. Scan Project Directory
      const projDir = this.resolvePath(config.projectRelativePath, this.projectDir);
      this.scanDirectory(projDir, agent, 'project', results);
    }

    return results;
  }

  private scanDirectory(
    dirPath: string,
    agent: TargetAgent,
    source: 'global' | 'project',
    accumulator: ScannedSkillResult[]
  ): void {
    if (!this.fsAdapter.existsSync(dirPath)) {
      return;
    }

    try {
      const items = this.fsAdapter.readdirSync(dirPath);

      for (const item of items) {
        if (item.startsWith('.')) continue;

        const fullPath = path.join(dirPath, item);
        const stat = this.fsAdapter.statSync(fullPath);

        if (stat.isDirectory()) {
          // Folder structure e.g. ~/.claude/skills/my-skill/SKILL.md
          const skillFile = path.join(fullPath, 'SKILL.md');
          if (this.fsAdapter.existsSync(skillFile)) {
            this.parseAndAdd(skillFile, agent, source, item, accumulator);
          } else {
            // Check for json or mdc
            const jsonFile = path.join(fullPath, `${item}.json`);
            if (this.fsAdapter.existsSync(jsonFile)) {
              this.parseAndAdd(jsonFile, agent, source, item, accumulator);
            }
          }
        } else if (stat.isFile()) {
          // Flat file e.g. ~/.cursor/rules/skill.mdc or ~/.claude/skills/skill.md
          if (item.endsWith('.md') || item.endsWith('.mdc') || item.endsWith('.json')) {
            const fallbackId = path.basename(item, path.extname(item));
            this.parseAndAdd(fullPath, agent, source, fallbackId, accumulator);
          }
        }
      }
    } catch {
      // Ignore scan permission or missing directory errors
    }
  }

  private parseAndAdd(
    filePath: string,
    agent: TargetAgent,
    source: 'global' | 'project',
    fallbackId: string,
    accumulator: ScannedSkillResult[]
  ): void {
    try {
      const content = this.fsAdapter.readFileSync(filePath, 'utf-8');
      let skill: UniversalSkill;

      switch (agent) {
        case 'claude-code':
          skill = UniversalSkillTranslator.parseFromClaudeCode(content, fallbackId);
          break;
        case 'antigravity':
          skill = UniversalSkillTranslator.parseFromAntigravity(content, fallbackId);
          break;
        case 'cursor':
          skill = UniversalSkillTranslator.parseFromCursor(content, fallbackId);
          break;
        case 'codex':
          skill = UniversalSkillTranslator.parseFromCodex(content, fallbackId);
          break;
        case 'gemini-cli':
        case 'opencode':
        case 'hermes':
        default:
          skill = UniversalSkillTranslator.parseFromClaudeCode(content, fallbackId);
          break;
      }

      skill.isActive = true;
      accumulator.push({
        agent,
        filePath,
        skill,
        source,
      });
    } catch {
      // Failed to parse individual file, skip
    }
  }

  /**
   * Toggle skill on disk:
   * If isActive === true -> compiles and writes skill file
   * If isActive === false -> removes or disables the skill file
   */
  public toggleSkillOnDisk(
    skill: UniversalSkill,
    targetAgent: TargetAgent,
    isActive: boolean,
    targetScope: 'global' | 'project' = 'project'
  ): DiskSyncResult {
    const config = this.configs[targetAgent];
    if (!config) {
      return {
        skillId: skill.id,
        agent: targetAgent,
        action: 'skipped',
        filePath: '',
        success: false,
        error: `Unknown agent: ${targetAgent}`,
      };
    }

    const baseDir =
      targetScope === 'global'
        ? this.resolvePath(config.globalPath)
        : this.resolvePath(config.projectRelativePath, this.projectDir);

    let targetFilePath: string;
    if (targetAgent === 'cursor') {
      targetFilePath = path.join(baseDir, `${skill.id}.mdc`);
    } else if (targetAgent === 'codex') {
      targetFilePath = path.join(baseDir, `${skill.id}.json`);
    } else {
      // Claude Code and Antigravity standard: <baseDir>/<skillId>/SKILL.md
      targetFilePath = path.join(baseDir, skill.id, 'SKILL.md');
    }

    try {
      if (isActive) {
        // Compile and write
        const compiled = UniversalSkillTranslator.compileSkillForAgent(skill, targetAgent);
        const parentDir = path.dirname(targetFilePath);

        if (!this.fsAdapter.existsSync(parentDir)) {
          this.fsAdapter.mkdirSync(parentDir, { recursive: true });
        }

        this.fsAdapter.writeFileSync(targetFilePath, compiled.content, 'utf-8');

        return {
          skillId: skill.id,
          agent: targetAgent,
          action: 'created',
          filePath: targetFilePath,
          success: true,
        };
      } else {
        // Deactivate: remove file if present
        if (this.fsAdapter.existsSync(targetFilePath)) {
          this.fsAdapter.unlinkSync(targetFilePath);
          return {
            skillId: skill.id,
            agent: targetAgent,
            action: 'removed',
            filePath: targetFilePath,
            success: true,
          };
        }

        return {
          skillId: skill.id,
          agent: targetAgent,
          action: 'skipped',
          filePath: targetFilePath,
          success: true,
        };
      }
    } catch (err: any) {
      return {
        skillId: skill.id,
        agent: targetAgent,
        action: isActive ? 'created' : 'removed',
        filePath: targetFilePath,
        success: false,
        error: err.message,
      };
    }
  }

  /**
   * Synchronize all active skills for target agents
   */
  public syncAllSkills(
    skills: UniversalSkill[],
    targetAgents: TargetAgent[],
    scope: 'global' | 'project' = 'project'
  ): DiskSyncResult[] {
    const results: DiskSyncResult[] = [];

    for (const skill of skills) {
      for (const agent of targetAgents) {
        const isActive = skill.isActive ?? false;
        const result = this.toggleSkillOnDisk(skill, agent, isActive, scope);
        results.push(result);
      }
    }

    return results;
  }
}
