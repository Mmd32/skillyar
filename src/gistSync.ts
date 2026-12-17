/**
 * GitHub Gist Cloud Sync (gistSync.ts)
 * Secure, zero-server cloud sync via GitHub REST API:
 * - Accept and store user's GitHub Personal Access Token (PAT) locally
 * - Serialize all local skills, workspaces, and agent paths into `skillyar-backup.json`
 * - Push to or pull from a secret GitHub Gist (POST / PATCH / GET /gists)
 */

import { DefaultStorageAdapter, StorageAdapter } from './workspaceManager.js';
import { SkillyarBackup, TargetAgent, UniversalSkill, Workspace } from './types.js';

export interface GistSyncResult {
  success: boolean;
  gistId: string;
  htmlUrl: string;
  updatedAt: string;
  description: string;
}

export class GistSyncClient {
  private static readonly TOKEN_STORAGE_KEY = 'skillyar_github_pat';
  private static readonly GIST_ID_STORAGE_KEY = 'skillyar_gist_id';
  private static readonly BACKUP_FILENAME = 'skillyar-backup.json';
  private static readonly API_BASE = 'https://api.github.com';

  private storage: StorageAdapter;
  private token: string | null = null;
  private gistId: string | null = null;

  constructor(storage?: StorageAdapter) {
    this.storage = storage || new DefaultStorageAdapter();
    this.token = this.storage.getItem(GistSyncClient.TOKEN_STORAGE_KEY) as string | null;
    this.gistId = this.storage.getItem(GistSyncClient.GIST_ID_STORAGE_KEY) as string | null;
  }

  public setToken(pat: string): void {
    const trimmed = pat.trim();
    if (!trimmed) {
      this.clearToken();
      return;
    }
    this.token = trimmed;
    this.storage.setItem(GistSyncClient.TOKEN_STORAGE_KEY, trimmed);
  }

  public getToken(): string | null {
    return this.token;
  }

  public clearToken(): void {
    this.token = null;
    this.storage.removeItem(GistSyncClient.TOKEN_STORAGE_KEY);
  }

  public setGistId(gistId: string | null): void {
    this.gistId = gistId ? gistId.trim() : null;
    if (this.gistId) {
      this.storage.setItem(GistSyncClient.GIST_ID_STORAGE_KEY, this.gistId);
    } else {
      this.storage.removeItem(GistSyncClient.GIST_ID_STORAGE_KEY);
    }
  }

  public getGistId(): string | null {
    return this.gistId;
  }

  /**
   * Serialize all local application state into standard skillyar-backup.json format
   */
  public serializeBackup(
    skills: UniversalSkill[],
    workspaces: Workspace[],
    agentPaths: Partial<Record<TargetAgent, string>> = {},
    settings: Record<string, unknown> = {}
  ): string {
    const backup: SkillyarBackup = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      skills,
      workspaces,
      agentPaths,
      settings,
    };
    return JSON.stringify(backup, null, 2);
  }

  /**
   * Deserialize and validate backup payload
   */
  public deserializeBackup(jsonString: string): SkillyarBackup {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid backup file: content is not a valid JSON object.');
    }
    if (!Array.isArray(parsed.skills)) {
      throw new Error('Invalid backup format: missing "skills" array.');
    }
    return {
      version: parsed.version || '1.0.0',
      exportedAt: parsed.exportedAt || new Date().toISOString(),
      skills: parsed.skills,
      workspaces: Array.isArray(parsed.workspaces) ? parsed.workspaces : [],
      agentPaths: parsed.agentPaths || {},
      settings: parsed.settings || {},
    };
  }

  /**
   * Push backup to Secret GitHub Gist
   * If gistId is already configured, sends PATCH to update existing Gist.
   * Otherwise, sends POST to create a brand new secret Gist.
   */
  public async pushToGist(
    backupData: SkillyarBackup,
    customGistId?: string
  ): Promise<GistSyncResult> {
    if (!this.token) {
      throw new Error(
        'GitHub Personal Access Token (PAT) is required. Set token first with setToken(pat).'
      );
    }

    const targetGistId = customGistId || this.gistId;
    const jsonContent = JSON.stringify(backupData, null, 2);
    const description = `Skillyar AI Agent Skills Backup [${backupData.skills.length} skills, ${backupData.workspaces.length} workspaces]`;

    const payload = {
      description,
      files: {
        [GistSyncClient.BACKUP_FILENAME]: {
          content: jsonContent,
        },
      },
      public: false,
    };

    let response: Response;
    let url: string;
    let method: string;

    if (targetGistId) {
      // Update existing Gist via PATCH
      url = `${GistSyncClient.API_BASE}/gists/${targetGistId}`;
      method = 'PATCH';
    } else {
      // Create new secret Gist via POST
      url = `${GistSyncClient.API_BASE}/gists`;
      method = 'POST';
    }

    try {
      response = await fetch(url, {
        method,
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${this.token}`,
          'X-GitHub-Api-Version': '2022-11-28',
          'Content-Type': 'application/json',
          'User-Agent': 'Skillyar-Agent-Manager',
        },
        body: JSON.stringify(payload),
      });
    } catch (err: any) {
      throw new Error(`Network failure while connecting to GitHub API: ${err.message}`);
    }

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(
        `GitHub API returned ${response.status} (${response.statusText}): ${errText}`
      );
    }

    const data: any = await response.json();
    const newGistId = data.id;

    if (!this.gistId || this.gistId !== newGistId) {
      this.setGistId(newGistId);
    }

    return {
      success: true,
      gistId: newGistId,
      htmlUrl: data.html_url || `https://gist.github.com/${newGistId}`,
      updatedAt: data.updated_at || new Date().toISOString(),
      description,
    };
  }

  /**
   * Pull backup from Secret GitHub Gist
   */
  public async pullFromGist(customGistId?: string): Promise<SkillyarBackup> {
    const targetGistId = customGistId || this.gistId;
    if (!targetGistId) {
      throw new Error('No Gist ID provided or saved in local configuration.');
    }

    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'Skillyar-Agent-Manager',
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    let response: Response;
    try {
      response = await fetch(`${GistSyncClient.API_BASE}/gists/${targetGistId}`, {
        method: 'GET',
        headers,
      });
    } catch (err: any) {
      throw new Error(`Network failure while connecting to GitHub API: ${err.message}`);
    }

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(
        `Failed to retrieve Gist ${targetGistId}: HTTP ${response.status} - ${errText}`
      );
    }

    const gist: any = await response.json();
    const fileObj = gist.files?.[GistSyncClient.BACKUP_FILENAME];

    if (!fileObj || !fileObj.content) {
      throw new Error(
        `Gist does not contain "${GistSyncClient.BACKUP_FILENAME}". Available files: ${Object.keys(
          gist.files || {}
        ).join(', ')}`
      );
    }

    return this.deserializeBackup(fileObj.content);
  }
}
