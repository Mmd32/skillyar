/**
 * Centralized Entitlement & Licensing Engine (entitlements.ts)
 * =============================================================
 * Enforces unified commercial access control across desktop and client layers.
 * Avoids scattered hardcoded checks (e.g. `if (plan === 'pro')`).
 */

import { LicenseSystem } from './licenseSystem.js';
import { LicenseVerificationResult } from './types.js';

export type PlanTier = 'free' | 'pro' | 'team' | 'enterprise';

export type FeatureIdentifier =
  | 'core_skill_management'
  | 'multi_agent_deployment'
  | 'universal_translator'
  | 'security_audit_scanner'
  | 'unlimited_active_skills'
  | 'unlimited_workspaces'
  | 'cloud_gist_sync'
  | 'team_bundle_management'
  | 'priority_support';

export interface PlanLimits {
  maxActiveSkills: number;
  maxTargetAgents: number;
  maxWorkspaces: number;
  allowUniversalTranslator: boolean;
  allowSecurityAudit: boolean;
  allowGistSync: boolean;
  allowTeamBundles: boolean;
}

export interface PlanDefinition {
  tier: PlanTier;
  displayName: string;
  description: string;
  isPaid: boolean;
  features: FeatureIdentifier[];
  limits: PlanLimits;
}

export interface StoredLicenseState {
  key: string;
  email: string;
  tier: PlanTier;
  activatedAt: number;
  expiresAt: number | null;
  deviceId: string;
  lastVerifiedAt: number;
}

export interface TrialStatus {
  isInTrial: boolean;
  daysRemaining: number;
  expiresAt: number | null;
}

export class EntitlementEngine {
  private static instance: EntitlementEngine | null = null;
  private currentLicense: StoredLicenseState | null = null;
  private deviceId: string;

  public static readonly PLANS: Record<PlanTier, PlanDefinition> = {
    free: {
      tier: 'free',
      displayName: 'Community Free',
      description: 'Essential local AI agent skills management',
      isPaid: false,
      features: ['core_skill_management', 'multi_agent_deployment'],
      limits: {
        maxActiveSkills: 10,
        maxTargetAgents: 2,
        maxWorkspaces: 1,
        allowUniversalTranslator: false,
        allowSecurityAudit: false,
        allowGistSync: false,
        allowTeamBundles: false,
      },
    },
    pro: {
      tier: 'pro',
      displayName: 'Professional',
      description: 'Unlimited agents, AST translation, security audits, and cloud sync',
      isPaid: true,
      features: [
        'core_skill_management',
        'multi_agent_deployment',
        'universal_translator',
        'security_audit_scanner',
        'unlimited_active_skills',
        'unlimited_workspaces',
        'cloud_gist_sync',
      ],
      limits: {
        maxActiveSkills: 999999,
        maxTargetAgents: 999999,
        maxWorkspaces: 999999,
        allowUniversalTranslator: true,
        allowSecurityAudit: true,
        allowGistSync: true,
        allowTeamBundles: false,
      },
    },
    team: {
      tier: 'team',
      displayName: 'Team & Studio',
      description: 'Centralized skill management and sharing for developer teams',
      isPaid: true,
      features: [
        'core_skill_management',
        'multi_agent_deployment',
        'universal_translator',
        'security_audit_scanner',
        'unlimited_active_skills',
        'unlimited_workspaces',
        'cloud_gist_sync',
        'team_bundle_management',
        'priority_support',
      ],
      limits: {
        maxActiveSkills: 999999,
        maxTargetAgents: 999999,
        maxWorkspaces: 999999,
        allowUniversalTranslator: true,
        allowSecurityAudit: true,
        allowGistSync: true,
        allowTeamBundles: true,
      },
    },
    enterprise: {
      tier: 'enterprise',
      displayName: 'Enterprise',
      description: 'Custom security policies, SAML, and dedicated support',
      isPaid: true,
      features: [
        'core_skill_management',
        'multi_agent_deployment',
        'universal_translator',
        'security_audit_scanner',
        'unlimited_active_skills',
        'unlimited_workspaces',
        'cloud_gist_sync',
        'team_bundle_management',
        'priority_support',
      ],
      limits: {
        maxActiveSkills: 999999,
        maxTargetAgents: 999999,
        maxWorkspaces: 999999,
        allowUniversalTranslator: true,
        allowSecurityAudit: true,
        allowGistSync: true,
        allowTeamBundles: true,
      },
    },
  };

  private constructor() {
    this.deviceId = this.getOrCreateDeviceId();
  }

  public static getInstance(): EntitlementEngine {
    if (!this.instance) {
      this.instance = new EntitlementEngine();
    }
    return this.instance;
  }

  /**
   * Generates or retrieves a stable, non-invasive device ID
   */
  private getOrCreateDeviceId(): string {
    if (typeof localStorage !== 'undefined') {
      let id = localStorage.getItem('skillyar_device_id');
      if (!id) {
        id = 'dev_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
        localStorage.setItem('skillyar_device_id', id);
      }
      return id;
    }
    return 'dev_node_runtime';
  }

  /**
   * Returns current active plan tier and definitions
   */
  public getCurrentPlan(): PlanDefinition {
    if (this.currentLicense) {
      // Check for expiration
      if (this.currentLicense.expiresAt && Date.now() > this.currentLicense.expiresAt) {
        return EntitlementEngine.PLANS.free;
      }
      return EntitlementEngine.PLANS[this.currentLicense.tier] || EntitlementEngine.PLANS.free;
    }
    return EntitlementEngine.PLANS.free;
  }

  /**
   * Checks whether the current session has access to a specific feature
   */
  public hasEntitlement(feature: FeatureIdentifier): boolean {
    const plan = this.getCurrentPlan();
    return plan.features.includes(feature);
  }

  /**
   * Returns numeric and boolean operational limits
   */
  public getPlanLimits(): PlanLimits {
    return this.getCurrentPlan().limits;
  }

  /**
   * Activates a license key using Ed25519 asymmetric cryptography
   */
  public async activateLicense(email: string, licenseKey: string): Promise<LicenseVerificationResult> {
    const result = await LicenseSystem.verifyLicenseKey(email, licenseKey);

    if (result.isValid && result.isPro) {
      const tier: PlanTier = (result.tier as PlanTier) || 'pro';
      this.currentLicense = {
        key: licenseKey,
        email: email,
        tier: tier,
        activatedAt: Date.now(),
        expiresAt: result.expiresAt ?? null,
        deviceId: this.deviceId,
        lastVerifiedAt: Date.now(),
      };

      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('skillyar_license_data', JSON.stringify(this.currentLicense));
      }
    }

    return result;
  }

  /**
   * Loads saved license from storage if present
   */
  public async loadStoredLicense(): Promise<boolean> {
    if (typeof localStorage === 'undefined') return false;

    try {
      const raw = localStorage.getItem('skillyar_license_data');
      if (!raw) return false;

      const parsed: StoredLicenseState = JSON.parse(raw);
      // Re-verify cryptographically
      const res = await LicenseSystem.verifyLicenseKey(parsed.email, parsed.key);
      if (res.isValid && res.isPro) {
        this.currentLicense = parsed;
        return true;
      } else {
        localStorage.removeItem('skillyar_license_data');
        this.currentLicense = null;
        return false;
      }
    } catch {
      return false;
    }
  }

  /**
   * Deactivates the current device
   */
  public deactivateDevice(): boolean {
    this.currentLicense = null;
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('skillyar_license_data');
    }
    return true;
  }

  /**
   * Current stored license state
   */
  public getLicenseState(): StoredLicenseState | null {
    return this.currentLicense;
  }

  /**
   * Trial status helper (if trial period is enabled)
   */
  public getTrialStatus(): TrialStatus {
    return {
      isInTrial: false,
      daysRemaining: 0,
      expiresAt: null,
    };
  }
}
