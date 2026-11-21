import { randomInt } from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { adminAuth, adminDb } from './firebaseAdmin.js';

export const GRANDFATHER_BEFORE = new Date('2026-11-17T00:00:00.000Z');
export const ALREADY_USED =
  'This code has already been used. DM me on Instagram if this is a mistake.';

export function normalizeCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function userRef(uid: string) {
  return adminDb().doc(`users/${uid}`);
}

export async function grantAccess(uid: string, extra: Record<string, unknown> = {}) {
  await userRef(uid).set(
    {
      hasAccess: true,
      grantedAt: FieldValue.serverTimestamp(),
      ...extra,
    },
    { merge: true }
  );
}

export async function hasAccessFlag(uid: string): Promise<boolean> {
  const snap = await userRef(uid).get();
  return snap.exists && snap.data()?.hasAccess === true;
}

/** Existing accounts created before 2026-11-17 keep access. */
export async function ensureGrandfathered(uid: string, email: string | null): Promise<boolean> {
  if (await hasAccessFlag(uid)) return true;

  const record = await adminAuth().getUser(uid);
  const created = record.metadata.creationTime
    ? new Date(record.metadata.creationTime)
    : null;

  if (created && created < GRANDFATHER_BEFORE) {
    await grantAccess(uid, {
      email: email ?? record.email ?? null,
      grandfathered: true,
    });
    return true;
  }

  return false;
}

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function randomManualCode(length = 8): string {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += ALPHABET[randomInt(ALPHABET.length)];
  }
  return out;
}

type GumroadVerify = {
  success?: boolean;
  purchase?: {
    refunded?: boolean;
    chargebacked?: boolean;
    disputed?: boolean;
  };
};

export async function verifyGumroadLicense(licenseKey: string): Promise<boolean> {
  const productId = process.env.GUMROAD_PRODUCT_ID;
  if (!productId) return false;

  // URLSearchParams form-encodes the trailing "==" in the product id correctly.
  const body = new URLSearchParams({
    product_id: productId,
    license_key: licenseKey,
    increment_uses_count: 'false',
  });

  const response = await fetch('https://api.gumroad.com/v2/licenses/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!response.ok) return false;

  const data = (await response.json()) as GumroadVerify;
  const purchase = data.purchase;
  return (
    data.success === true &&
    purchase?.refunded !== true &&
    purchase?.chargebacked !== true &&
    purchase?.disputed !== true
  );
}

export type CodeSource = 'manual' | 'gumroad';

/** Returns the code source if it is valid and not disabled. Does not check redemption. */
export async function resolveCodeSource(
  raw: string
): Promise<CodeSource | null> {
  const code = normalizeCode(raw);
  if (!code) return null;

  const manual = await adminDb().doc(`access_codes/${code}`).get();
  if (manual.exists) {
    if (manual.data()?.disabled === true) return null;
    return 'manual';
  }
  if (await verifyGumroadLicense(raw.trim())) return 'gumroad';
  return null;
}

/** Atomically mark a code as used and grant hasAccess to uid. */
export async function redeemCodeForUser(opts: {
  uid: string;
  email: string | null;
  rawCode: string;
  source: CodeSource;
}): Promise<void> {
  const code = normalizeCode(opts.rawCode);
  const db = adminDb();
  const redeemedRef = db.doc(`redeemed_codes/${code}`);

  await db.runTransaction(async (tx) => {
    const already = await tx.get(redeemedRef);
    if (already.exists) {
      const owner = already.data()?.uid as string | undefined;
      if (owner && owner !== opts.uid) {
        throw new Error('ALREADY_USED');
      }
    } else {
      tx.set(redeemedRef, {
        uid: opts.uid,
        email: opts.email,
        source: opts.source,
        redeemedAt: FieldValue.serverTimestamp(),
      });
    }
    tx.set(
      db.doc(`users/${opts.uid}`),
      {
        hasAccess: true,
        email: opts.email,
        grantedAt: FieldValue.serverTimestamp(),
        source: opts.source,
      },
      { merge: true }
    );
  });
}

const REGISTER_WINDOW_MS = 60 * 60 * 1000;
const REGISTER_MAX_PER_WINDOW = 10;

/** Soft IP throttle for public register. Fail-open if Firestore write fails. */
export async function assertRegisterRateLimit(ip: string): Promise<boolean> {
  const safe = (ip || 'unknown').replace(/[^a-zA-Z0-9._:-]/g, '_').slice(0, 80);
  const ref = adminDb().doc(`rate_limits/register_${safe}`);
  try {
    const allowed = await adminDb().runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const now = Date.now();
      const data = snap.data() as { windowStart?: number; count?: number } | undefined;
      const windowStart = data?.windowStart ?? now;
      const count = data?.count ?? 0;
      if (now - windowStart > REGISTER_WINDOW_MS) {
        tx.set(ref, { windowStart: now, count: 1, ip: safe });
        return true;
      }
      if (count >= REGISTER_MAX_PER_WINDOW) return false;
      tx.set(ref, { windowStart, count: count + 1, ip: safe }, { merge: true });
      return true;
    });
    return allowed;
  } catch (err) {
    console.error('[rate-limit] register check failed:', err);
    return true;
  }
}
