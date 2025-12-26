import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getTokenFromHeader } from '@/lib/auth';

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    userId: string;
    email: string;
    role: 'user' | 'vendor' | 'admin';
  };
}

export async function authMiddleware(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const token = getTokenFromHeader(authHeader);

  if (!token) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
  }

  return decoded;
}

export async function vendorMiddleware(request: NextRequest) {
  const user = await authMiddleware(request);

  if (user instanceof NextResponse) {
    return user;
  }

  if (user.role !== 'vendor' && user.role !== 'admin') {
    return NextResponse.json({ error: 'Vendor access required' }, { status: 403 });
  }

  return user;
}

export async function adminMiddleware(request: NextRequest) {
  const user = await authMiddleware(request);

  if (user instanceof NextResponse) {
    return user;
  }

  if (user.role !== 'admin') {
    return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
  }

  return user;
}
