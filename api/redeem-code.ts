import type { VercelRequest, VercelResponse } from '@vercel/node';
import { json, readBody, requireUser } from './_lib/auth.js';
import {
  ALREADY_USED,
  hasAccessFlag,
  normalizeCode,
  redeemCodeForUser,
  resolveCodeSource,
} from './_lib/access.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    json(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const user = await requireUser(req, res);
  if (!user) return;

  const payload = readBody(req);
  const raw = typeof payload.code === 'string' ? payload.code : '';
  const code = normalizeCode(raw);
  if (!code) {
    json(res, 400, { error: 'Enter your access code.' });
    return;
  }

  try {
    if (await hasAccessFlag(user.uid)) {
      json(res, 200, { hasAccess: true });
      return;
    }

    const source = await resolveCodeSource(raw);
    if (!source) {
      json(res, 400, { error: 'This code is not valid.' });
      return;
    }

    try {
      await redeemCodeForUser({
        uid: user.uid,
        email: user.email,
        rawCode: raw,
        source,
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'ALREADY_USED') {
        json(res, 409, { error: ALREADY_USED });
        return;
      }
      throw err;
    }

    json(res, 200, { hasAccess: true });
  } catch (err) {
    console.error('[redeem-code]', err);
    json(res, 500, { error: 'Could not redeem this code.' });
  }
}
