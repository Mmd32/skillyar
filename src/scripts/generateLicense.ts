/**
 * Admin CLI: Offline License Generator for Skillyar
 * Uses master Ed25519 private key (PKCS#8 format) to cryptographically sign licenses
 * Usage:
 *   node dist/scripts/generateLicense.js user@example.com [tier] [validDays]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { LicenseSystem } from '../licenseSystem.js';
import { LicensePayload } from '../types.js';

// The private key is never stored in the repository. Provide it on the issuing machine only:
//   SKILLYAR_SIGNING_KEY_HEX=<64 hex chars>   or   ~/.skillyar-signing/signing-key.hex (mode 600)
const PKCS8_ED25519_PREFIX = '302e020100300506032b657004220420';

function loadMasterPrivateKeyHex(): string {
  let seed = (process.env.SKILLYAR_SIGNING_KEY_HEX || '').trim();
  if (!seed) {
    const file = path.join(os.homedir(), '.skillyar-signing', 'signing-key.hex');
    if (fs.existsSync(file)) {
      if ((fs.statSync(file).mode & 0o077) !== 0) throw new Error(`${file} must not be readable by others (chmod 600).`);
      seed = fs.readFileSync(file, 'utf8').trim();
    }
  }
  if (!/^[0-9a-f]{64}$/i.test(seed)) throw new Error('No signing key found. Set SKILLYAR_SIGNING_KEY_HEX or create ~/.skillyar-signing/signing-key.hex.');
  return PKCS8_ED25519_PREFIX + seed;
}

async function main() {
  const args = process.argv.slice(2);
  const email = args[0] || 'developer@skillyar.dev';
  const tier = (args[1] as 'pro' | 'enterprise') || 'pro';
  const daysValid = args[2] ? parseInt(args[2], 10) : 365;

  const now = Date.now();
  const expiresAt = daysValid === 0 ? null : now + daysValid * 24 * 60 * 60 * 1000;

  const payload: LicensePayload = {
    email: email.trim().toLowerCase(),
    tier,
    issuedAt: now,
    expiresAt,
    features: ['all_agents', 'universal_translator', 'gist_cloud_sync', 'unlimited_workspaces'],
  };

  try {
    const licenseKey = await LicenseSystem.signLicensePayload(payload, loadMasterPrivateKeyHex());

    console.log('\n======================================================');
    console.log('       SKILLYAR CRYPTOGRAPHIC LICENSE GENERATOR       ');
    console.log('======================================================\n');
    console.log(`Issued To:   ${payload.email}`);
    console.log(`Tier:        ${payload.tier.toUpperCase()}`);
    console.log(`Issued Date: ${new Date(now).toISOString()}`);
    console.log(`Expires:     ${expiresAt ? new Date(expiresAt).toISOString() : 'LIFETIME'}`);
    console.log('\n--- LICENSE KEY (COPY BELOW) ---');
    console.log(licenseKey);
    console.log('--------------------------------\n');

    // Self-test verification immediately
    const verification = await LicenseSystem.verifyLicenseKey(email, licenseKey);
    console.log('Self-Test Verification Result:');
    console.log(verification);
    console.log('\n======================================================\n');
  } catch (err: any) {
    console.error('Failed to generate license:', err.message);
    process.exit(1);
  }
}

main();
