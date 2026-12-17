/**
 * Comprehensive Automated Test Suite for Skillyar Core Modules
 * Tests all 6 modules:
 * 1. skillTranslator.ts
 * 2. workspaceManager.ts
 * 3. gistSync.ts
 * 4. licenseSystem.ts
 * 5. skillStoreAndBundles.ts
 * 6. agentFileSync.ts
 */

import { test, describe } from 'node:test';
import * as assert from 'node:assert';
import {
  UniversalSkillTranslator,
  WorkspaceManager,
  GistSyncClient,
  LicenseSystem,
  FeatureGateEnforcer,
  SkillStoreAndBundles,
  AgentFileSyncManager,
  MemoryFileSystemAdapter,
  UniversalSkill,
} from '../index.js';

const SAMPLE_SKILL: UniversalSkill = {
  id: 'react-design-tokens',
  name: 'React Design Tokens',
  description: 'Enforces strict 60-30-10 color laws and semantic Tailwind tokens in React.',
  version: '1.2.0',
  triggers: ['tailwind tokens', 'color palette', 'design system tokens'],
  instructions: 'Always use semantic tokens like bg-background, text-foreground. Never invent ad-hoc hex values.',
  allowedTools: ['read_file', 'write_to_file'],
  targetAgents: ['claude-code', 'antigravity', 'cursor', 'codex'],
  category: 'frontend',
  author: 'Skillyar Team',
  isActive: true,
};

describe('1. Universal Skill Translator & Parser', () => {
  test('Claude Code bidirectional compilation and parsing', () => {
    const compiled = UniversalSkillTranslator.compileToClaudeCode(SAMPLE_SKILL);
    assert.strictEqual(compiled.agent, 'claude-code');
    assert.strictEqual(compiled.filename, 'SKILL.md');
    assert.match(compiled.content, /name:\s*react-design-tokens/);
    assert.match(compiled.content, /triggers:/);
    assert.match(compiled.content, /## Instructions/);

    const parsed = UniversalSkillTranslator.parseFromClaudeCode(compiled.content);
    assert.strictEqual(parsed.id, SAMPLE_SKILL.id);
    assert.strictEqual(parsed.name, SAMPLE_SKILL.name);
    assert.strictEqual(parsed.description, SAMPLE_SKILL.description);
    assert.deepStrictEqual(parsed.triggers, SAMPLE_SKILL.triggers);
    assert.strictEqual(parsed.instructions, SAMPLE_SKILL.instructions);
  });

  test('Google Antigravity bidirectional compilation and parsing', () => {
    const compiled = UniversalSkillTranslator.compileToAntigravity(SAMPLE_SKILL);
    assert.strictEqual(compiled.agent, 'antigravity');
    assert.strictEqual(compiled.filename, 'SKILL.md');
    assert.match(compiled.content, /<skill_meta id="react-design-tokens"/);
    assert.match(compiled.content, /## Directives and Instructions/);

    const parsed = UniversalSkillTranslator.parseFromAntigravity(compiled.content);
    assert.strictEqual(parsed.id, SAMPLE_SKILL.id);
    assert.deepStrictEqual(parsed.triggers, SAMPLE_SKILL.triggers);
    assert.strictEqual(parsed.instructions, SAMPLE_SKILL.instructions);
  });

  test('Cursor (.mdc) bidirectional compilation and parsing', () => {
    const compiled = UniversalSkillTranslator.compileToCursor(SAMPLE_SKILL);
    assert.strictEqual(compiled.agent, 'cursor');
    assert.strictEqual(compiled.filename, 'react-design-tokens.mdc');
    assert.match(compiled.content, /globs:/);
    assert.match(compiled.content, /## Activation Triggers:/);

    const parsed = UniversalSkillTranslator.parseFromCursor(compiled.content);
    assert.strictEqual(parsed.id, SAMPLE_SKILL.id);
    assert.deepStrictEqual(parsed.triggers, SAMPLE_SKILL.triggers);
    assert.strictEqual(parsed.instructions, SAMPLE_SKILL.instructions);
  });

  test('Codex / JSON bidirectional compilation and parsing', () => {
    const compiled = UniversalSkillTranslator.compileToCodex(SAMPLE_SKILL);
    assert.strictEqual(compiled.agent, 'codex');
    assert.strictEqual(compiled.filename, 'react-design-tokens.json');

    const parsed = UniversalSkillTranslator.parseFromCodex(compiled.content);
    assert.strictEqual(parsed.id, SAMPLE_SKILL.id);
    assert.strictEqual(parsed.name, SAMPLE_SKILL.name);
    assert.deepStrictEqual(parsed.triggers, SAMPLE_SKILL.triggers);
    assert.strictEqual(parsed.instructions, SAMPLE_SKILL.instructions);
  });

  test('Batch compilation across all target agents', () => {
    const batch = UniversalSkillTranslator.compileUniversalSkill(SAMPLE_SKILL);
    assert.ok(batch['claude-code']);
    assert.ok(batch['antigravity']);
    assert.ok(batch['cursor']);
    assert.ok(batch['codex']);
    assert.strictEqual(batch['claude-code'].agent, 'claude-code');
    assert.strictEqual(batch['cursor'].filename, 'react-design-tokens.mdc');
  });
});

describe('2. Project Workspaces & Profile Switcher', () => {
  test('Create workspace and activate profile switching', () => {
    const wsManager = new WorkspaceManager();

    const skills: UniversalSkill[] = [
      { ...SAMPLE_SKILL, id: 'skill-1', isActive: true },
      { ...SAMPLE_SKILL, id: 'skill-2', isActive: true },
      { ...SAMPLE_SKILL, id: 'skill-3', isActive: true },
    ];

    const workspace = wsManager.createWorkspace({
      name: 'Backend API Project',
      projectDirectoryPath: '/projects/backend',
      enabledSkillIds: ['skill-1', 'skill-3'],
      targetAgents: ['claude-code'],
    });

    assert.strictEqual(workspace.name, 'Backend API Project');
    assert.strictEqual(wsManager.listWorkspaces().length, 1);

    // Activate workspace
    const activation = wsManager.activateWorkspace(workspace.id, skills);
    assert.strictEqual(activation.workspace.id, workspace.id);

    // Verify bulk state update
    const activeIds = activation.updatedSkills.filter((s) => s.isActive).map((s) => s.id);
    const inactiveIds = activation.updatedSkills.filter((s) => !s.isActive).map((s) => s.id);

    assert.deepStrictEqual(activeIds.sort(), ['skill-1', 'skill-3']);
    assert.deepStrictEqual(inactiveIds, ['skill-2']);
  });

  test('Save current active skills snapshot as workspace', () => {
    const wsManager = new WorkspaceManager();
    const activeSkills = ['anti-slop-ui', 'design-tokens'];

    const snapshot = wsManager.saveCurrentStateAsWorkspace('Frontend Sprint', '/projects/web', activeSkills);
    assert.strictEqual(snapshot.name, 'Frontend Sprint');
    assert.deepStrictEqual(snapshot.enabledSkillIds, activeSkills);
    assert.strictEqual(wsManager.getActiveWorkspace()?.id, snapshot.id);
  });
});

describe('3. GitHub Gist Cloud Sync', () => {
  test('PAT token storage and serialization', () => {
    const client = new GistSyncClient();
    client.setToken('ghp_testToken1234567890');
    assert.strictEqual(client.getToken(), 'ghp_testToken1234567890');

    const backupJson = client.serializeBackup([SAMPLE_SKILL], []);
    assert.match(backupJson, /skillyar-backup\.json|react-design-tokens/);

    const parsed = client.deserializeBackup(backupJson);
    assert.strictEqual(parsed.skills.length, 1);
    assert.strictEqual(parsed.skills[0].id, SAMPLE_SKILL.id);

    client.clearToken();
    assert.strictEqual(client.getToken(), null);
  });
});

describe('4. Offline Cryptographic License System (Ed25519)', () => {
  // Test-only keypair. It has nothing to do with the production key, which never appears in the repository.
LicenseSystem.useTestPublicKey('e9a6d2b2af9d675b1f5c6d19fc74f9b1e6f6fac1ac0aed820dd8d774be365ed6');
const MASTER_PRIVATE_KEY_HEX =
    '302e020100300506032b657004220420df0dffe25a8cf13f5202e531797090bd057bf26ecd1a72cd5650faff5fb061bd';

  test('Valid license verification with Web Crypto API', async () => {
    const email = 'developer@skillyar.dev';
    const payload = {
      email,
      tier: 'pro' as const,
      issuedAt: Date.now(),
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
    };

    const licenseKey = await LicenseSystem.signLicensePayload(payload, MASTER_PRIVATE_KEY_HEX);
    assert.match(licenseKey, /^SKILLYAR-V1\./);

    const result = await LicenseSystem.verifyLicenseKey(email, licenseKey);
    assert.strictEqual(result.isValid, true);
    assert.strictEqual(result.isPro, true);
    assert.strictEqual(result.email, email);
    assert.strictEqual(result.tier, 'pro');
  });

  test('Rejects tampered license key', async () => {
    const email = 'hacker@example.com';
    const payload = {
      email,
      tier: 'pro' as const,
      issuedAt: Date.now(),
      expiresAt: null,
    };

    const validKey = await LicenseSystem.signLicensePayload(payload, MASTER_PRIVATE_KEY_HEX);
    // Tamper with payload segment
    const parts = validKey.split('.');
    parts[1] = parts[1].slice(0, -3) + 'abc';
    const tamperedKey = parts.join('.');

    const result = await LicenseSystem.verifyLicenseKey(email, tamperedKey);
    assert.strictEqual(result.isValid, false);
    assert.strictEqual(result.isPro, false);
    assert.ok(result.errorMessage);
  });

  test('Rejects mismatched email', async () => {
    const payload = {
      email: 'authorized@company.com',
      tier: 'pro' as const,
      issuedAt: Date.now(),
      expiresAt: null,
    };

    const licenseKey = await LicenseSystem.signLicensePayload(payload, MASTER_PRIVATE_KEY_HEX);
    const result = await LicenseSystem.verifyLicenseKey('different@company.com', licenseKey);

    assert.strictEqual(result.isValid, false);
    assert.match(result.errorMessage || '', /does not match/);
  });

  test('Rejects expired license', async () => {
    const email = 'expired@test.com';
    const payload = {
      email,
      tier: 'pro' as const,
      issuedAt: Date.now() - 100000,
      expiresAt: Date.now() - 1000, // Expired in past
    };

    const licenseKey = await LicenseSystem.signLicensePayload(payload, MASTER_PRIVATE_KEY_HEX);
    const result = await LicenseSystem.verifyLicenseKey(email, licenseKey);

    assert.strictEqual(result.isValid, false);
    assert.match(result.errorMessage || '', /expired/i);
  });

  test('Freemium Feature Gate limits enforcement', () => {
    const enforcer = new FeatureGateEnforcer(false); // Free tier
    assert.strictEqual(enforcer.getLimits().maxActiveSkills, 5);
    assert.strictEqual(enforcer.getLimits().maxTargetAgents, 1);
    assert.strictEqual(enforcer.getLimits().maxWorkspaces, 1);

    assert.strictEqual(enforcer.canActivateSkill(4).allowed, true);
    assert.strictEqual(enforcer.canActivateSkill(5).allowed, false);

    assert.throws(() => enforcer.assertUniversalTranslator(), /مبدل سراسری/);
    assert.throws(() => enforcer.assertGistSync(), /همگام‌سازی ابری/);

    // Switch to Pro
    enforcer.setPro(true);
    assert.strictEqual(enforcer.canActivateSkill(100).allowed, true);
    assert.doesNotThrow(() => enforcer.assertUniversalTranslator());
    assert.doesNotThrow(() => enforcer.assertGistSync());
  });
});

describe('5. GitHub Skill Registry & Bundles', () => {
  test('Export and import portable .skillyar bundles', () => {
    const manager = new SkillStoreAndBundles();
    const skillsToExport = [SAMPLE_SKILL];

    const bundleFile = manager.exportSkillBundle(skillsToExport, 'Frontend UI Kit', 'All essential tokens');
    assert.strictEqual(bundleFile.filename, 'frontend-ui-kit.skillyar');
    assert.match(bundleFile.content, /skillyar-bundle-v1/);

    const importResult = manager.importSkillBundle(bundleFile.content);
    assert.strictEqual(importResult.bundle.bundleName, 'Frontend UI Kit');
    assert.strictEqual(importResult.importedCount, 1);
    assert.strictEqual(importResult.skills[0].id, SAMPLE_SKILL.id);
  });

  test('Filter community registry skills', () => {
    const manager = new SkillStoreAndBundles();
    const mockRegistry = [
      {
        id: 'ui-design',
        name: 'UI Design',
        description: 'Design system rules',
        version: '1.0.0',
        author: 'Sara',
        category: 'design',
        triggers: ['ui', 'color'],
        supportedAgents: ['claude-code' as const, 'antigravity' as const],
      },
      {
        id: 'sql-optimizer',
        name: 'SQL Optimizer',
        description: 'Postgres indexing',
        version: '1.0.0',
        author: 'Ali',
        category: 'backend',
        triggers: ['sql', 'query'],
        supportedAgents: ['cursor' as const],
      },
    ];

    const filtered = manager.filterRegistry(mockRegistry, { category: 'backend' });
    assert.strictEqual(filtered.length, 1);
    assert.strictEqual(filtered[0].id, 'sql-optimizer');

    const searchResult = manager.filterRegistry(mockRegistry, { query: 'color' });
    assert.strictEqual(searchResult.length, 1);
    assert.strictEqual(searchResult[0].id, 'ui-design');
  });
});

describe('6. Local Agent File-System Synchronizer', () => {
  test('Write, scan, and toggle skills on disk with MemoryFileSystem', () => {
    const memFs = new MemoryFileSystemAdapter();
    const syncManager = new AgentFileSyncManager({
      fsAdapter: memFs,
      homeDir: '/home/developer',
      projectDir: '/workspace/my-app',
    });

    // 1. Activate skill for Claude Code in project scope
    const createResult = syncManager.toggleSkillOnDisk(SAMPLE_SKILL, 'claude-code', true, 'project');
    assert.strictEqual(createResult.success, true);
    assert.strictEqual(createResult.action, 'created');
    assert.ok(memFs.existsSync(createResult.filePath));

    // 2. Scan skills from disk
    const scanned = syncManager.scanExistingSkills(['claude-code']);
    assert.strictEqual(scanned.length, 1);
    assert.strictEqual(scanned[0].skill.id, SAMPLE_SKILL.id);
    assert.strictEqual(scanned[0].agent, 'claude-code');

    // 3. Deactivate skill on disk
    const removeResult = syncManager.toggleSkillOnDisk(SAMPLE_SKILL, 'claude-code', false, 'project');
    assert.strictEqual(removeResult.success, true);
    assert.strictEqual(removeResult.action, 'removed');
    assert.strictEqual(memFs.existsSync(createResult.filePath), false);
  });
});
