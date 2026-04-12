import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
import { db } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

export interface JWTPayload {
  userId: string;
  email: string;
  name: string | null;
  role: string;
}

export function signToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): JWTPayload {
  return jwt.verify(token, JWT_SECRET) as JWTPayload;
}

export function getTokenFromRequest(request: NextRequest): string | null {
  const cookie = request.cookies.get('auth_token')?.value;
  if (cookie) return cookie;

  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }

  return null;
}

export async function authenticateRequest(request: NextRequest): Promise<{
  user: JWTPayload;
} | null> {
  const token = getTokenFromRequest(request);
  if (!token) return null;

  try {
    const decoded = verifyToken(token);
    const user = await db.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true, role: true },
    });
    if (!user) return null;
    return {
      user: {
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  } catch {
    return null;
  }
}

export function requireRole(...allowedRoles: string[]) {
  return async (request: NextRequest) => {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return { authorized: false, status: 401, error: 'Authentication required' };
    }
    if (!allowedRoles.includes(auth.user.role)) {
      return { authorized: false, status: 403, error: 'Insufficient permissions' };
    }
    return { authorized: true, user: auth.user };
  };
}
