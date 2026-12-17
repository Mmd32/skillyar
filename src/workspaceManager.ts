/**
 * Project Workspaces / Profile Switcher (workspaceManager.ts)
 * Manages project-level skill profiles and quick switching:
 * - Define Workspace: id, name, projectDirectoryPath, enabledSkillIds, targetAgents
 * - activateWorkspace(workspaceId): bulk sets isActive = true only for skills inside workspace and false for others
 * - saveCurrentStateAsWorkspace(name): snapshots current active skills into a new profile
 */

import { TargetAgent, UniversalSkill, Workspace } from './types.js';

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * Default In-Memory / Browser LocalStorage Adapter
 */
export class DefaultStorageAdapter implements StorageAdapter {
  private memoryStore = new Map<string, string>();

  public getItem(key: string): string | null {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      try {
        return globalThis.localStorage.getItem(key);
      } catch {
        // Fallback to memory
      }
    }
    return this.memoryStore.get(key) ?? null;
  }

  public setItem(key: string, value: string): void {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      try {
        globalThis.localStorage.setItem(key, value);
        return;
      } catch {
        // Fallback to memory
      }
    }
    this.memoryStore.set(key, value);
  }

  public removeItem(key: string): void {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      try {
        globalThis.localStorage.removeItem(key);
        return;
      } catch {
        // Fallback to memory
      }
    }
    this.memoryStore.delete(key);
  }
}

export class WorkspaceManager {
  private static readonly STORAGE_KEY = 'skillyar_workspaces';
  private static readonly ACTIVE_WORKSPACE_KEY = 'skillyar_active_workspace_id';

  private workspaces: Map<string, Workspace> = new Map();
  private activeWorkspaceId: string | null = null;
  private storage: StorageAdapter;

  constructor(storageAdapter?: StorageAdapter) {
    this.storage = storageAdapter || new DefaultStorageAdapter();
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const raw = this.storage.getItem(WorkspaceManager.STORAGE_KEY);
    if (raw) {
      try {
        const parsed: Workspace[] = JSON.parse(raw);
        this.workspaces.clear();
        for (const ws of parsed) {
          this.workspaces.set(ws.id, ws);
        }
      } catch {
        // Corrupted storage, keep empty
      }
    }

    const activeId = this.storage.getItem(WorkspaceManager.ACTIVE_WORKSPACE_KEY);
    if (activeId && this.workspaces.has(activeId)) {
      this.activeWorkspaceId = activeId;
    }
  }

  private persist(): void {
    const arr = Array.from(this.workspaces.values());
    this.storage.setItem(WorkspaceManager.STORAGE_KEY, JSON.stringify(arr, null, 2));
    if (this.activeWorkspaceId) {
      this.storage.setItem(WorkspaceManager.ACTIVE_WORKSPACE_KEY, this.activeWorkspaceId);
    } else {
      this.storage.removeItem(WorkspaceManager.ACTIVE_WORKSPACE_KEY);
    }
  }

  public listWorkspaces(): Workspace[] {
    return Array.from(this.workspaces.values());
  }

  public getWorkspace(id: string): Workspace | undefined {
    return this.workspaces.get(id);
  }

  public getActiveWorkspace(): Workspace | undefined {
    return this.activeWorkspaceId ? this.workspaces.get(this.activeWorkspaceId) : undefined;
  }

  public createWorkspace(
    input: Omit<Workspace, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
  ): Workspace {
    const id = input.id || `ws-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const now = Date.now();

    const workspace: Workspace = {
      id,
      name: input.name,
      projectDirectoryPath: input.projectDirectoryPath,
      enabledSkillIds: Array.from(new Set(input.enabledSkillIds || [])),
      targetAgents: input.targetAgents?.length ? input.targetAgents : ['claude-code', 'antigravity'],
      description: input.description,
      createdAt: now,
      updatedAt: now,
    };

    this.workspaces.set(id, workspace);
    this.persist();
    return workspace;
  }

  public updateWorkspace(
    id: string,
    updates: Partial<Omit<Workspace, 'id' | 'createdAt'>>
  ): Workspace {
    const existing = this.workspaces.get(id);
    if (!existing) {
      throw new Error(`Workspace not found: ${id}`);
    }

    const updated: Workspace = {
      ...existing,
      ...updates,
      updatedAt: Date.now(),
    };

    if (updates.enabledSkillIds) {
      updated.enabledSkillIds = Array.from(new Set(updates.enabledSkillIds));
    }

    this.workspaces.set(id, updated);
    this.persist();
    return updated;
  }

  public deleteWorkspace(id: string): boolean {
    const deleted = this.workspaces.delete(id);
    if (this.activeWorkspaceId === id) {
      this.activeWorkspaceId = null;
    }
    if (deleted) {
      this.persist();
    }
    return deleted;
  }

  /**
   * Activates a workspace and bulk updates skill states:
   * Sets isActive = true for skills in workspace.enabledSkillIds, and false for all others.
   */
  public activateWorkspace(
    workspaceId: string,
    allSkills: UniversalSkill[]
  ): {
    workspace: Workspace;
    activeSkillIds: string[];
    updatedSkills: UniversalSkill[];
  } {
    const workspace = this.workspaces.get(workspaceId);
    if (!workspace) {
      throw new Error(`Cannot activate workspace: Workspace "${workspaceId}" does not exist.`);
    }

    this.activeWorkspaceId = workspaceId;
    const enabledSet = new Set(workspace.enabledSkillIds);

    const updatedSkills: UniversalSkill[] = allSkills.map((skill) => {
      const shouldBeActive = enabledSet.has(skill.id);
      return {
        ...skill,
        isActive: shouldBeActive,
      };
    });

    this.persist();

    return {
      workspace,
      activeSkillIds: Array.from(enabledSet),
      updatedSkills,
    };
  }

  /**
   * Snapshot current active skills as a new workspace profile
   */
  public saveCurrentStateAsWorkspace(
    name: string,
    projectDirectoryPath: string,
    activeSkillsOrIds: (string | UniversalSkill)[],
    targetAgents: TargetAgent[] = ['claude-code', 'antigravity', 'cursor']
  ): Workspace {
    const enabledSkillIds = activeSkillsOrIds.map((item) =>
      typeof item === 'string' ? item : item.id
    );

    const workspace = this.createWorkspace({
      name,
      projectDirectoryPath,
      enabledSkillIds,
      targetAgents,
      description: `Snapshot created on ${new Date().toLocaleDateString('fa-IR')}`,
    });

    this.activeWorkspaceId = workspace.id;
    this.persist();
    return workspace;
  }
}
