/**
 * Skillyar Core Types and Universal Interfaces
 * Offline-first, local developer tool for AI coding agent skills
 */

export type TargetAgent = 'claude-code' | 'antigravity' | 'cursor' | 'codex' | 'gemini-cli' | 'opencode' | 'hermes';

export interface UniversalSkill {
  id: string;
  name: string;
  description: string;
  version: string;
  triggers: string[];
  instructions: string;
  allowedTools?: string[];
  targetAgents: TargetAgent[];
  author?: string;
  tags?: string[];
  category?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CompiledSkillFile {
  agent: TargetAgent;
  filename: string;
  relativePath: string;
  content: string;
  format: 'markdown' | 'yaml-frontmatter' | 'json' | 'rules';
}

export interface Workspace {
  id: string;
  name: string;
  projectDirectoryPath: string;
  enabledSkillIds: string[];
  targetAgents: TargetAgent[];
  description?: string;
  createdAt: number;
  updatedAt: number;
}

export interface SkillyarBackup {
  version: string;
  exportedAt: string;
  skills: UniversalSkill[];
  workspaces: Workspace[];
  agentPaths: Partial<Record<TargetAgent, string>>;
  settings?: Record<string, unknown>;
}

export interface LicensePayload {
  email: string;
  tier: 'free' | 'pro' | 'enterprise';
  issuedAt: number;
  expiresAt: number | null; // null for lifetime
  maxAgents?: number;
  features?: string[];
}

export interface LicenseVerificationResult {
  isValid: boolean;
  isPro: boolean;
  email?: string;
  tier?: 'free' | 'pro' | 'enterprise';
  expiresAt?: number | null;
  errorMessage?: string;
}

export interface FreemiumLimits {
  maxActiveSkills: number;
  maxTargetAgents: number;
  maxWorkspaces: number;
  allowUniversalTranslator: boolean;
  allowGistSync: boolean;
}

export interface RegistrySkill {
  id: string;
  name: string;
  description: string;
  version: string;
  author: string;
  category: string;
  triggers: string[];
  supportedAgents: TargetAgent[];
  stars?: number;
  downloadUrl?: string;
  rawContent?: string;
  skill?: UniversalSkill;
}

export interface SkillBundle {
  format: 'skillyar-bundle-v1';
  bundleName: string;
  description?: string;
  version: string;
  createdAt: string;
  author?: string;
  skills: UniversalSkill[];
}

export interface AgentDirectoryConfig {
  agent: TargetAgent;
  globalPath: string;
  projectRelativePath: string;
  defaultFilename: string;
}

export interface DiskSyncResult {
  skillId: string;
  agent: TargetAgent;
  action: 'created' | 'updated' | 'removed' | 'disabled' | 'skipped';
  filePath: string;
  success: boolean;
  error?: string;
}

export interface ScannedSkillResult {
  agent: TargetAgent;
  filePath: string;
  skill: UniversalSkill;
  source: 'global' | 'project';
}
