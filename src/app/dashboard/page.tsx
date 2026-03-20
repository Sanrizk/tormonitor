'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

interface User {
  id: string
  email: string
  name: string
  role: string
  avatar: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')

    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      router.push('/login')
    }

    setIsLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('user')
    sessionStorage.removeItem('user')

    const checkToken = async () => {
      try {
        const response = await fetch("/api/check-token", {
          method: "GET",
        });

        if (!response.ok) {
          throw new Error("Gagal mengecek token");
        }

        const data = await response.json();
        return data.token;
      } catch (error) {
        console.error("Error:", error);
      }
    };

    (async () => {
      try {
        const response = await fetch("/api/remove-token", {
          method: "DELETE",
          body: JSON.stringify({token: await checkToken()})
        });

        if(!response.ok) {
          throw new Error("Token tidak ada");
        }

        const data = await response.json();
        console.log(data);
      } catch (error) {
        console.error("Error: ", error);
      }
    })();

    router.push('/login')
  }

  // useEffect(() => {
  //   const checkToken = async () => {
  //     try {
  //       const response = await fetch("/api/check-token", {
  //         method: "GET",
  //       });

  //       if (!response.ok) {
  //         throw new Error("Gagal mengecek token");
  //       }

  //       const data = await response.json();
  //       console.log(data);
  //     } catch (error) {
  //       console.error("Error:", error);
  //     }
  //   };

  //   checkToken();
  // }, []);

  // useEffect(() => {
  //   const delToken = async () => {
  //     try {
  //       const response = await fetch("/api/remove-token", {
  //         method: "DELETE",
  //       });

  //       if(!response.ok) {
  //         throw new Error("Token tidak ada");
  //       }

  //       const data = await response.json();
  //       console.log(data);
  //     } catch (error) {
  //       console.error("Error: ", error);
  //     }
  //   }

  //   delToken();
  // }, [])

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </main>
    )
  }

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                  />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden text-sm text-gray-600 sm:inline">
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Keluar
              </Button>
            </div>
          </div>
        </Container>
      </header>

      {/* Main Content */}
      <Container className="py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Selamat datang, {user.name}!
          </h2>
          <p className="mt-1 text-gray-600">
            Berikut adalah informasi akun Anda
          </p>
        </div>

        {/* Profile Card */}
        <Card className="max-w-2xl">
          <div className="flex items-start gap-6">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-20 w-20 rounded-full bg-gray-100"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">
                {user.name}
              </h3>
              <span className="inline-flex items-center rounded-full bg-primary-50 px-2 py-1 text-xs font-medium text-primary-700 ring-1 ring-inset ring-primary-600/20">
                {user.role === 'admin' ? 'Administrator' : 'Pengguna'}
              </span>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  <span className="text-gray-600">{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z"
                    />
                  </svg>
                  <span className="text-gray-600">ID: {user.id}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Section */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <Card className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="mt-4 text-2xl font-bold text-gray-900">Aktif</p>
            <p className="text-sm text-gray-600">Status Akun</p>
          </Card>

          <Card className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="mt-4 text-2xl font-bold text-gray-900">{new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</p>
            <p className="text-sm text-gray-600">Login Terakhir</p>
          </Card>

          <Card className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003A9.337 9.337 0 0112 19c-2.137 0-4.146-.661-5.874-1.82M15 19.128v2.25a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25v-2.25m8.25-8.25a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                />
              </svg>
            </div>
            <p className="mt-4 text-2xl font-bold text-gray-900 capitalize">{user.role}</p>
            <p className="text-sm text-gray-600">Role Pengguna</p>
          </Card>
        </div>
      </Container>
    </main>
  )
}
