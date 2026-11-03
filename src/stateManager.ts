/**
 * Skillyar State Manager (stateManager.ts)
 * Unified offline-first application store coordinating:
 * - Skills repository
 * - Workspace profiles
 * - Freemium / Pro license system
 * - Local agent file synchronization
 * - Cloud Gist sync
 */

import { AgentFileSyncManager } from './agentFileSync.js';
import { GistSyncClient } from './gistSync.js';
import { FeatureGateEnforcer, LicenseSystem } from './licenseSystem.js';
import { SkillStoreAndBundles } from './skillStoreAndBundles.js';
import { UniversalSkillTranslator } from './skillTranslator.js';
import {
  CompiledSkillFile,
  DiskSyncResult,
  LicenseVerificationResult,
  SkillyarBackup,
  TargetAgent,
  UniversalSkill,
  Workspace,
} from './types.js';
import { DefaultStorageAdapter, StorageAdapter, WorkspaceManager } from './workspaceManager.js';

export type StateEventType =
  | 'skills-changed'
  | 'workspace-changed'
  | 'license-changed'
  | 'sync-completed';

export type StateListener = (event: { type: StateEventType; data?: any }) => void;

export class SkillyarStateManager {
  private static readonly SKILLS_STORAGE_KEY = 'skillyar_skills';
  private static readonly LICENSE_KEY_STORAGE = 'skillyar_license_key';
  private static readonly LICENSE_EMAIL_STORAGE = 'skillyar_license_email';

  private skills: Map<string, UniversalSkill> = new Map();
  private storage: StorageAdapter;
  private listeners: Set<StateListener> = new Set();

  public readonly workspaceManager: WorkspaceManager;
  public readonly gistSync: GistSyncClient;
  public readonly bundlesAndStore: SkillStoreAndBundles;
  public readonly fileSync: AgentFileSyncManager;
  public readonly featureGate: FeatureGateEnforcer;

  private isPro = false;
  private currentLicense: LicenseVerificationResult | null = null;

  constructor(options?: {
    storageAdapter?: StorageAdapter;
    projectDir?: string;
    homeDir?: string;
  }) {
    this.storage = options?.storageAdapter || new DefaultStorageAdapter();
    this.workspaceManager = new WorkspaceManager(this.storage);
    this.gistSync = new GistSyncClient(this.storage);
    this.bundlesAndStore = new SkillStoreAndBundles(this.storage);
    this.fileSync = new AgentFileSyncManager({
      projectDir: options?.projectDir,
      homeDir: options?.homeDir,
    });
    this.featureGate = new FeatureGateEnforcer(false);

    this.loadState();
  }

  private loadState(): void {
    // 1. Load skills
    const rawSkills = this.storage.getItem(SkillyarStateManager.SKILLS_STORAGE_KEY) as string | null;
    if (rawSkills) {
      try {
        const arr: UniversalSkill[] = JSON.parse(rawSkills);
        for (const s of arr) {
          this.skills.set(s.id, s);
        }
      } catch {
        // Corrupted JSON
      }
    }

    // 2. Load license if saved
    const savedEmail = this.storage.getItem(SkillyarStateManager.LICENSE_EMAIL_STORAGE) as string | null;
    const savedKey = this.storage.getItem(SkillyarStateManager.LICENSE_KEY_STORAGE) as string | null;

    if (savedEmail && savedKey) {
      // Fire-and-forget verification
      this.verifyAndApplyLicense(savedEmail, savedKey).catch(() => {
        // Fallback to free
      });
    }
  }

  private persistSkills(): void {
    const arr = Array.from(this.skills.values());
    this.storage.setItem(SkillyarStateManager.SKILLS_STORAGE_KEY, JSON.stringify(arr, null, 2));
    this.emit('skills-changed', { skills: arr });
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(type: StateEventType, data?: any): void {
    for (const listener of this.listeners) {
      try {
        listener({ type, data });
      } catch {
        // Ignore listener exceptions
      }
    }
  }

  // --- Skill Management ---

  public getAllSkills(): UniversalSkill[] {
    return Array.from(this.skills.values());
  }

  public getSkill(id: string): UniversalSkill | undefined {
    return this.skills.get(id);
  }

  public getActiveSkills(): UniversalSkill[] {
    return this.getAllSkills().filter((s) => s.isActive);
  }

  public addSkill(skill: UniversalSkill): UniversalSkill {
    const existing = this.skills.get(skill.id);
    const toSave: UniversalSkill = {
      ...skill,
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.skills.set(skill.id, toSave);
    this.persistSkills();
    return toSave;
  }

  public updateSkill(id: string, updates: Partial<UniversalSkill>): UniversalSkill {
    const existing = this.skills.get(id);
    if (!existing) {
      throw new Error(`Skill with id "${id}" does not exist.`);
    }

    const updated: UniversalSkill = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.skills.set(id, updated);
    this.persistSkills();
    return updated;
  }

  public removeSkill(id: string): boolean {
    const deleted = this.skills.delete(id);
    if (deleted) {
      this.persistSkills();
    }
    return deleted;
  }

  public toggleSkillActive(id: string, isActive?: boolean): { skill: UniversalSkill; diskResults: DiskSyncResult[] } {
    const skill = this.skills.get(id);
    if (!skill) {
      throw new Error(`Skill with id "${id}" not found.`);
    }

    const nextState = isActive !== undefined ? isActive : !skill.isActive;

    if (nextState) {
      const activeCount = this.getActiveSkills().length;
      const check = this.featureGate.canActivateSkill(activeCount);
      if (!check.allowed) {
        throw new Error(check.reason);
      }
    }

    skill.isActive = nextState;
    skill.updatedAt = new Date().toISOString();
    this.skills.set(id, skill);
    this.persistSkills();

    // Sync to disk for supported target agents
    const diskResults: DiskSyncResult[] = [];
    for (const agent of skill.targetAgents) {
      const res = this.fileSync.toggleSkillOnDisk(skill, agent, nextState);
      diskResults.push(res);
    }

    return { skill, diskResults };
  }

  // --- Workspace Integration ---

  public activateWorkspace(workspaceId: string): { workspace: Workspace; updatedSkills: UniversalSkill[] } {
    const res = this.workspaceManager.activateWorkspace(workspaceId, this.getAllSkills());
    for (const skill of res.updatedSkills) {
      this.skills.set(skill.id, skill);
    }
    this.persistSkills();
    this.emit('workspace-changed', { workspace: res.workspace });
    return { workspace: res.workspace, updatedSkills: res.updatedSkills };
  }

  public saveCurrentStateAsWorkspace(name: string, projectDirectoryPath: string): Workspace {
    const workspacesCount = this.workspaceManager.listWorkspaces().length;
    const check = this.featureGate.canCreateWorkspace(workspacesCount);
    if (!check.allowed) {
      throw new Error(check.reason);
    }

    const activeSkills = this.getActiveSkills();
    const ws = this.workspaceManager.saveCurrentStateAsWorkspace(
      name,
      projectDirectoryPath,
      activeSkills.map((s) => s.id)
    );
    this.emit('workspace-changed', { workspace: ws });
    return ws;
  }

  // --- License & Pro Features ---

  public async verifyAndApplyLicense(email: string, licenseKey: string): Promise<LicenseVerificationResult> {
    const result = await LicenseSystem.verifyLicenseKey(email, licenseKey);

    if (result.isValid && result.isPro) {
      this.isPro = true;
      this.currentLicense = result;
      this.featureGate.setPro(true);

      this.storage.setItem(SkillyarStateManager.LICENSE_EMAIL_STORAGE, email);
      this.storage.setItem(SkillyarStateManager.LICENSE_KEY_STORAGE, licenseKey);
    } else {
      this.isPro = false;
      this.currentLicense = result;
      this.featureGate.setPro(false);
    }

    this.emit('license-changed', { license: result });
    return result;
  }

  public getLicenseStatus(): { isPro: boolean; license: LicenseVerificationResult | null } {
    return {
      isPro: this.isPro,
      license: this.currentLicense,
    };
  }

  // --- Translation Dispatcher ---

  public translateSkill(skillId: string, targets?: TargetAgent[]): Record<TargetAgent, CompiledSkillFile> {
    this.featureGate.assertUniversalTranslator();
    const skill = this.skills.get(skillId);
    if (!skill) {
      throw new Error(`Skill "${skillId}" not found.`);
    }
    return UniversalSkillTranslator.compileUniversalSkill(skill, targets);
  }

  // --- Cloud Gist Sync Dispatcher ---

  public async pushBackupToGist(): Promise<any> {
    this.featureGate.assertGistSync();
    const backup: SkillyarBackup = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      skills: this.getAllSkills(),
      workspaces: this.workspaceManager.listWorkspaces(),
      agentPaths: {
        'claude-code': '~/.claude/skills',
        antigravity: '~/.gemini/config/skills',
        cursor: '~/.cursor/rules',
      },
    };
    const res = await this.gistSync.pushToGist(backup);
    this.emit('sync-completed', res);
    return res;
  }

  public async pullBackupFromGist(): Promise<SkillyarBackup> {
    this.featureGate.assertGistSync();
    const backup = await this.gistSync.pullFromGist();
    for (const skill of backup.skills) {
      this.skills.set(skill.id, skill);
    }
    this.persistSkills();
    this.emit('sync-completed', { pulled: true, skillsCount: backup.skills.length });
    return backup;
  }
}
