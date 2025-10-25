# Integration Tests

This directory contains integration tests for the Cloud Run Hackathon project's AI services.

## Test Structure

```
tests/
└── integration/
    ├── agents.test.ts       # Individual agent tests
    ├── backend.test.ts      # Backend API gateway tests
    ├── gpu-service.test.ts  # GPU inference service tests
    └── e2e.test.ts          # End-to-end submission flow tests
```

## Running Tests

### All Tests
```bash
npm test
```

### Specific Test File
```bash
npx jest tests/integration/agents.test.ts
```

### With Coverage
```bash
npx jest --coverage
```

## Test Coverage

### agents.test.ts
- ✅ Agent initialization
- ✅ API key validation
- ✅ Response format validation
- ✅ Timeout handling
- ✅ Parallel execution
- ✅ Error handling

### backend.test.ts
- ✅ Health check endpoints
- ✅ API status endpoint
- ✅ Request validation
- ✅ Retry logic
- ✅ Error handling

### gpu-service.test.ts
- ✅ Health check endpoints
- ✅ Inference requests
- ✅ Visual analysis requests
- ✅ Model fallback behavior
- ✅ Error handling

### e2e.test.ts
- ✅ Complete submission flow
- ✅ Multi-agent parallel execution
- ✅ Weighted score calculation
- ✅ Backend-to-agents communication
- ✅ Error recovery and fallbacks

## Environment Variables

For tests to make real API calls (optional):

```bash
export GEMINI_API_KEY=your-actual-api-key
export BACKEND_URL=http://localhost:8080
export AGENTS_URL=http://localhost:8081
export GPU_URL=http://localhost:8082
```

## Test Execution Modes

### Unit Test Mode
Tests run without services running. They verify:
- Initialization logic
- Error validation
- Type safety
- Fallback mechanisms

### Integration Test Mode
Tests run with services running locally:
```bash
# Terminal 1
npm run dev --workspace=backend

# Terminal 2
npm run dev --workspace=agents

# Terminal 3
npm run dev --workspace=gpu-service

# Terminal 4
npm test
```

### E2E Test Mode
Tests run against deployed Cloud Run services:
```bash
export BACKEND_URL=https://backend-xxx.run.app
export AGENTS_URL=https://agents-xxx.run.app
export GPU_URL=https://gpu-xxx.run.app
npm test
```

## Test Requirements

- Node.js 18+
- npm 9+
- jest, ts-jest, supertest (installed via npm install)

## Timeout Configuration

Tests have extended timeouts for API calls:
- Agent tests: 35 seconds (accounts for 30s timeout + API latency)
- E2E tests: 45 seconds (accounts for full flow)
- GPU inference: 35 seconds

## Success Criteria

All tests should:
- ✅ Pass without errors when services are running
- ✅ Gracefully handle services not running
- ✅ Verify timeout handling (30s per agent)
- ✅ Verify retry logic (3 retries with backoff)
- ✅ Verify parallel execution (4 agents in ~30s, not 120s)
- ✅ Verify API key validation
- ✅ Verify error handling and fallbacks

## CI/CD Integration

Tests are designed to run in CI/CD pipelines:
- Mock mode when GEMINI_API_KEY is not set
- Real API calls when key is available
- Graceful degradation when services aren't available
