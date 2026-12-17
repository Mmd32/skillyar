/**
 * Offline Cryptographic License System (licenseSystem.ts)
 * Ed25519 offline cryptographic verification via Web Crypto API:
 * - Hardcoded PUBLIC_KEY in client
 * - verifyLicenseKey(email, licenseKey): zero-network cryptographic verification
 * - Enforces Freemium gates when isPro === false: max 5 active skills, max 1 agent, 1 workspace, and blocking Universal Translator & Gist Sync
 */

import { FreemiumLimits, LicensePayload, LicenseVerificationResult } from './types.js';

export class LicenseSystem {
  /**
   * Hardcoded Public Key (32-byte raw Ed25519 in Hex)
   */
  public static EMBEDDED_PUBLIC_KEY_HEX =
    '1b7eca9e3084a4961785ad3abed5735c72537e99e1d53dfb25932ba6c00c3833';

  /**
   * Tests sign with a throwaway private key, so they swap the embedded public key for the matching test one.
   * Production code never calls this; the shipped key stays the constant above.
   */
  public static useTestPublicKey(hex: string): void {
    this.EMBEDDED_PUBLIC_KEY_HEX = hex;
    this.cachedCryptoKey = null;
  }

  public static readonly FREEMIUM_LIMITS: FreemiumLimits = {
    maxActiveSkills: 5,
    maxTargetAgents: 1,
    maxWorkspaces: 1,
    allowUniversalTranslator: false,
    allowGistSync: false,
  };

  public static readonly PRO_LIMITS: FreemiumLimits = {
    maxActiveSkills: 999999,
    maxTargetAgents: 999999,
    maxWorkspaces: 999999,
    allowUniversalTranslator: true,
    allowGistSync: true,
  };

  private static cachedCryptoKey: CryptoKey | null = null;

  /**
   * Helper: Hex to Uint8Array
   */
  public static hexToBytes(hex: string): Uint8Array {
    const cleanHex = hex.trim().replace(/^0x/i, '');
    const bytes = new Uint8Array(cleanHex.length / 2);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = parseInt(cleanHex.substr(i * 2, 2), 16);
    }
    return bytes;
  }

  /**
   * Helper: Uint8Array to Hex
   */
  public static bytesToHex(bytes: Uint8Array): string {
    return Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  /**
   * Helper: Base64URL encode/decode
   */
  public static base64UrlEncode(bytes: Uint8Array): string {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const b64 = typeof btoa !== 'undefined'
      ? btoa(binary)
      : Buffer.from(binary, 'binary').toString('base64');
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  public static base64UrlDecode(str: string): Uint8Array {
    let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const binary = typeof atob !== 'undefined'
      ? atob(base64)
      : Buffer.from(base64, 'base64').toString('binary');
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  /**
   * Import the embedded public key into Web Crypto API
   */
  private static async getPublicKey(customHex?: string): Promise<CryptoKey> {
    if (this.cachedCryptoKey && !customHex) {
      return this.cachedCryptoKey;
    }

    const keyHex = customHex || this.EMBEDDED_PUBLIC_KEY_HEX;
    const rawBytes = this.hexToBytes(keyHex);

    const subtle = globalThis.crypto?.subtle;
    if (!subtle) {
      throw new Error('Web Crypto API (crypto.subtle) is not available in this runtime.');
    }

    const key = await subtle.importKey(
      'raw',
      rawBytes as unknown as BufferSource,
      { name: 'Ed25519' },
      true,
      ['verify']
    );

    if (!customHex) {
      this.cachedCryptoKey = key;
    }

    return key;
  }

  /**
   * Verify license key offline against user email and embedded public key
   * License format: SKILLYAR-V1.<base64url(payloadJson)>.<base64url(signature)>
   */
  public static async verifyLicenseKey(
    email: string,
    licenseKey: string,
    customPublicKeyHex?: string
  ): Promise<LicenseVerificationResult> {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedKey = licenseKey.trim();

    if (!trimmedKey) {
      return {
        isValid: false,
        isPro: false,
        errorMessage: 'License key is required.',
      };
    }

    const parts = trimmedKey.split('.');
    if (parts.length !== 3 || parts[0] !== 'SKILLYAR-V1') {
      return {
        isValid: false,
        isPro: false,
        errorMessage: 'Invalid license format. Expected "SKILLYAR-V1.<payload>.<signature>"',
      };
    }

    try {
      const payloadBytes = this.base64UrlDecode(parts[1]);
      const signatureBytes = this.base64UrlDecode(parts[2]);

      const payloadString = new TextDecoder().decode(payloadBytes);
      const payload: LicensePayload = JSON.parse(payloadString);

      // 1. Verify email match
      if (payload.email.trim().toLowerCase() !== trimmedEmail) {
        return {
          isValid: false,
          isPro: false,
          errorMessage: `License was issued to "${payload.email}", which does not match "${trimmedEmail}".`,
        };
      }

      // 2. Verify expiration if non-lifetime
      if (payload.expiresAt && Date.now() > payload.expiresAt) {
        const expiredDate = new Date(payload.expiresAt).toLocaleDateString('fa-IR');
        return {
          isValid: false,
          isPro: false,
          expiresAt: payload.expiresAt,
          errorMessage: `License expired on ${expiredDate}.`,
        };
      }

      // 3. Cryptographically verify signature using Web Crypto API
      const cryptoKey = await this.getPublicKey(customPublicKeyHex);
      const subtle = globalThis.crypto.subtle;

      const isValidSignature = await subtle.verify(
        'Ed25519',
        cryptoKey,
        signatureBytes as unknown as BufferSource,
        payloadBytes as unknown as BufferSource
      );

      if (!isValidSignature) {
        return {
          isValid: false,
          isPro: false,
          errorMessage: 'Cryptographic signature verification failed: signature does not match public key.',
        };
      }

      const isPro = payload.tier === 'pro' || payload.tier === 'enterprise';

      return {
        isValid: true,
        isPro,
        email: payload.email,
        tier: payload.tier,
        expiresAt: payload.expiresAt,
      };
    } catch (err: any) {
      return {
        isValid: false,
        isPro: false,
        errorMessage: `License verification error: ${err.message}`,
      };
    }
  }

  /**
   * Admin Helper: Sign a license key using the admin private key (in PKCS#8 format)
   */
  public static async signLicensePayload(
    payload: LicensePayload,
    pkcs8PrivateKeyHex: string
  ): Promise<string> {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) {
      throw new Error('Web Crypto API is not available.');
    }

    const privBytes = this.hexToBytes(pkcs8PrivateKeyHex);
    const privateKey = await subtle.importKey(
      'pkcs8',
      privBytes as unknown as BufferSource,
      { name: 'Ed25519' },
      false,
      ['sign']
    );

    const payloadJson = JSON.stringify(payload);
    const payloadBytes = new TextEncoder().encode(payloadJson);

    const signatureArrayBuffer = await subtle.sign('Ed25519', privateKey, payloadBytes);
    const signatureBytes = new Uint8Array(signatureArrayBuffer);

    const b64Payload = this.base64UrlEncode(payloadBytes);
    const b64Signature = this.base64UrlEncode(signatureBytes);

    return `SKILLYAR-V1.${b64Payload}.${b64Signature}`;
  }
}

/**
 * Feature Gate Enforcer for Freemium vs Pro tier
 */
export class FeatureGateEnforcer {
  private isPro: boolean;

  constructor(isPro = false) {
    this.isPro = isPro;
  }

  public setPro(isPro: boolean): void {
    this.isPro = isPro;
  }

  public getLimits(): FreemiumLimits {
    return this.isPro ? LicenseSystem.PRO_LIMITS : LicenseSystem.FREEMIUM_LIMITS;
  }

  public canActivateSkill(currentActiveCount: number): { allowed: boolean; reason?: string } {
    const limits = this.getLimits();
    if (currentActiveCount >= limits.maxActiveSkills) {
      return {
        allowed: false,
        reason: `نسخه رایگان حداکثر به ${limits.maxActiveSkills} اسکیل فعال محدود است. برای فعال‌سازی نامحدود به نسخه پرو ارتقا دهید.`,
      };
    }
    return { allowed: true };
  }

  public canAddTargetAgent(currentTargetCount: number): { allowed: boolean; reason?: string } {
    const limits = this.getLimits();
    if (currentTargetCount >= limits.maxTargetAgents) {
      return {
        allowed: false,
        reason: `نسخه رایگان تنها به همگام‌سازی با ${limits.maxTargetAgents} ایجنت محدود است. برای پشتیبانی چند-ایجنت به پرو ارتقا دهید.`,
      };
    }
    return { allowed: true };
  }

  public canCreateWorkspace(currentWorkspaceCount: number): { allowed: boolean; reason?: string } {
    const limits = this.getLimits();
    if (currentWorkspaceCount >= limits.maxWorkspaces) {
      return {
        allowed: false,
        reason: `نسخه رایگان تنها از ${limits.maxWorkspaces} فضای کاری پشتیبانی می‌کند.`,
      };
    }
    return { allowed: true };
  }

  public assertUniversalTranslator(): void {
    if (!this.getLimits().allowUniversalTranslator) {
      throw new Error(
        'مبدل سراسری اسکیل‌ها (Universal Skill Translator) تنها در نسخه پرو اسکیلیار فعال است.'
      );
    }
  }

  public assertGistSync(): void {
    if (!this.getLimits().allowGistSync) {
      throw new Error(
        'همگام‌سازی ابری گیت‌هاب گیست (Gist Cloud Sync) مخصوص نسخه پرو اسکیلیار است.'
      );
    }
  }
}
