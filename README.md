# AI Paralegal Assistant

A modern, responsive web application for AI-powered legal document analysis and research.

## Features

- **Dashboard**: Overview of analysis metrics and system status
- **Chat Interface**: Interactive AI assistant for legal queries
- **Sources Panel**: Retrieved legal authorities and precedents
- **Highlights**: AI-detected risks, clauses, and legal issues
- **Diff Comparison**: Redline document comparison with change tracking

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── Dashboard.tsx     # Dashboard component
│   ├── Chat.tsx          # Chat interface
│   ├── Sources.tsx       # Sources panel
│   ├── Highlights.tsx    # Risk highlights
│   ├── Diff.tsx          # Document comparison
│   ├── Sidebar.tsx       # Navigation sidebar
│   └── Header.tsx        # App header
├── lib/                  # Utility functions
├── store/                # Zustand state management
├── types/                # TypeScript type definitions
└── public/               # Static assets
```

## Key Features

### Dashboard
- Real-time metrics and analytics
- Interactive charts showing document analysis trends
- Risk distribution visualization
- Recent activity feed

### Chat Interface
- AI-powered legal assistant
- Quick action buttons for common tasks
- Message history and typing indicators
- Contextual suggestions

### Sources Panel
- Legal authority retrieval and display
- Relevance scoring and filtering
- Source type categorization
- Export and external link capabilities

### Highlights Panel
- AI-detected risk identification
- Severity-based categorization
- Expandable context and suggestions
- Filtering and search capabilities

### Diff Comparison
- Side-by-side and unified view modes
- Change type categorization (additions, deletions, modifications)
- Line-by-line comparison
- Export and copy functionality

## Design Principles

- **Responsive**: Mobile-first design that works on all devices
- **Accessible**: ARIA-compliant with keyboard navigation
- **Modern**: Clean, minimal interface with subtle animations
- **Professional**: Legal industry-appropriate styling and interactions

## Development

The application uses modern React patterns with:
- Server and client components
- Custom hooks for state management
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations

All components are fully typed and include proper error handling and loading states.
