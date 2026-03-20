import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Ingat: Selalu gunakan 'await' untuk Next.js 15 ke atas!
    const cookieStore = await cookies();
    
    // Ambil nilai cookie berdasarkan nama yang kita set sebelumnya ('access_token')
    const token = cookieStore.get('access_token')?.value;

    // Jika token tidak ada
    if (!token) {
      return NextResponse.json(
        { 
          isLoggedIn: false, 
          message: 'Token tidak ditemukan. Anda belum login.' 
        }, 
        { status: 401 }
      );
    }

    // Jika token ada, kita kembalikan respons sukses.
    // Tips: Untuk debugging, kita bisa tampilkan sedikit potongan tokennya, 
    // tapi jangan tampilkan token utuh di production untuk keamanan.
    return NextResponse.json({
      isLoggedIn: true,
      message: 'Token berhasil dibaca oleh server!',
      // tokenPreview: token.substring(0, 15) + '...' // Menampilkan 15 karakter pertama
      token: token // Menampilkan 15 karakter pertama
    });

  } catch (error) {
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengecek token' }, 
      { status: 500 }
    );
  }
}