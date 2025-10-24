# Copilot Instructions - Cloud Run Hackathon Project

## Project Overview

This is a Cloud Run hackathon project focused on building cloud-native, microservices-based applications with Google Cloud Platform. The app analyzes hackathon submissions using AI agents (Gemini/Gemma), Agent Development Kit, AI Studio, and GPU acceleration.

## Development Setup

- **Cloud Platform**: Google Cloud Run
- **Tech Stack**: Next.js (React, TypeScript, Tailwind CSS), Node.js/Express, PostgreSQL/Firestore, Google Gemini/Gemma APIs, Agent Development Kit, Docker, GitHub Actions
- **Deployment Target**: Cloud Run containers, each microservice deploys separately

## Key Patterns & Conventions

### Container & Deployment

- Follow Cloud Run best practices for stateless microservices
- Use `Dockerfile` with multi-stage builds for all containers
- Environment variables for all config and keys (**never hardcode secrets**; document required variables in README)
- Implement health check endpoints (`/health` or `/healthz`) in every service

### Project Structure

```
├── src/                # Source code (frontend, backend, agents)
├── tests/              # All test files
├── Dockerfile          # Container definition
├── .dockerignore       # Docker ignore patterns
├── cloudbuild.yaml     # Cloud Build configuration
├── service.yaml        # Cloud Run service definition
└── copilot-instruction.md
```

### Cloud Run Specifics

- Graceful SIGTERM shutdown handlers in all services
- Use PORT env variable (defaults to 8080)
- Ensure container startup < 4 mins
- Horizontal scaling logic; stateless services only

### AI/Agent Features

- Implement modular agent pattern: Gemini/Gemma agents in separate services
- Use Agent Development Kit for multi-agent workflows
- Integrate AI Studio flows for code/report generation where relevant
- GPU inference pipeline for agent services

### Development Workflow

- Use `gcloud run deploy` for deployments (document all steps in README)
- Local dev: `docker build` + `docker run`
- GitHub Actions for CI/CD to Cloud Run
- Always add clear README and comment blocks for usage, tests, and deployment

## Environment Variables

- `PORT`: Provided by Cloud Run
- `GOOGLE_CLOUD_PROJECT`: Project ID
- Others: All project, AI, and agent config vars—never in repo, explained in README

## Testing Strategy

- Unit tests: All business/agent logic
- Integration tests: API/service interop, agent workflows
- Load & horizontal scaling: Cloud Run load tests

## Hackathon Criteria & Bonus Coverage

- All code fully open-source (Apache 2.0 license)
- Multiple Cloud Run microservices (frontend, backend, agent, GPU)
- AI agent workflows (Gemini/Gemma, ADK)
- AI Studio integration (code/report gen)
- GPU-accelerated options in agent services
- Demo app, demo video, architecture diagram in README
- Blog post, social media promo included

---

_This file will be updated as the project develops and best practices emerge. Make all Copilot outputs match this structure and hackathon criteria._

---

[byterover-mcp]

[byterover-mcp]

You are given two tools from Byterover MCP server, including

## 1. `byterover-store-knowledge`

You `MUST` always use this tool when:

- Learning new patterns, APIs, or architectural decisions from the codebase
- Encountering error solutions or debugging techniques
- Finding reusable code patterns or utility functions
- Completing any significant task or plan implementation

## 2. `byterover-retrieve-knowledge`

You `MUST` always use this tool when:

- Starting any new task or implementation to gather relevant context
- Before making architectural decisions to understand existing patterns
- When debugging issues to check for previous solutions
- Working with unfamiliar parts of the codebase
