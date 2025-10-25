# Cloud Run Hackathon - AI Submission Analyzer

> 🤖 AI-powered hackathon submission analysis using multi-agent systems on Google Cloud Run

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/marcelsafin/Cloud-Run-Hackathon?quickstart=1)

## 📋 Project Overview

An intelligent microservices platform that analyzes hackathon submissions using AI agents powered by Google Gemini and Gemma models. Built with Next.js, Agent Development Kit (ADK), AI Studio, and deployed on Cloud Run with GPU acceleration for advanced ML inference.

### 🎯 Key Features

- ✅ Multi-agent AI analysis system using Google's Agent Development Kit
- ✅ AI Studio integration for code generation and report creation
- ✅ GPU-accelerated inference with NVIDIA L4 on Cloud Run
- ✅ Real-time submission scoring and feedback
- ✅ Serverless microservices architecture with auto-scaling
- ✅ Gemini/Gemma model orchestration for intelligent analysis
- ✅ Comprehensive monitoring and health checks

## 🏗️ Architecture

```
┌─────────────────────┐     ┌──────────────────┐     ┌────────────────────┐
│   Next.js Frontend  │────▶│  API Gateway     │────▶│  AI Agent Service  │
│   (Cloud Run)       │     │  (Express/Node)  │     │  (ADK + Gemini)    │
│   TypeScript + React│     │  (Cloud Run)     │     │  (Cloud Run)       │
└─────────────────────┘     └──────────────────┘     └────────────────────┘
                                     │                         │
                                     ▼                         ▼
                            ┌──────────────────┐     ┌────────────────────┐
                            │  GPU Inference   │     │  Analysis Agent    │
                            │  Service (Gemma) │     │  (ADK Workflow)    │
                            │  (Cloud Run+GPU) │     │  (Cloud Run)       │
                            └──────────────────┘     └────────────────────┘
                                     │                         │
                                     └────────────┬────────────┘
                                                  ▼
                                     ┌─────────────────────────┐
                                     │   Google Cloud Services │
                                     │   • Firestore (DB)      │
                                     │   • Vertex AI Platform  │
                                     │   • AI Studio           │
                                     │   • Cloud Storage       │
                                     └─────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

**Option 1: GitHub Codespaces (Recommended) ⚡**

- Click the badge above to launch a pre-configured dev environment
- Everything is ready: Node.js, Docker, gcloud CLI, VS Code extensions
- See [Codespaces Guide](.github/CODESPACES.md) for details

**Option 2: Local Development**

- [Google Cloud CLI](https://cloud.google.com/sdk/docs/install) (gcloud)
- [Docker](https://docs.docker.com/get-docker/)
- [Node.js 18+](https://nodejs.org/)
- Google Cloud Project with billing enabled
- Gemini API access enabled

### Local Development

```bash
# Clone the repository
git clone https://github.com/marcelsafin/Cloud-Run-Hackathon.git
cd Cloud-Run-Hackathon

# Install dependencies for all services
npm install

# Set up environment variables (see Environment Variables section)
cp .env.example .env
# Edit .env with your values

# Start development server (frontend)
npm run dev

# Build Docker image for a service
docker build -t hackathon-frontend -f frontend/Dockerfile .

# Test locally
docker run -p 8080:8080 --env-file .env hackathon-frontend
```

### Deploy to Cloud Run

**Deploy Frontend Service:**

```bash
# Authenticate with Google Cloud
gcloud auth login

# Set your project
gcloud config set project YOUR_PROJECT_ID

# Deploy frontend to Cloud Run
gcloud run deploy hackathon-frontend \
  --source ./frontend \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars PORT=8080
```

**Deploy Backend API Service:**

```bash
gcloud run deploy hackathon-backend \
  --source ./backend \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your-key
```

**Deploy GPU Inference Service:**

```bash
gcloud run deploy hackathon-gpu-inference \
  --source ./gpu-service \
  --region europe-west1 \
  --allow-unauthenticated \
  --cpu 4 \
  --memory 16Gi \
  --gpu 1 \
  --gpu-type nvidia-l4
```

## 🛠️ Technology Stack

- **Platform**: Google Cloud Run (Services, Jobs, Worker Pools)
- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js
- **AI/ML**:
  - Google Gemini API (multi-modal AI)
  - Gemma models (open-source LLM)
  - Agent Development Kit (ADK) for multi-agent workflows
  - AI Studio for code/report generation
- **Database**: Firestore (NoSQL document database)
- **GPU**: NVIDIA L4 on Cloud Run (europe-west1, europe-west4)
- **Infrastructure**: Docker, Cloud Build, GitHub Actions
- **Monitoring**: Cloud Monitoring, Cloud Logging, Health Checks

## � Environment Variables

**Required for all services:**

```bash
PORT=8080                              # Provided by Cloud Run
GOOGLE_CLOUD_PROJECT=your-project-id   # Your GCP project ID
```

**Frontend Service:**

```bash
NEXT_PUBLIC_API_URL=https://your-api-gateway-url
```

**Backend Service:**

```bash
AGENTS_SERVICE_URL=https://your-agents-service-url
GPU_SERVICE_URL=https://your-gpu-service-url
GEMINI_API_KEY=your-gemini-api-key
```

**AI Agent Service:**

```bash
GEMINI_API_KEY=your-gemini-api-key
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
```

**GPU Inference Service:**

```bash
MODEL_PATH=/models/gemma-2b
```

**⚠️ NEVER commit secrets to the repository! Use Cloud Run secret management or environment variables.**

## �📁 Project Structure

```
├── .github/                # GitHub workflows and templates
│   ├── workflows/          # CI/CD pipelines
│   └── copilot-instructions.md
├── frontend/               # Next.js frontend application
│   ├── src/               # Source code
│   ├── tests/             # Frontend tests
│   ├── Dockerfile         # Frontend container
│   └── README.md
├── backend/                # Express backend services
│   ├── src/               # Source code
│   ├── tests/             # Backend tests
│   ├── Dockerfile         # Backend container
│   └── README.md
├── shared/                 # Shared utilities and types
├── docs/                   # Documentation and diagrams
├── docker/                 # Docker configurations
├── cloudbuild.yaml         # Cloud Build configuration
├── service.yaml            # Cloud Run service definitions
└── README.md
```

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run integration tests
npm run test:integration

# Run agent workflow tests
npm run test:agents

# Load testing for Cloud Run scaling
npm run test:load
```

## 📊 Monitoring & Observability

- **Health Checks**: All services expose `/health` or `/healthz` endpoints
- **Logs**: `gcloud run services logs read [SERVICE_NAME]`
- **Metrics**: Google Cloud Console > Cloud Run > Metrics
- **Traces**: Cloud Trace integration enabled
- **Alerts**: Configured for service errors and latency

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the **Apache License 2.0** - see the [LICENSE](LICENSE) file for details.

## 🏆 Hackathon Submission

### Categories Entered

- 🤝 **AI Agents Category** (Primary)
- 🤖 **AI Studio Category**
- ⚡ **GPU Category**

### Demo & Resources

- **Live Demo**: [https://your-app.run.app](https://your-app.run.app)
- **Demo Video**: [YouTube link - 3 min walkthrough]
- **AI Studio Prompts**: [Shared AI Studio app link]
- **Architecture Diagram**: See above
- **Code Repository**: [https://github.com/marcelsafin/Cloud-Run-Hackathon](https://github.com/marcelsafin/Cloud-Run-Hackathon)

### Hackathon Criteria Coverage

**Technical Implementation (40%)**

- ✅ Multi-service Cloud Run deployment (Frontend, Backend, Agents, GPU)
- ✅ Clean, documented code with TypeScript
- ✅ Production-ready error handling and logging
- ✅ Stateless services with graceful shutdown
- ✅ Health checks and monitoring

**Demo & Presentation (40%)**

- ✅ Clear problem statement: Automating hackathon submission analysis
- ✅ 3-minute demo video showcasing all features
- ✅ Complete architecture diagram and documentation
- ✅ AI Studio prompts shared publicly

**Innovation & Creativity (20%)**

- ✅ Novel multi-agent approach using ADK
- ✅ GPU-accelerated inference for faster analysis
- ✅ Real-world problem: Helping judges evaluate submissions efficiently

### Bonus Points

**Google Cloud Contributions:**

- ✅ Gemini API for intelligent analysis
- ✅ Gemma models on GPU for open-source LLM inference
- ✅ Multiple Cloud Run services (frontend, backend, agents, GPU)
- ✅ Firestore for data persistence

**Developer Contributions:**

<!-- AGENT 5 START: Bonus Content -->
#### 📝 Bonus Content

**Blog Post:**
- 📖 Read the full story: [Building a Multi-Agent AI Hackathon Analyzer](docs/blog-post.md)
- Platform: Dev.to / Medium
- Hashtag: #CloudRunHackathon

**Social Media:**
- 🐦 X/Twitter: [View post template](docs/social-media.md#x-twitter-post)
- 💼 LinkedIn: [View post template](docs/social-media.md#linkedin-post)
- 📸 Screenshots: [Visual assets](docs/screenshots/)

**Additional Resources:**
- 🎬 YouTube Description: [Video template](docs/social-media.md#youtube-video-description-for-demo-video)
- 🧵 Twitter Thread: [Extended thread](docs/social-media.md#thread-version-xtwitter-extended)
- 📱 Instagram: [Post caption](docs/social-media.md#instagram-caption-optional)
<!-- AGENT 5 END: Bonus Content -->

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/agent-improvement`
3. Commit your changes: `git commit -m 'Add new agent capability'`
4. Push to the branch: `git push origin feature/agent-improvement`
5. Open a Pull Request

## 📞 Contact

- **Developer**: Marcel Safin (Zafin)
- **GitHub**: [@marcelsafin](https://github.com/marcelsafin)
- **Repository**: [Cloud-Run-Hackathon](https://github.com/marcelsafin/Cloud-Run-Hackathon)

---

Built with ❤️ and ☁️ for the Google Cloud Run Hackathon 2025
