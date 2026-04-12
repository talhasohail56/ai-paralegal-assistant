# AI Paralegal Assistant

A production-ready AI-powered legal assistant platform that automates legal document analysis, clause extraction, risk detection, compliance checking, semantic legal search using RAG (Retrieval-Augmented Generation), AI chatbot, and automated document drafting.

## Features

### Core Capabilities
- **Document Upload & Processing**: Upload PDF/DOCX files (up to 20MB), automatic text extraction, chunking, and embedding generation
- **AI Document Analysis**: Automated clause extraction, risk detection, and document summarization powered by Google Gemini
- **Compliance Engine**: Hybrid rule-based + AI compliance checking against legal requirements with confidence scoring
- **Semantic Legal Search (RAG)**: Natural language search across uploaded documents using vector embeddings and retrieval-augmented generation
- **AI Legal Chatbot**: Context-aware chatbot with chat history persistence and RAG-powered responses
- **Document Drafting**: AI-generated NDAs, rental agreements, employment contracts, service agreements, and general contracts
- **Risk Visualization**: Dashboard with risk heatmaps, compliance scores, and document analytics

### Security & Access Control
- **Role-Based Access Control (RBAC)**: Three roles - User, Lawyer, Admin with different permissions
- **JWT Authentication**: Secure token-based auth with HTTP-only cookies
- **Google OAuth**: Social login integration
- **OTP Email Verification**: Email-based account verification
- **Input Sanitization**: XSS, SQL injection, and command injection prevention
- **Rate Limiting**: API rate limiting to prevent abuse
- **File Validation**: Magic byte validation for uploaded files

### Architecture
- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Next.js API Routes (modular, microservices-ready)
- **Database**: PostgreSQL (Prisma ORM) for structured data
- **Vector Storage**: PostgreSQL with embedding JSON storage + cosine similarity search
- **AI**: Google Gemini 2.0 Flash (LLM) + text-embedding-004 (embeddings)
- **State Management**: Zustand
- **Charts**: Recharts

## Project Structure

```
├── app/                          # Next.js App Router
│   ├── api/                      # REST API endpoints
│   │   ├── auth/                 # Authentication (login, register, OTP, Google OAuth)
│   │   ├── documents/            # Document CRUD, upload, analysis, compliance
│   │   ├── chat/                 # Chat sessions and messages
│   │   ├── search/               # Semantic search (RAG)
│   │   ├── drafts/               # Document drafting
│   │   ├── dashboard/            # Dashboard metrics
│   │   └── admin/                # Admin: users, stats, audit logs, compliance rules
│   ├── dashboard/                # Dashboard page
│   ├── documents/                # Document management page
│   ├── chat/                     # AI Chat page
│   ├── search/                   # Semantic search page
│   ├── drafts/                   # Document drafting page
│   ├── admin/                    # Admin panel page
│   └── ...                       # Other pages (login, register, landing)
├── components/                   # React components
│   ├── ui/                       # shadcn/ui base components
│   ├── Chat.tsx                  # AI Chat interface (RAG-powered)
│   ├── Dashboard.tsx             # Real-time analytics dashboard
│   ├── DocumentUpload.tsx        # Document upload & analysis viewer
│   ├── DocumentDrafter.tsx       # AI document generation
│   ├── SemanticSearch.tsx        # RAG-powered legal search
│   ├─�� AdminPanel.tsx            # Admin management panel
│   └── ...                       # Navigation, layout components
├── lib/                          # Backend libraries
│   ├── auth.ts                   # JWT authentication helpers
│   ├── db.ts                     # Prisma client singleton
│   ├── gemini.ts                 # Google Gemini AI integration
│   ├── email.ts                  # Email service (OTP, welcome)
│   ├── security.ts               # Rate limiting, sanitization
│   └── services/                 # Business logic services
│       ├── ai-analyzer.ts        # Document analysis, clause extraction, risk detection
│       ├── compliance-engine.ts  # Rule-based + AI compliance checking
│       ├── document-drafter.ts   # Legal document generation
│       ├── document-processor.ts # PDF/DOCX text extraction, chunking
│       ├── embedding-service.ts  # Embedding generation, cosine similarity, semantic search
│       └── audit-logger.ts       # Audit trail logging
├── prisma/                       # Database schema & migrations
├── __tests__/                    # Unit & integration tests
├── Dockerfile                    # Production Docker image
├── docker-compose.yml            # Docker Compose with PostgreSQL
└── types/                        # TypeScript type definitions
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL 15+ (or Docker)
- Google Gemini API key

### 1. Clone and Install

```bash
git clone <repository-url>
cd ai-paralegal-assistant
npm install
```

### 2. Environment Configuration

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/paralegal"
JWT_SECRET="your-secure-random-secret"
GEMINI_API_KEY="your-gemini-api-key"
GOOGLE_CLIENT_ID="your-google-oauth-client-id"
GOOGLE_CLIENT_SECRET="your-google-oauth-secret"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
```

### 3. Database Setup

```bash
# Push schema to database
npx prisma db push

# Generate Prisma client
npx prisma generate

# (Optional) Open Prisma Studio to inspect data
npx prisma studio
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Docker Deployment

```bash
# Build and run with Docker Compose (includes PostgreSQL)
docker-compose up -d

# Or build image only
docker build -t ai-paralegal .
```

### 6. Run Tests

```bash
npm test                  # Run all tests
npm run test:watch        # Watch mode
npm run test:coverage     # With coverage report
```

## API Documentation

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login with email/password | No |
| POST | `/api/auth/send-otp` | Send OTP to email | No |
| POST | `/api/auth/verify-otp` | Verify OTP code | No |
| GET | `/api/auth/verify` | Verify JWT token | Yes |
| POST | `/api/auth/logout` | Clear auth cookie | Yes |
| POST | `/api/auth/google` | Google OAuth login | No |

### Documents

| Method | Endpoint | Description | Roles |
|--------|----------|-------------|-------|
| POST | `/api/documents/upload` | Upload PDF/DOCX (multipart/form-data) | All |
| GET | `/api/documents` | List documents (paginated, filterable) | All |
| GET | `/api/documents/:id` | Get document with clauses, risks, compliance | Owner/Lawyer/Admin |
| DELETE | `/api/documents/:id` | Delete document and file | Owner/Admin |
| POST | `/api/documents/:id/analyze` | Re-analyze document with AI | Owner/Lawyer/Admin |
| POST | `/api/documents/:id/compliance` | Run compliance check | Lawyer/Admin |
| GET | `/api/documents/:id/compliance` | Get compliance results | All |

### Chat (RAG-Powered)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat` | Send message (body: `{message, sessionId?, useRAG?}`) |
| GET | `/api/chat/sessions` | List all chat sessions |
| GET | `/api/chat/sessions/:id` | Get session with full message history |
| DELETE | `/api/chat/sessions/:id` | Delete chat session |

### Semantic Search

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/search` | Semantic search (body: `{query, topK?}`) |

### Document Drafting

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/drafts` | Generate draft (body: `{type, parties, ...}`) |
| GET | `/api/drafts` | List all drafts |
| GET | `/api/drafts/:id` | Get draft content |
| PUT | `/api/drafts/:id` | Update draft |
| DELETE | `/api/drafts/:id` | Delete draft |

### Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Get metrics, recent docs, risk distribution |

### Admin (Admin role only)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | List all users (paginated, searchable) |
| PATCH | `/api/admin/users` | Update user role (body: `{userId, role}`) |
| GET | `/api/admin/stats` | System-wide statistics |
| GET | `/api/admin/audit-logs` | Audit trail logs (paginated) |
| GET | `/api/admin/compliance-rules` | List compliance rules |
| POST | `/api/admin/compliance-rules` | Create custom compliance rule |

## Database Schema

### Core Models
- **User**: id, email, password, name, role (USER/LAWYER/ADMIN), isVerified
- **Document**: id, userId, originalName, storagePath, mimeType, fileSize, documentType, status, extractedText, summary, riskScore, analysisResult, processingTime
- **Clause**: id, documentId, clauseType, text, startPos, endPos, confidence
- **Risk**: id, documentId, severity (LOW/MEDIUM/HIGH/CRITICAL), category, description, suggestion, confidence
- **DocumentEmbedding**: id, documentId, chunkIndex, chunkText, embedding (JSON vector)
- **ComplianceRule**: id, name, description, category, jurisdiction, rulePattern (regex), severity
- **ComplianceCheck**: id, documentId, userId, ruleId, status (COMPLIANT/NON_COMPLIANT/PARTIAL), matchedLaw, confidenceScore
- **ChatSession**: id, userId, title, context, messages[]
- **ChatMessage**: id, sessionId, role, content
- **DraftedDocument**: id, userId, templateType, title, content, parameters, version
- **AuditLog**: id, userId, action, resource, resourceId, details, ipAddress

## Role Permissions

| Feature | User | Lawyer | Admin |
|---------|------|--------|-------|
| Upload Documents | Yes | Yes | Yes |
| View Own Documents | Yes | Yes | Yes |
| View All Documents | No | Yes | Yes |
| AI Chat | Yes | Yes | Yes |
| Semantic Search (RAG) | Yes | Yes | Yes |
| Document Drafting | Yes | Yes | Yes |
| Run Compliance Check | No | Yes | Yes |
| Manage Users / Roles | No | No | Yes |
| View Audit Logs | No | No | Yes |
| Create Compliance Rules | No | No | Yes |
| System Statistics | No | No | Yes |

## Performance Benchmarks
- Semantic search response: 1-3 seconds
- Document analysis: 5-15 seconds (depending on document size)
- Chat response: 2-5 seconds
- Document upload: < 2 seconds
- Maximum file size: 20MB

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Recharts |
| State | Zustand |
| Backend | Next.js API Routes, Prisma ORM |
| Auth | JWT, bcrypt, Google OAuth, OTP |
| AI/ML | Google Gemini 2.0 Flash, text-embedding-004 |
| Database | PostgreSQL |
| Vector Search | Cosine similarity on stored embeddings |
| Testing | Jest, Testing Library |
| Deployment | Docker, Docker Compose |

## Design Principles

- **Modular Architecture**: Separated services for auth, documents, AI, compliance, chat
- **Clean Code**: TypeScript with strict typing, reusable components
- **Security First**: JWT, RBAC, input sanitization, rate limiting
- **Responsive**: Mobile-first design across all pages
- **Accessible**: ARIA-compliant with keyboard navigation
- **Scalable**: Microservices-ready, containerized deployment
