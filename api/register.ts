import type { VercelRequest, VercelResponse } from '@vercel/node';
import { json, readBody } from './_lib/auth.js';
import { adminAuth, adminDb, ConfigError } from './_lib/firebaseAdmin.js';
import {
  ALREADY_USED,
  assertRegisterRateLimit,
  normalizeCode,
  redeemCodeForUser,
  resolveCodeSource,
} from './_lib/access.js';

function clientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) return forwarded[0];
  return req.socket?.remoteAddress ?? 'unknown';
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    json(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const payload = readBody(req);
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const password = typeof payload.password === 'string' ? payload.password : '';
  const rawCode = typeof payload.code === 'string' ? payload.code : '';
  const fullName = typeof payload.fullName === 'string' ? payload.fullName.trim() : '';
  const daysRaw = payload.daysPerWeek;
  const daysPerWeek =
    daysRaw === 3 || daysRaw === 4 || daysRaw === 5
      ? daysRaw
      : daysRaw === '3' || daysRaw === '4' || daysRaw === '5'
        ? Number(daysRaw)
        : null;
  const code = normalizeCode(rawCode);

  if (!email || !password || !code) {
    json(res, 400, { error: 'Email, password and access code are required.' });
    return;
  }
  if (password.length < 6) {
    json(res, 400, { error: 'Password must be at least 6 characters.' });
    return;
  }
  if (daysPerWeek !== 3 && daysPerWeek !== 4 && daysPerWeek !== 5) {
    json(res, 400, { error: 'Choose how many days per week you train.' });
    return;
  }

  try {
    if (!(await assertRegisterRateLimit(clientIp(req)))) {
      json(res, 429, { error: 'Too many signup attempts. Try again later.' });
      return;
    }

    const source = await resolveCodeSource(rawCode);
    if (!source) {
      json(res, 400, { error: 'This code is not valid.' });
      return;
    }

    const dbRedeemed = await adminDb().doc(`redeemed_codes/${code}`).get();
    if (dbRedeemed.exists) {
      json(res, 409, { error: ALREADY_USED });
      return;
    }

    let uid: string;
    try {
      const created = await adminAuth().createUser({
        email,
        password,
        displayName: fullName || undefined,
      });
      uid = created.uid;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (/email-already-exists|EMAIL_EXISTS/i.test(message)) {
        json(res, 409, { error: 'An account with this email already exists. Log in instead.' });
        return;
      }
      if (/invalid-email|INVALID_EMAIL/i.test(message)) {
        json(res, 400, { error: 'Enter a valid email address.' });
        return;
      }
      if (/weak-password|WEAK_PASSWORD/i.test(message)) {
        json(res, 400, { error: 'Password must be at least 6 characters.' });
        return;
      }
      throw err;
    }

    try {
      await redeemCodeForUser({ uid, email, rawCode, source });
      const now = new Date().toISOString();
      await adminDb()
        .doc(`profiles/${uid}`)
        .set(
          {
            email,
            full_name: fullName || email.split('@')[0] || 'Athlete',
            username: email.split('@')[0],
            current_week: 1,
            program_start_date: now.slice(0, 10),
            days_per_week: daysPerWeek,
            created_at: now,
            updated_at: now,
          },
          { merge: true }
        );
    } catch (err) {
      try {
        await adminAuth().deleteUser(uid);
      } catch (cleanupErr) {
        console.error('[register] cleanup failed for', uid, cleanupErr);
      }
      if (err instanceof Error && err.message === 'ALREADY_USED') {
        json(res, 409, { error: ALREADY_USED });
        return;
      }
      throw err;
    }

    json(res, 200, { ok: true, uid });
  } catch (err) {
    console.error('[register]', err);
    if (err instanceof ConfigError) {
      json(res, 500, { error: `Server is not configured correctly (${err.message}).` });
      return;
    }
    json(res, 500, { error: 'Could not create your account.' });
  }
}
