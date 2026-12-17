import { describe, test } from 'node:test';
import assert from 'node:assert';
import { EntitlementEngine } from '../entitlements.js';
import { LicenseSystem } from '../licenseSystem.js';

// Test-only keypair. It has nothing to do with the production key, which never appears in the repository.
LicenseSystem.useTestPublicKey('e9a6d2b2af9d675b1f5c6d19fc74f9b1e6f6fac1ac0aed820dd8d774be365ed6');
const MASTER_PRIVATE_KEY_HEX =
  '302e020100300506032b657004220420df0dffe25a8cf13f5202e531797090bd057bf26ecd1a72cd5650faff5fb061bd';

describe('7. Centralized Entitlement & Licensing Engine', () => {
  test('Initial state defaults to Community Free plan with correct limits', () => {
    const engine = EntitlementEngine.getInstance();
    engine.deactivateDevice(); // ensure clean state

    const plan = engine.getCurrentPlan();
    assert.strictEqual(plan.tier, 'free');
    assert.strictEqual(plan.isPaid, false);

    assert.strictEqual(engine.hasEntitlement('core_skill_management'), true);
    assert.strictEqual(engine.hasEntitlement('multi_agent_deployment'), true);
    assert.strictEqual(engine.hasEntitlement('universal_translator'), false);
    assert.strictEqual(engine.hasEntitlement('security_audit_scanner'), false);
    assert.strictEqual(engine.hasEntitlement('cloud_gist_sync'), false);

    const limits = engine.getPlanLimits();
    assert.strictEqual(limits.maxActiveSkills, 10);
    assert.strictEqual(limits.maxTargetAgents, 2);
    assert.strictEqual(limits.allowUniversalTranslator, false);
  });

  test('Activating valid Ed25519 Pro license elevates plan and unlocks entitlements', async () => {
    const engine = EntitlementEngine.getInstance();
    const email = 'pro-user@skillyar.com';
    const payload = {
      email,
      tier: 'pro' as const,
      issuedAt: Date.now(),
      expiresAt: Date.now() + 365 * 24 * 60 * 60 * 1000,
    };

    const licenseKey = await LicenseSystem.signLicensePayload(payload, MASTER_PRIVATE_KEY_HEX);
    const result = await engine.activateLicense(email, licenseKey);

    assert.strictEqual(result.isValid, true);
    assert.strictEqual(result.isPro, true);

    const activePlan = engine.getCurrentPlan();
    assert.strictEqual(activePlan.tier, 'pro');
    assert.strictEqual(activePlan.isPaid, true);

    // Verify Pro entitlements are unlocked
    assert.strictEqual(engine.hasEntitlement('universal_translator'), true);
    assert.strictEqual(engine.hasEntitlement('security_audit_scanner'), true);
    assert.strictEqual(engine.hasEntitlement('cloud_gist_sync'), true);
    assert.strictEqual(engine.hasEntitlement('unlimited_active_skills'), true);

    const limits = engine.getPlanLimits();
    assert.strictEqual(limits.allowUniversalTranslator, true);
    assert.strictEqual(limits.allowSecurityAudit, true);
  });

  test('Deactivating device resets entitlements cleanly back to Free plan', () => {
    const engine = EntitlementEngine.getInstance();
    engine.deactivateDevice();

    const plan = engine.getCurrentPlan();
    assert.strictEqual(plan.tier, 'free');
    assert.strictEqual(plan.isPaid, false);
    assert.strictEqual(engine.hasEntitlement('universal_translator'), false);
    assert.strictEqual(engine.hasEntitlement('security_audit_scanner'), false);
  });

  test('Rejects invalid license key during activation and preserves Free state', async () => {
    const engine = EntitlementEngine.getInstance();
    const result = await engine.activateLicense('victim@bad.com', 'SKILLYAR-V1.INVALID.KEY');

    assert.strictEqual(result.isValid, false);
    assert.strictEqual(result.isPro, false);
    assert.strictEqual(engine.getCurrentPlan().tier, 'free');
  });
});
