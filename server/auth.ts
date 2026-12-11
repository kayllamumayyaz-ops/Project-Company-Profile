import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { db } from './db';
import type { AdminUser } from '../src/types';

export const SESSION_COOKIE = 'parador_admin_session';
const SESSION_SECRET =
  process.env.SESSION_SECRET || 'parador-hotels-uas-secret-key-2026';

interface SessionPayload {
  userId: number;
  email: string;
  exp: number;
}

export function signSessionToken(payload: SessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString(
    'base64url'
  );
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf-8')
    ) as SessionPayload;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

function isHttpsRequest(req: Request): boolean {
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '');
  return req.secure || forwardedProto.split(',')[0].trim() === 'https';
}

export function createSessionCookie(
  req: Request,
  res: Response,
  adminId: number,
  email: string
): string {
  const token = signSessionToken({
    userId: adminId,
    email,
    exp: Date.now() + 1000 * 60 * 60 * 12,
  });
  const isHttps = isHttpsRequest(req);
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: isHttps ? 'none' : 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 1000 * 60 * 60 * 12,
  });
  return token;
}

export function clearSessionCookie(req: Request, res: Response) {
  const isHttps = isHttpsRequest(req);
  res.clearCookie(SESSION_COOKIE, {
    path: '/',
    sameSite: isHttps ? 'none' : 'lax',
    secure: isHttps,
  });
}

export function extractRequestToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }

  const queryToken = req.query?.token;
  if (typeof queryToken === 'string' && queryToken.trim()) {
    return queryToken.trim();
  }

  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE];
  return cookieToken || null;
}

export function getSessionAdmin(req: Request): AdminUser | null {
  const raw = extractRequestToken(req);
  if (!raw) return null;
  const payload = verifySessionToken(raw);
  if (!payload) return null;
  const admin = db.findAdminById(payload.userId);
  if (!admin) return null;
  return {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  };
}

export function requireAdminMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const admin = getSessionAdmin(req);
  if (!admin) {
    res.status(401).json({
      message: 'Akses ditolak. Silakan login terlebih dahulu sebagai administrator.',
    });
    return;
  }
  (req as Request & { admin: AdminUser }).admin = admin;
  next();
}
