# AI Agents Architecture

Multi-agent system using Google's Agent Development Kit (ADK) and Gemini/Gemma models.

## Agent Roles

### Orchestrator Agent

Coordinates workflow, delegates tasks, aggregates results.

- Tech: ADK + Gemini Pro

### Code Analysis Agent

Reviews code quality, best practices, performance.

- Tech: Gemini Code API

### Innovation Agent

Evaluates uniqueness and creativity.

- Tech: Gemini Pro + Vector search

### Documentation Agent

Reviews docs, diagrams, demo videos.

- Tech: Gemini Vision (GPU-enabled)

### Compliance Agent

Validates Cloud Run best practices.

- Tech: Custom rules + Gemini

## Workflow

```
Orchestrator
    ├─► Code Agent
    ├─► Innovation Agent
    ├─► Documentation Agent (GPU)
    └─► Compliance Agent
         └─► Report Generation
```

## Deployment

Each agent = separate Cloud Run service:

- `orchestrator-agent` - Coordinator
- `code-agent` - Code analysis
- `innovation-agent` - Creativity check
- `docs-agent` - Visual analysis (GPU)
- `compliance-agent` - Validation

Communication via Pub/Sub.

## GPU Usage

Documentation Agent uses NVIDIA L4 (europe-west1) for:

- Architecture diagrams
- Demo videos
- Visual content

## Monitoring

- Cloud Logging per agent
- Distributed tracing
- Metrics: response times, success rates, token usage
