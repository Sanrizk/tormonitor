# ChatWidget Component

Komponen chat fixed/floating yang reusable dan bisa digunakan di semua halaman.

## Struktur File

```
src/components/chat/
├── ChatWidget.tsx    # Komponen utama
├── types.ts          # Type definitions
└── index.ts          # Export semua komponen
```

## Cara Penggunaan

### 1. Import Komponen

```tsx
import { ChatWidget } from '@/components/chat'
```

### 2. Tambahkan ke Halaman

```tsx
export default function YourPage() {
  return (
    <main>
      {/* Konten halaman */}

      {/* Chat Widget */}
      <ChatWidget position="bottom-right" />
    </main>
  )
}
```

## Props

| Prop | Type | Default | Deskripsi |
|------|------|---------|-----------|
| `users` | `ChatUser[]` | `defaultUsers` | Daftar user untuk chat (opsional) |
| `position` | `'bottom-right' \| 'bottom-left'` | `'bottom-right'` | Posisi floating button |
| `className` | `string` | `''` | Class tambahan untuk styling |

## Contoh Penggunaan dengan Custom Users

```tsx
import { ChatWidget, ChatUser } from '@/components/chat'

const customUsers: ChatUser[] = [
  {
    id: '1',
    name: 'John Doe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    status: 'online',
    lastMessage: 'Hello there!',
    lastMessageTime: '10:30'
  },
  // ... more users
]

export default function Page() {
  return (
    <div>
      <ChatWidget users={customUsers} position="bottom-right" />
    </div>
  )
}
```

## Tipe Data

### ChatUser

```typescript
interface ChatUser {
  id: string
  name: string
  avatar: string
  status: 'online' | 'offline'
  lastMessage: string
  lastMessageTime: string
}
```

### Message

```typescript
interface Message {
  id: string
  senderId: string
  text: string
  timestamp: string
}
```

## Fitur

- ✅ Fixed position floating button
- ✅ List user dengan status online/offline
- ✅ Bubble chat dengan styling berbeda untuk sender/receiver
- ✅ Auto-scroll ke pesan terbaru
- ✅ Notification badge
- ✅ Responsive design
- ✅ Bisa dipakai di multiple pages
- ✅ Custom position (bottom-right/bottom-left)
- ✅ Custom users data

## Halaman yang Sudah Menggunakan

- `/dashboard` - Posisi bottom-right
- `/login` - Posisi bottom-left (contoh penggunaan)

## Catatan

- Komponen ini menggunakan `z-50` untuk memastikan selalu di atas elemen lain
- State chat (messages, selected user) di-reset saat widget ditutup
- Ukuran chat window: 380px x 550px
