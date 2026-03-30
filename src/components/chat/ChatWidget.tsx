import { useState, useEffect, useRef } from 'react'
import { ChatUser, Message } from './types'

// Default dummy users
const defaultUsers: ChatUser[] = [
  {
    id: '1',
    name: 'Ahmad Rizki',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
    status: 'online',
    lastMessage: 'Halo, apa kabar?',
    lastMessageTime: '10:30'
  },
  {
    id: '2',
    name: 'Budi Santoso',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi',
    status: 'online',
    lastMessage: 'Projeknya sudah selesai?',
    lastMessageTime: '09:15'
  },
  {
    id: '3',
    name: 'Citra Lestari',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Citra',
    status: 'offline',
    lastMessage: 'Terima kasih banyak!',
    lastMessageTime: 'Kemarin'
  },
  {
    id: '4',
    name: 'Dewi Kusuma',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dewi',
    status: 'online',
    lastMessage: 'Sampai jumpa besok',
    lastMessageTime: '08:45'
  },
  {
    id: '5',
    name: 'Eko Pratama',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eko',
    status: 'offline',
    lastMessage: 'Oke, saya mengerti',
    lastMessageTime: 'Kemarin'
  },
  {
    id: '6',
    name: 'Dewi Kusuma',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dewi',
    status: 'online',
    lastMessage: 'Sampai jumpa besok',
    lastMessageTime: '08:45'
  },
  {
    id: '7',
    name: 'Eko Pratama',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eko',
    status: 'offline',
    lastMessage: 'Oke, saya mengerti',
    lastMessageTime: 'Kemarin'
  },
  {
    id: '8',
    name: 'Dewi Kusuma',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dewi',
    status: 'online',
    lastMessage: 'Sampai jumpa besok',
    lastMessageTime: '08:45'
  },
  {
    id: '9',
    name: 'Eko Pratama',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eko',
    status: 'offline',
    lastMessage: 'Oke, saya mengerti',
    lastMessageTime: 'Kemarin'
  }
]

interface ChatWidgetProps {
  users?: ChatUser[]
  position?: 'bottom-right' | 'bottom-left'
  className?: string
}

export function ChatWidget({
  users = defaultUsers,
  position = 'bottom-right',
  className = ''
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [unreadCount, setUnreadCount] = useState(3)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const positionClasses = position === 'bottom-right'
    ? 'bottom-4 right-4'
    : 'bottom-4 left-4'

  // Load dummy messages when selecting a user
  useEffect(() => {
    if (selectedUser) {
      const dummyMessages: Message[] = [
        {
          id: '1',
          senderId: selectedUser.id,
          text: 'Halo, selamat datang!',
          timestamp: '10:00'
        },
        {
          id: '2',
          senderId: 'me',
          text: 'Halo juga! Terima kasih.',
          timestamp: '10:05'
        },
        {
          id: '3',
          senderId: selectedUser.id,
          text: selectedUser.lastMessage,
          timestamp: selectedUser.lastMessageTime
        }
      ]
      setMessages(dummyMessages)
    }
  }, [selectedUser])

  // Scroll to bottom when new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim() && selectedUser) {
      const message: Message = {
        id: Date.now().toString(),
        senderId: 'me',
        text: newMessage,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages([...messages, message])
      setNewMessage('')
    }
  }

  const handleOpenChat = () => {
    setIsOpen(true)
    setUnreadCount(0)
  }

  const handleCloseChat = () => {
    setIsOpen(false)
    setSelectedUser(null)
  }

  const handleBackToList = () => {
    setSelectedUser(null)
  }

  return (
    <div className={`fixed z-50 ${positionClasses} ${className}`}>
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-gray-200"
          style={{ width: '380px', height: '550px' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 bg-primary-600 px-4 py-3">
            {selectedUser ? (
              <>
                <button
                  onClick={handleBackToList}
                  className="mr-2 text-white/80 hover:text-white"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <img
                      src={selectedUser.avatar}
                      alt={selectedUser.name}
                      className="h-8 w-8 rounded-full bg-white"
                    />
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-primary-600 ${
                        selectedUser.status === 'online' ? 'bg-green-400' : 'bg-gray-400'
                      }`}
                    />
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">{selectedUser.name}</p>
                    <p className="text-xs text-white/70">
                      {selectedUser.status === 'online' ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div>
                <p className="font-medium text-white">Pesan</p>
                <p className="text-xs text-white/70">{users.filter(u => u.status === 'online').length} online</p>
              </div>
            )}
            <button
              onClick={handleCloseChat}
              className="text-white/80 hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden bg-gray-50">
            {!selectedUser ? (
              /* User List */
              <div className="h-full overflow-y-auto">
                {users.map((chatUser) => (
                  <button
                    key={chatUser.id}
                    onClick={() => setSelectedUser(chatUser)}
                    className="flex w-full items-center gap-3 border-b border-gray-100 bg-white p-3 transition-colors hover:bg-gray-50"
                  >
                    <div className="relative flex-shrink-0">
                      <img
                        src={chatUser.avatar}
                        alt={chatUser.name}
                        className="h-12 w-12 rounded-full bg-gray-200"
                      />
                      <span
                        className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${
                          chatUser.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1 text-left">
                      <p className="truncate text-sm font-medium text-gray-900">{chatUser.name}</p>
                      <p className="truncate text-xs text-gray-500">{chatUser.lastMessage}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs text-gray-400">{chatUser.lastMessageTime}</span>
                      {chatUser.status === 'online' && (
                        <span className="h-2 w-2 rounded-full bg-primary-500"></span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              /* Chat Messages */
              <div className="flex h-full flex-col">
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.senderId === 'me' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                          message.senderId === 'me'
                            ? 'bg-primary-600 text-white rounded-br-md'
                            : 'bg-white text-gray-900 shadow-sm rounded-bl-md'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.senderId === 'me' ? 'text-primary-100' : 'text-gray-400'
                          }`}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSendMessage} className="border-t border-gray-200 bg-white p-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Ketik pesan..."
                      className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    />
                    <button
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                        />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={handleOpenChat}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/30 transition-all hover:scale-110 hover:bg-primary-700 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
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
            d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
          />
        </svg>

        {/* Notification Badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  )
}
