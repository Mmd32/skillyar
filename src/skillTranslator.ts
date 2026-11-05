/**
 * Universal Skill Translator & Parser (skillTranslator.ts)
 * Bidirectional conversion between UniversalSkill and agent-specific formats:
 * - Claude Code (SKILL.md with YAML frontmatter)
 * - Google Antigravity (Structured skill format)
 * - Cursor (.cursorrules / .mdc)
 * - Codex / Generic JSON/Markdown
 */

import { CompiledSkillFile, TargetAgent, UniversalSkill } from './types.js';

/**
 * Lightweight zero-dependency YAML frontmatter parser and serializer
 */
export class YamlFrontmatter {
  public static parse(content: string): { data: Record<string, any>; body: string } {
    const trimmed = content.trimStart();
    if (!trimmed.startsWith('---')) {
      return { data: {}, body: content };
    }

    const endIdx = trimmed.indexOf('\n---', 3);
    if (endIdx === -1) {
      return { data: {}, body: content };
    }

    const rawYaml = trimmed.slice(3, endIdx).trim();
    const body = trimmed.slice(endIdx + 4).replace(/^\r?\n/, '');

    const data: Record<string, any> = {};
    const lines = rawYaml.split(/\r?\n/);
    let currentKey: string | null = null;
    let inArray = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmedLine = line.trim();

      if (!trimmedLine || trimmedLine.startsWith('#')) {
        continue;
      }

      if (trimmedLine.startsWith('- ') && currentKey) {
        const itemVal = trimmedLine.slice(2).trim().replace(/^['"]|['"]$/g, '');
        if (!Array.isArray(data[currentKey])) {
          data[currentKey] = [];
        }
        data[currentKey].push(itemVal);
        inArray = true;
        continue;
      }

      const colonIdx = line.indexOf(':');
      if (colonIdx !== -1) {
        const key = line.slice(0, colonIdx).trim();
        const rawVal = line.slice(colonIdx + 1).trim();

        currentKey = key;
        inArray = false;

        if (rawVal === '' || rawVal === '[]') {
          data[key] = [];
        } else if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
          // Inline array e.g. [read_file, write_file]
          const items = rawVal
            .slice(1, -1)
            .split(',')
            .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
            .filter(Boolean);
          data[key] = items;
        } else if (rawVal === 'true' || rawVal === 'false') {
          data[key] = rawVal === 'true';
        } else if (!isNaN(Number(rawVal))) {
          data[key] = Number(rawVal);
        } else {
          // Unquote string
          data[key] = rawVal.replace(/^['"]|['"]$/g, '');
        }
      }
    }

    return { data, body };
  }

  public static stringify(data: Record<string, any>, body: string): string {
    const yamlLines: string[] = ['---'];

    for (const [key, value] of Object.entries(data)) {
      if (value === undefined || value === null) continue;

      if (Array.isArray(value)) {
        if (value.length === 0) {
          yamlLines.push(`${key}: []`);
        } else {
          yamlLines.push(`${key}:`);
          for (const item of value) {
            yamlLines.push(`  - ${String(item)}`);
          }
        }
      } else if (typeof value === 'boolean' || typeof value === 'number') {
        yamlLines.push(`${key}: ${value}`);
      } else {
        const strVal = String(value);
        if (strVal.includes('\n') || strVal.includes(':') || strVal.includes('#')) {
          yamlLines.push(`${key}: "${strVal.replace(/"/g, '\\"')}"`);
        } else {
          yamlLines.push(`${key}: ${strVal}`);
        }
      }
    }

    yamlLines.push('---');
    return `${yamlLines.join('\n')}\n\n${body.trim()}\n`;
  }
}

/**
 * Universal Skill Translator & Parser
 */
export class UniversalSkillTranslator {
  /**
   * 1. CLAUDE CODE COMPILER & PARSER
   * Standard: SKILL.md with YAML frontmatter containing name, description, tools, triggers
   */
  public static compileToClaudeCode(skill: UniversalSkill): CompiledSkillFile {
    const frontmatterData: Record<string, any> = {
      name: skill.id || skill.name.toLowerCase().replace(/\s+/g, '-'),
      description: skill.description,
      version: skill.version || '1.0.0',
    };

    if (skill.triggers && skill.triggers.length > 0) {
      frontmatterData.triggers = skill.triggers;
    }

    if (skill.allowedTools && skill.allowedTools.length > 0) {
      frontmatterData.allowed_tools = skill.allowedTools;
    }

    const body = `# ${skill.name}\n\n${skill.description}\n\n## Instructions\n\n${skill.instructions.trim()}\n`;
    const content = YamlFrontmatter.stringify(frontmatterData, body);

    return {
      agent: 'claude-code',
      filename: 'SKILL.md',
      relativePath: `.claude/skills/${skill.id}/SKILL.md`,
      content,
      format: 'yaml-frontmatter',
    };
  }

  public static parseFromClaudeCode(rawContent: string, fallbackId = 'unnamed-skill'): UniversalSkill {
    const { data, body } = YamlFrontmatter.parse(rawContent);

    const triggers: string[] = Array.isArray(data.triggers)
      ? data.triggers
      : typeof data.triggers === 'string'
      ? data.triggers.split(',').map((t: string) => t.trim())
      : [];

    const allowedTools: string[] = Array.isArray(data.allowed_tools)
      ? data.allowed_tools
      : Array.isArray(data.tools)
      ? data.tools
      : [];

    // Extract title from body if possible
    let name = data.name || fallbackId;
    const h1Match = body.match(/^#\s+(.+)$/m);
    if (h1Match && h1Match[1]) {
      name = h1Match[1].trim();
    }

    // Extract clean instructions
    let instructions = body;
    const instructionsSectionMatch = body.match(/## Instructions\s*\n([\s\S]+)$/i);
    if (instructionsSectionMatch && instructionsSectionMatch[1]) {
      instructions = instructionsSectionMatch[1].trim();
    }

    return {
      id: (data.name || fallbackId).toLowerCase().replace(/[^a-z0-9_-]/g, '-'),
      name: name,
      description: data.description || '',
      version: String(data.version || '1.0.0'),
      triggers,
      instructions: instructions.trim(),
      allowedTools: allowedTools.length > 0 ? allowedTools : undefined,
      targetAgents: ['claude-code'],
      category: data.category,
      author: data.author,
    };
  }

  /**
   * 2. GOOGLE ANTIGRAVITY COMPILER & PARSER
   * Standard: Customization skills layout / SKILL.md with prompt directives and XML semantic blocks
   */
  public static compileToAntigravity(skill: UniversalSkill): CompiledSkillFile {
    const triggerKeywords = skill.triggers.map((t) => `'${t}'`).join(', ');
    const toolsLine = skill.allowedTools?.length
      ? `tools: [${skill.allowedTools.join(', ')}]`
      : 'tools: all';

    const content = `---
name: ${skill.id}
description: ${skill.description.replace(/\n/g, ' ')}
version: ${skill.version}
${toolsLine}
---

<skill_meta id="${skill.id}" version="${skill.version}">
  <triggers>
    ${skill.triggers.map((t) => `<trigger>${t}</trigger>`).join('\n    ')}
  </triggers>
</skill_meta>

# ${skill.name}

> Triggers: ${triggerKeywords || 'None specified'}

${skill.description}

## Directives and Instructions

${skill.instructions.trim()}
`;

    return {
      agent: 'antigravity',
      filename: 'SKILL.md',
      relativePath: `.agents/skills/${skill.id}/SKILL.md`,
      content,
      format: 'yaml-frontmatter',
    };
  }

  public static parseFromAntigravity(rawContent: string, fallbackId = 'antigravity-skill'): UniversalSkill {
    const { data, body } = YamlFrontmatter.parse(rawContent);

    // Extract XML triggers if available
    const triggers: string[] = [];
    const triggerMatches = body.matchAll(/<trigger>(.*?)<\/trigger>/gi);
    for (const match of triggerMatches) {
      if (match[1]?.trim()) {
        triggers.push(match[1].trim());
      }
    }

    if (triggers.length === 0 && Array.isArray(data.triggers)) {
      triggers.push(...data.triggers);
    }

    // Strip metadata XML tags from instructions
    let cleanInstructions = body.replace(/<skill_meta[\s\S]*?<\/skill_meta>/gi, '').trim();

    // Extract directives section if present
    const directivesMatch = cleanInstructions.match(/## Directives and Instructions\s*\n([\s\S]+)$/i);
    if (directivesMatch && directivesMatch[1]) {
      cleanInstructions = directivesMatch[1].trim();
    }

    return {
      id: (data.name || fallbackId).toLowerCase().replace(/[^a-z0-9_-]/g, '-'),
      name: data.name || fallbackId,
      description: data.description || '',
      version: String(data.version || '1.0.0'),
      triggers,
      instructions: cleanInstructions,
      targetAgents: ['antigravity'],
      allowedTools: Array.isArray(data.tools) ? data.tools : undefined,
    };
  }

  /**
   * 3. CURSOR COMPILER & PARSER (.cursorrules / .mdc)
   * Standard: Markdown with frontmatter specifying description and globs, plus triggers in body
   */
  public static compileToCursor(skill: UniversalSkill): CompiledSkillFile {
    const globs = skill.tags?.map((t) => `*.${t}`).join(', ') || '*';
    const content = `---
description: ${skill.description.replace(/\n/g, ' ')}
globs: ${globs}
alwaysApply: false
---

# Cursor Rule: ${skill.name} (${skill.id})

${skill.description}

## Activation Triggers:
${skill.triggers.length > 0 ? skill.triggers.map((t) => `- ${t}`).join('\n') : '- Manual activation'}

## Guidelines & Implementation:
${skill.instructions.trim()}
`;

    return {
      agent: 'cursor',
      filename: `${skill.id}.mdc`,
      relativePath: `.cursor/rules/${skill.id}.mdc`,
      content,
      format: 'rules',
    };
  }

  public static parseFromCursor(rawContent: string, fallbackId = 'cursor-rule'): UniversalSkill {
    const { data, body } = YamlFrontmatter.parse(rawContent);

    const triggers: string[] = [];
    const triggersSection = body.match(/## Activation Triggers:\s*([\s\S]*?)(?=##|$)/i);
    if (triggersSection && triggersSection[1]) {
      const lines = triggersSection[1].split('\n');
      for (const line of lines) {
        const item = line.trim().replace(/^[-*]\s*/, '').trim();
        if (item && item.toLowerCase() !== 'manual activation') {
          triggers.push(item);
        }
      }
    }

    let instructions = body;
    const guidelinesSection = body.match(/## Guidelines & Implementation:\s*([\s\S]*)$/i);
    if (guidelinesSection && guidelinesSection[1]) {
      instructions = guidelinesSection[1].trim();
    }

    const titleMatch = body.match(/^# Cursor Rule:\s*(.*?)(?:\((.*?)\))?$/m);
    const name = titleMatch?.[1]?.trim() || fallbackId;
    const id = titleMatch?.[2]?.trim() || fallbackId;

    return {
      id: id.toLowerCase().replace(/[^a-z0-9_-]/g, '-'),
      name,
      description: data.description || '',
      version: '1.0.0',
      triggers,
      instructions,
      targetAgents: ['cursor'],
    };
  }

  /**
   * 4. CODEX / GENERIC COMPILER & PARSER
   * Standard: Clean structured JSON or System Markdown
   */
  public static compileToCodex(skill: UniversalSkill): CompiledSkillFile {
    const payload = {
      $schema: 'https://skillyar.dev/schemas/skill-v1.json',
      id: skill.id,
      name: skill.name,
      description: skill.description,
      version: skill.version,
      triggers: skill.triggers,
      allowedTools: skill.allowedTools || [],
      instructions: skill.instructions.trim(),
      metadata: {
        author: skill.author || 'Anonymous',
        tags: skill.tags || [],
        compiledFor: 'codex',
        compiledAt: new Date().toISOString(),
      },
    };

    return {
      agent: 'codex',
      filename: `${skill.id}.json`,
      relativePath: `.codex/skills/${skill.id}.json`,
      content: JSON.stringify(payload, null, 2),
      format: 'json',
    };
  }

  public static parseFromCodex(rawContent: string, fallbackId = 'codex-skill'): UniversalSkill {
    try {
      const parsed = JSON.parse(rawContent);
      return {
        id: parsed.id || fallbackId,
        name: parsed.name || fallbackId,
        description: parsed.description || '',
        version: parsed.version || '1.0.0',
        triggers: Array.isArray(parsed.triggers) ? parsed.triggers : [],
        instructions: parsed.instructions || '',
        allowedTools: Array.isArray(parsed.allowedTools) ? parsed.allowedTools : undefined,
        targetAgents: ['codex'],
        author: parsed.metadata?.author,
        tags: parsed.metadata?.tags,
      };
    } catch {
      // Fallback: Treat as raw prompt text
      return {
        id: fallbackId,
        name: fallbackId,
        description: 'Imported raw Codex prompt',
        version: '1.0.0',
        triggers: [],
        instructions: rawContent.trim(),
        targetAgents: ['codex'],
      };
    }
  }

  /**
   * Universal Dispatcher: Compile single skill to target agent
   */
  public static compileSkillForAgent(skill: UniversalSkill, target: TargetAgent): CompiledSkillFile {
    switch (target) {
      case 'claude-code':
        return this.compileToClaudeCode(skill);
      case 'antigravity':
        return this.compileToAntigravity(skill);
      case 'cursor':
        return this.compileToCursor(skill);
      case 'codex':
        return this.compileToCodex(skill);
      case 'gemini-cli':
        return {
          agent: 'gemini-cli',
          filename: 'SKILL.md',
          relativePath: `.agents/skills/${skill.id || skill.name}/SKILL.md`,
          content: this.compileToClaudeCode(skill).content,
          format: 'yaml-frontmatter',
        };
      case 'opencode':
        return {
          agent: 'opencode',
          filename: 'SKILL.md',
          relativePath: `.opencode/skills/${skill.id || skill.name}/SKILL.md`,
          content: this.compileToClaudeCode(skill).content,
          format: 'yaml-frontmatter',
        };
      case 'hermes':
        return {
          agent: 'hermes',
          filename: 'SKILL.md',
          relativePath: `.hermes/skills/${skill.id || skill.name}/SKILL.md`,
          content: this.compileToClaudeCode(skill).content,
          format: 'yaml-frontmatter',
        };
      default:
        throw new Error(`Unsupported target agent: ${target}`);
    }
  }

  /**
   * Batch compilation for all target agents simultaneously
   */
  public static compileUniversalSkill(
    skill: UniversalSkill,
    targets: TargetAgent[] = ['claude-code', 'antigravity', 'cursor', 'codex']
  ): Record<TargetAgent, CompiledSkillFile> {
    const results = {} as Record<TargetAgent, CompiledSkillFile>;
    for (const target of targets) {
      results[target] = this.compileSkillForAgent(skill, target);
    }
    return results;
  }

  /**
   * Batch compilation for multiple skills across multiple agents
   */
  public static batchCompileSkills(
    skills: UniversalSkill[],
    targets: TargetAgent[] = ['claude-code', 'antigravity', 'cursor', 'codex']
  ): Record<string, Record<TargetAgent, CompiledSkillFile>> {
    const matrix: Record<string, Record<TargetAgent, CompiledSkillFile>> = {};
    for (const skill of skills) {
      matrix[skill.id] = this.compileUniversalSkill(skill, targets);
    }
    return matrix;
  }
}
