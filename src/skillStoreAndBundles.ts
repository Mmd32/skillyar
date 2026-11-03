/**
 * GitHub Skill Registry & Bundles (skillStoreAndBundles.ts)
 * Community skill repository fetching and portable .skillyar bundles:
 * - Fetch and cache remote community skill indexes from raw GitHub JSON URL
 * - exportSkillBundle(skillIds, bundleName): generates local .skillyar bundle files
 * - importSkillBundle(fileOrContent): parses and imports bundles in one click
 */

import { DefaultStorageAdapter, StorageAdapter } from './workspaceManager.js';
import { RegistrySkill, SkillBundle, TargetAgent, UniversalSkill } from './types.js';

export interface RegistryFilterOptions {
  category?: string;
  targetAgent?: TargetAgent;
  query?: string;
}

export class SkillStoreAndBundles {
  public static readonly DEFAULT_REGISTRY_URL =
    'https://raw.githubusercontent.com/skillyar/registry/main/skills-index.json';
  private static readonly REGISTRY_CACHE_KEY = 'skillyar_registry_cache';
  private static readonly REGISTRY_CACHE_TIMESTAMP = 'skillyar_registry_cache_time';
  private static readonly CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

  private storage: StorageAdapter;
  private registryUrl: string;

  constructor(storage?: StorageAdapter, registryUrl = SkillStoreAndBundles.DEFAULT_REGISTRY_URL) {
    this.storage = storage || new DefaultStorageAdapter();
    this.registryUrl = registryUrl;
  }

  /**
   * Fetch and cache community skill registry
   */
  public async fetchRegistry(forceRefresh = false): Promise<RegistrySkill[]> {
    if (!forceRefresh) {
      const cached = this.getCachedRegistry();
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await fetch(this.registryUrl, {
        headers: {
          Accept: 'application/json',
          'User-Agent': 'Skillyar-Agent-Manager',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch registry: HTTP ${response.status}`);
      }

      const skills: RegistrySkill[] = await response.json();
      this.cacheRegistry(skills);
      return skills;
    } catch (err: any) {
      // In offline scenario, return stale cache if available
      const staleCache = this.getCachedRegistry(true);
      if (staleCache) {
        return staleCache;
      }
      throw new Error(`Failed to load skill registry and no offline cache available: ${err.message}`);
    }
  }

  private getCachedRegistry(ignoreTtl = false): RegistrySkill[] | null {
    const raw = this.storage.getItem(SkillStoreAndBundles.REGISTRY_CACHE_KEY) as string | null;
    const timeStr = this.storage.getItem(SkillStoreAndBundles.REGISTRY_CACHE_TIMESTAMP) as string | null;

    if (!raw) return null;

    if (!ignoreTtl && timeStr) {
      const timestamp = Number(timeStr);
      if (Date.now() - timestamp > SkillStoreAndBundles.CACHE_TTL_MS) {
        return null; // Cache expired
      }
    }

    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  private cacheRegistry(skills: RegistrySkill[]): void {
    this.storage.setItem(SkillStoreAndBundles.REGISTRY_CACHE_KEY, JSON.stringify(skills));
    this.storage.setItem(SkillStoreAndBundles.REGISTRY_CACHE_TIMESTAMP, String(Date.now()));
  }

  /**
   * Filter and search registry
   */
  public filterRegistry(skills: RegistrySkill[], options: RegistryFilterOptions): RegistrySkill[] {
    return skills.filter((item) => {
      if (options.category && item.category.toLowerCase() !== options.category.toLowerCase()) {
        return false;
      }
      if (options.targetAgent && !item.supportedAgents.includes(options.targetAgent)) {
        return false;
      }
      if (options.query) {
        const q = options.query.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesTrigger = item.triggers?.some((t) => t.toLowerCase().includes(q));
        if (!matchesName && !matchesDesc && !matchesTrigger) {
          return false;
        }
      }
      return true;
    });
  }

  /**
   * Export selected skills as a portable .skillyar bundle file format
   */
  public exportSkillBundle(
    skillsToExport: UniversalSkill[],
    bundleName: string,
    description?: string,
    author?: string
  ): { filename: string; content: string } {
    if (skillsToExport.length === 0) {
      throw new Error('At least one skill must be selected for bundle export.');
    }

    const bundle: SkillBundle = {
      format: 'skillyar-bundle-v1',
      bundleName: bundleName.trim(),
      description: description || `Skillyar Skill Bundle with ${skillsToExport.length} skills`,
      version: '1.0.0',
      createdAt: new Date().toISOString(),
      author: author || 'Skillyar User',
      skills: skillsToExport,
    };

    const sanitizedName = bundleName.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
    const filename = `${sanitizedName || 'skills-bundle'}.skillyar`;

    return {
      filename,
      content: JSON.stringify(bundle, null, 2),
    };
  }

  /**
   * Import skills from a .skillyar bundle file content
   */
  public importSkillBundle(rawContent: string): {
    bundle: SkillBundle;
    skills: UniversalSkill[];
    importedCount: number;
  } {
    let parsed: any;
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      throw new Error('Invalid bundle file: Content is not valid JSON.');
    }

    if (parsed.format !== 'skillyar-bundle-v1') {
      throw new Error(
        `Unsupported bundle format: "${parsed.format}". Expected "skillyar-bundle-v1"`
      );
    }

    if (!Array.isArray(parsed.skills)) {
      throw new Error('Malformed bundle: "skills" must be an array.');
    }

    const validatedSkills: UniversalSkill[] = [];
    for (const item of parsed.skills) {
      if (!item.id || !item.name || !item.instructions) {
        continue; // skip incomplete skills
      }

      validatedSkills.push({
        id: item.id,
        name: item.name,
        description: item.description || '',
        version: item.version || '1.0.0',
        triggers: Array.isArray(item.triggers) ? item.triggers : [],
        instructions: item.instructions,
        allowedTools: Array.isArray(item.allowedTools) ? item.allowedTools : undefined,
        targetAgents: Array.isArray(item.targetAgents) ? item.targetAgents : ['claude-code'],
        category: item.category,
        author: item.author || parsed.author,
        isActive: false, // Default newly imported skills to inactive
        updatedAt: new Date().toISOString(),
      });
    }

    return {
      bundle: parsed,
      skills: validatedSkills,
      importedCount: validatedSkills.length,
    };
  }
}
