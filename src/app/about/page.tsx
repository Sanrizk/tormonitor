import { Metadata } from 'next'

import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about this Next.js starter kit',
}

export default function AboutPage() {
  return (
    <main className="py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            About
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            This starter kit provides a solid foundation for building modern web
            applications with Next.js. It includes pre-configured tools and
            best practices to help you get started quickly.
          </p>

          <div className="mt-12 space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900">
                Getting Started
              </h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-gray-600">
                <li>Clone this repository</li>
                <li>
                  Copy <code>.env.example</code> to <code>.env.local</code> and
                  configure
                </li>
                <li>
                  Run <code>npm install</code> to install dependencies
                </li>
                <li>
                  Run <code>npm run dev</code> to start the development server
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900">
                Project Structure
              </h2>
              <pre className="mt-4 overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-gray-100">
                <code>{`src/
├── app/          # Next.js App Router
├── components/   # React components
│   ├── layout/   # Layout components
│   └── ui/       # UI components
├── hooks/        # Custom React hooks
├── lib/          # Utility libraries
├── styles/       # Global styles
├── types/        # TypeScript types
└── utils/        # Utility functions`}</code>
              </pre>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900">
                Available Scripts
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-600">
                <li>
                  <code>npm run dev</code> - Start development server
                </li>
                <li>
                  <code>npm run build</code> - Build for production
                </li>
                <li>
                  <code>npm run lint</code> - Run ESLint
                </li>
                <li>
                  <code>npm run format</code> - Format code with Prettier
                </li>
                <li>
                  <code>npm run type-check</code> - Run TypeScript checker
                </li>
              </ul>
            </section>
          </div>

          <div className="mt-12">
            <Button href="/">← Back to Home</Button>
          </div>
        </div>
      </Container>
    </main>
  )
}
