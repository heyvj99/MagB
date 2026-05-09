import { ChatWindow } from '@/components/chat/ChatWindow'

export const metadata = {
  title: 'Chat — VJ Wankhede',
  description: 'Ask me anything about my career, skills, and background.',
}

export default function ChatPage() {
  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center p-4">
      <div className="w-full max-w-xl h-[600px]">
        <ChatWindow />
      </div>
    </main>
  )
}
