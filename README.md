# Next.js Starter Kit

A modern, production-ready starter kit for building web applications with Next.js, TypeScript, and Tailwind CSS.

## Features

- ⚡ **Next.js 14** - App Router with React Server Components
- 🔷 **TypeScript** - Type-safe development
- 🎨 **Tailwind CSS** - Utility-first styling
- 📦 **ESLint & Prettier** - Code quality and formatting
- 🛠 **Path Aliases** - Clean imports with `@/` prefix
- 📝 **Environment Variables** - Pre-configured `.env.example`

## Getting Started

1. **Clone the repository:**

```bash
git clone <repository-url>
cd nextjs-starter-kit
```

2. **Install dependencies:**

```bash
npm install
```

3. **Configure environment variables:**

```bash
cp .env.example .env.local
```

4. **Start the development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
├── app/          # Next.js App Router
│   ├── page.tsx  # Home page
│   └── about/    # About page
├── components/   # React components
│   ├── layout/   # Layout components
│   └── ui/       # UI components
├── hooks/        # Custom React hooks
├── lib/          # Utility libraries
├── styles/       # Global styles
├── types/        # TypeScript types
└── utils/        # Utility functions
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run type-check` | Run TypeScript type checker |

## Key Components

### Button

Reusable button component with multiple variants and sizes:

```tsx
import { Button } from '@/components/ui/Button'

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// As link
<Button href="/about">Go to About</Button>
<Button href="https://example.com" external>External Link</Button>
```

### Card

Simple card component for content containers:

```tsx
import { Card } from '@/components/ui/Card'

<Card>
  <h3>Card Title</h3>
  <p>Card content...</p>
</Card>
```

### Container

Centered container with responsive padding:

```tsx
import { Container } from '@/components/layout/Container'

<Container>
  <p>Content goes here</p>
</Container>
```

## Utilities

### cn() - Class Name Merge

Utility for merging Tailwind classes:

```tsx
import { cn } from '@/lib/cn'

<div className={cn('base-classes', condition && 'conditional-class')}>
```

## Configuration

### Path Aliases

Pre-configured in `tsconfig.json`:

| Alias | Path |
|-------|------|
| `@/*` | `./src/*` |
| `@/components/*` | `./src/components/*` |
| `@/lib/*` | `./src/lib/*` |
| `@/hooks/*` | `./src/hooks/*` |
| `@/types/*` | `./src/types/*` |
| `@/styles/*` | `./src/styles/*` |
| `@/utils/*` | `./src/utils/*` |

### Tailwind Configuration

Extended colors with `primary` palette and custom animations:

```css
/* Custom animations */
.animate-fade-in
.animate-slide-up
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy!

### Other Platforms

Build the application:

```bash
npm run build
```

The output will be in the `.next` folder.

## License

MIT License - feel free to use this starter kit for any project!
