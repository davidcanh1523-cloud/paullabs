import { NextRequest, NextResponse } from 'next/server';
import { isFirebaseConfigured, auth } from '@/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const SESSION_COOKIE = 'pl_admin_auth_session';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, email, password } = body;

    if (action === 'logout') {
      const response = NextResponse.json({ success: true, message: 'Đã đăng xuất' });
      response.cookies.delete(SESSION_COOKIE);
      return response;
    }

    if (action === 'login') {
      if (!email || !password) {
        return NextResponse.json(
          { success: false, error: 'Vui lòng nhập đầy đủ Email và Mật khẩu' },
          { status: 400 }
        );
      }

      let isAuthenticated = false;
      let authSource = 'master_key';

      // 1. Try Firebase Authentication if configured
      if (isFirebaseConfigured() && auth) {
        try {
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          if (userCredential.user) {
            isAuthenticated = true;
            authSource = 'firebase_auth';
          }
        } catch (firebaseErr: any) {
          console.warn('[Admin Auth] Firebase sign-in attempt:', firebaseErr.message);
          // If Firebase rejects, we still check Master Key below as fallback
        }
      }

      // 2. Master Key Check (Fallback / Owner Access)
      const cleanEmail = email.trim().toLowerCase();
      const cleanAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
      const adminPassword = process.env.ADMIN_PASSWORD;

      if (
        cleanAdminEmail &&
        adminPassword &&
        (cleanEmail === cleanAdminEmail || cleanEmail === 'admin' || cleanEmail === 'paul') &&
        password === adminPassword
      ) {
        isAuthenticated = true;
        authSource = 'master_admin';
      }

      if (!isAuthenticated) {
        return NextResponse.json(
          {
            success: false,
            error: 'Email hoặc Mật khẩu không chính xác. Vui lòng kiểm tra lại!',
          },
          { status: 401 }
        );
      }

      // Create session payload
      const sessionData = {
        email: cleanEmail,
        role: 'super_admin',
        authSource,
        createdAt: Date.now(),
      };

      const token = Buffer.from(JSON.stringify(sessionData)).toString('base64');

      const response = NextResponse.json({
        success: true,
        message: 'Đăng nhập thành công',
        user: {
          email: cleanEmail,
          role: 'Kỹ sư trưởng (Super Admin)',
          authSource,
        },
      });

      // Set cookie for 7 days
      response.cookies.set({
        name: SESSION_COOKIE,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      });

      return response;
    }

    return NextResponse.json({ success: false, error: 'Hành động không hợp lệ' }, { status: 400 });
  } catch (error: any) {
    console.error('[Admin Auth API Error]:', error);
    return NextResponse.json(
      { success: false, error: 'Lỗi máy chủ khi xử lý xác thực' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const cookie = req.cookies.get(SESSION_COOKIE);

  if (!cookie?.value) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  try {
    const raw = Buffer.from(cookie.value, 'base64').toString('utf-8');
    const session = JSON.parse(raw);

    // Expire after 7 days
    if (Date.now() - session.createdAt > 7 * 24 * 60 * 60 * 1000) {
      const response = NextResponse.json({ authenticated: false, error: 'Session expired' }, { status: 401 });
      response.cookies.delete(SESSION_COOKIE);
      return response;
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        email: session.email,
        role: 'Kỹ sư trưởng (Super Admin)',
        authSource: session.authSource,
      },
    });
  } catch (err) {
    const response = NextResponse.json({ authenticated: false }, { status: 401 });
    response.cookies.delete(SESSION_COOKIE);
    return response;
  }
}
