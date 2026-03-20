import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // 1. Tangkap data (token) yang dikirim dari Client Component
    const body = await request.json();
    const token = body.token;

    if (!token) {
      return NextResponse.json({ error: 'Token tidak ditemukan di body request' }, { status: 400 });
    }

    // 2. Simpan token ke dalam Cookie HttpOnly
    const cookieStore = await cookies();
    cookieStore.set({
      name: 'access_token', // Nama cookie terserah Anda
      value: token,
      httpOnly: true,       // Mencegah akses dari JavaScript di client (js-cookie, dll)
      secure: process.env.NODE_ENV === 'production', // Wajib HTTPS jika di production
      path: '/',            // Cookie berlaku di seluruh halaman web
      maxAge: 60 * 60 * 24, // Umur cookie: 1 Hari (dalam detik)
      sameSite: 'lax',
    });

    // 3. Beri respons sukses ke Client
    return NextResponse.json({ success: true, message: 'Token berhasil diamankan!' });

  } catch (error) {
    return NextResponse.json({ error: 'Terjadi kesalahan di server' }, { status: 500 });
  }
}