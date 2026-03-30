export interface ChatUser {
  id: string
  name: string
  avatar: string
  status: 'online' | 'offline'
  lastMessage: string
  lastMessageTime: string
}

export interface Message {
  id: string
  senderId: string
  text: string
  timestamp: string
}

export interface ChatWidgetProps {
  users?: ChatUser[]
  currentUserId?: string
  onSendMessage?: (userId: string, message: string) => void
  className?: string
  position?: 'bottom-right' | 'bottom-left'
}
