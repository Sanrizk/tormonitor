import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function DELETE(request: Request) {
  try {
    // 1. Tangkap data (token) yang dikirim dari Client Component
    const body = await request.json();
    const token = body.token;

    if (!token) {
      return NextResponse.json({ error: 'Token tidak ditemukan di body request' }, { status: 400 });
    }

    // 2. Simpan token ke dalam Cookie HttpOnly
    const cookieStore = await cookies();
    cookieStore.delete('access_token');

    // 3. Beri respons sukses ke Client
    return NextResponse.json({ success: true, message: 'Token berhasil diamankan!' });

  } catch (error) {
    return NextResponse.json({ error: `Terjadi kesalahan di server: ${error}` }, { status: 500 });
    // console.log(error)
  }
}