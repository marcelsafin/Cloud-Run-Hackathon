# Copilot Instructions - Cloud Run Hackathon Project

## Project Overview

AI-powered hackathon submission analyzer using multi-agent workflows on Google Cloud Run. Built for Google Cloud Run Hackathon 2025.

**Core Features:**

- Multi-agent submission analysis (Gemini/Gemma + ADK)
- GPU-accelerated inference (NVIDIA L4)
- Serverless microservices architecture
- Real-time scoring and feedback

---

## Tech Stack

### Frontend

- Next.js 14 (App Router)
- React 18 + TypeScript 5.3+
- Tailwind CSS 3.4
- Deployment: Cloud Run (Container)

### Backend

- Node.js 20 + Express
- TypeScript
- Firestore (serverless database)
- Deployment: Cloud Run (Container)

### AI/ML Services

- **Agents Service:** Gemini API + Agent Development Kit (ADK)
- **GPU Service:** Gemma model on NVIDIA L4 GPU
- AI Studio integration for code/report generation

### DevOps

- Docker (multi-stage builds)
- GitHub Actions (CI/CD)
- Cloud Build
- gcloud CLI

---

## Project Structure (Monorepo)

```
Cloud-Run-Hackathon/
├── frontend/              # Next.js UI
│   ├── src/
│   │   ├── app/          # App Router pages
│   │   ├── components/   # React components
│   │   └── types/        # TypeScript types
│   ├── Dockerfile
│   └── package.json
├── backend/               # Express API Gateway
│   ├── src/
│   │   └── index.ts      # Main server
│   ├── Dockerfile
│   └── package.json
├── agents/                # AI Agents service
│   ├── src/
│   │   ├── agents/       # Individual agent implementations
│   │   ├── types/        # TypeScript types
│   │   └── index.ts      # Multi-agent coordinator
│   ├── Dockerfile
│   └── package.json
├── gpu-service/           # GPU inference
│   ├── src/
│   │   ├── gemma/        # Gemma model inference
│   │   └── index.ts      # GPU service server
│   ├── Dockerfile
│   └── package.json
├── shared/                # Shared code
│   ├── types/            # TypeScript types
│   └── utils/            # Common utilities
├── .github/
│   ├── workflows/        # GitHub Actions
│   └── copilot-instructions.md
├── docs/                  # Documentation
├── scripts/               # Build and deployment scripts
├── cloudbuild.yaml
├── SECURITY.md
└── README.md
```

---

## Cloud Run Best Practices

### Container Requirements

- ✅ Multi-stage Dockerfile for smaller images
- ✅ Health check endpoint: `GET /health` or `GET /healthz`
- ✅ Graceful SIGTERM shutdown (30s timeout)
- ✅ Listen on `PORT` environment variable (default: 8080)
- ✅ Startup time < 4 minutes
- ✅ Stateless design (no local file storage)

### Scaling & Performance

- Horizontal auto-scaling (min: 0, max: 100)
- Cold start optimization: < 2s
- Concurrency: 80-100 requests per container
- CPU: Always allocated (not CPU throttling)
- Memory: 512MB-4GB depending on service

### Security

- ✅ Never hardcode secrets (use Secret Manager)
- ✅ IAM-based service-to-service auth
- ✅ HTTPS only (Cloud Run enforces)
- ✅ VPC connector for private services (optional)
- ✅ Security scanning (Container Analysis API)

---

## Environment Variables

**All services require:**

```bash
# Cloud Configuration
PORT=8080                              # Provided by Cloud Run
GOOGLE_CLOUD_PROJECT=your-project-id
GOOGLE_APPLICATION_CREDENTIALS=/secrets/service-account.json

# AI APIs
GEMINI_API_KEY=<from Secret Manager>
AI_STUDIO_API_KEY=<from Secret Manager>

# Service URLs (Cloud Run internal)
BACKEND_URL=https://backend-xxx.run.app
AGENTS_SERVICE_URL=https://agents-xxx.run.app
GPU_SERVICE_URL=https://gpu-xxx.run.app

# Optional
NODE_ENV=production
LOG_LEVEL=info
```

**Local development (`.env.local`):**

```bash
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:8080
AGENTS_SERVICE_URL=http://localhost:8081
GPU_SERVICE_URL=http://localhost:8082

# AI APIs (local testing)
GEMINI_API_KEY=your-dev-key
```

---

## AI/Agent Architecture

### Multi-Agent Pattern

1. **Code Analysis Agent** - Reviews code quality, Cloud Run best practices
2. **Innovation Agent** - Assesses creativity and uniqueness
3. **Documentation Agent** - Reviews README, diagrams, demo video
4. **Compliance Agent** - Validates hackathon requirements

### Agent Development Kit (ADK)

- Use ADK for multi-agent workflows
- Implement agent communication via coordinator pattern
- Parallel execution with Promise.all()

### GPU Service

- Deploy Gemma model on NVIDIA L4
- Region: `europe-west1` or `europe-west4`
- Resource: `--gpu 1 --gpu-type nvidia-l4`

---

## Development Workflow

### Local Development

```bash
# Install dependencies
npm install

# Start all services
npm run dev:all

# Access services
# Frontend: http://localhost:3000
# Backend:  http://localhost:8080
# Agents:   http://localhost:8081
# GPU:      http://localhost:8082
```

### Code Quality

```bash
# Type checking
npm run type-check

# Linting (strict mode)
npm run lint

# Format code
npm run format

# Run all quality checks
npm run quality

# Pre-commit hook (automatic)
git commit -m "..." # Runs lint-staged automatically
```

---

## Testing Strategy

### Unit Tests (Jest/Vitest)

- All business logic functions
- Agent implementations
- API route handlers
- Utility functions
- **Coverage target: 80%+**

### Integration Tests (Supertest)

- API endpoint contracts
- Service-to-service communication
- Mock AI responses (no real API calls in CI)

### E2E Tests (Playwright)

- Complete user flows
- Submission → Analysis → Results
- Error handling UI
- **Run against staging environment**

### Load Tests

```bash
# Cloud Run load test
hey -n 10000 -c 100 https://your-service.run.app/api/analyze
```

---

## Deployment

### Build Docker Images

```bash
# All services
npm run docker:build:all

# Or individually
npm run docker:build:frontend
npm run docker:build:backend
npm run docker:build:agents
npm run docker:build:gpu
```

### Deploy to Cloud Run

```bash
# All services
npm run gcloud:deploy:all

# Or individually
gcloud run deploy hackathon-frontend --source ./frontend --region europe-west1
gcloud run deploy hackathon-backend --source ./backend --region europe-west1
gcloud run deploy hackathon-agents --source ./agents --region europe-west1
gcloud run deploy hackathon-gpu --source ./gpu-service \
  --gpu 1 --gpu-type nvidia-l4 --region europe-west1
```

---

## Hackathon Criteria Coverage

### Required Categories (Pick 1+)

- ✅ **AI Studio** - Code generation integrated
- ✅ **AI Agents** - Multi-agent ADK workflow
- ✅ **GPU** - Gemma on NVIDIA L4

### Technical Implementation (40%)

- ✅ Clean, efficient code (TypeScript strict mode)
- ✅ Production-ready (health checks, error handling, graceful shutdown)
- ✅ Cloud Run optimization (stateless, auto-scaling, PORT env var)
- ✅ 100% type coverage, zero lint warnings

### Demo & Presentation (40%)

- ✅ 3-minute demo video
- ✅ Architecture diagram
- ✅ Clear README with deployment steps
- ✅ Open-source (Apache 2.0 license)

### Innovation & Creativity (20%)

- ✅ Novel multi-agent approach
- ✅ GPU acceleration for AI analysis
- ✅ Real-time feedback generation

### Bonus Points (+0.4 each)

- ✅ Multiple Google AI models (Gemini + Gemma)
- ✅ Multiple Cloud Run services (4 microservices)
- ✅ Blog post published (dev.to/Medium)
- ✅ Social media post (#CloudRunHackathon)

---

## Development Guidelines

### TypeScript

- Strict mode enabled
- No `any` types (use `unknown` with type guards)
- Composite projects for monorepo
- 100% type coverage required

### Code Style

- ESLint: `--max-warnings 0` (zero tolerance)
- Prettier: Auto-format on save
- Husky: Pre-commit hooks for quality checks
- lint-staged: Only lint changed files

### Git Workflow

- Conventional commits
- Feature branches
- PR reviews required
- CI/CD on merge to main

---

## License

Apache 2.0 (required for hackathon)

---

## Byterover MCP (Knowledge Management)

Custom MCP tools for project context:

**Store knowledge after:**

- Learning new patterns or APIs
- Solving complex bugs
- Completing major features

**Retrieve knowledge before:**

- Starting new tasks
- Making architectural decisions
- Debugging similar issues

---

_Last updated: 2025-10-25_
