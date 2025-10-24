# GitHub Codespaces Setup

## 🚀 Quick Start

### Option 1: GitHub Codespaces (Recommended)
1. Go to your GitHub repository
2. Click the green **Code** button
3. Select **Codespaces** tab
4. Click **Create codespace on main**
5. Wait for the environment to build (~2-3 minutes)
6. Run `npm run dev` when ready

### Option 2: Local VS Code Dev Container
1. Install [Docker Desktop](https://www.docker.com/products/docker-desktop)
2. Install [VS Code Dev Containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
3. Open this project in VS Code
4. Press `F1` → "Dev Containers: Reopen in Container"
5. Wait for container to build
6. Run `npm run dev`

## 📦 What's Included

### Tools & CLI
- ✅ Node.js 20
- ✅ TypeScript
- ✅ Docker (Docker-in-Docker)
- ✅ Google Cloud CLI (`gcloud`)
- ✅ GitHub CLI (`gh`)

### VS Code Extensions
- ✅ ESLint
- ✅ Prettier
- ✅ Tailwind CSS IntelliSense
- ✅ GitHub Copilot
- ✅ Docker
- ✅ Google Cloud Code
- ✅ TypeScript

### Pre-configured Settings
- Auto-format on save
- ESLint auto-fix
- TypeScript strict mode
- Tailwind CSS autocomplete

## 🔧 Ports

| Port | Service | URL |
|------|---------|-----|
| 3000 | Frontend (Next.js) | http://localhost:3000 |
| 8080 | Backend API | http://localhost:8080 |

Ports are automatically forwarded and you'll get notifications when services start.

## 🌐 Google Cloud Setup (Optional)

To deploy to Cloud Run from Codespaces:

```bash
# Authenticate with Google Cloud
gcloud auth login

# Set your project
gcloud config set project YOUR_PROJECT_ID

# Deploy
npm run gcloud:deploy
```

## 💡 Tips

- **Persist gcloud auth**: Mount your local `.config/gcloud` directory (already configured)
- **GPU limits**: Codespaces doesn't support GPU, but you can deploy GPU services to Cloud Run
- **Free tier**: GitHub gives you 60 hours/month of Codespaces for free
- **Save costs**: Stop your Codespace when not in use

## 🐛 Troubleshooting

### Ports not forwarding?
- Check the **Ports** panel in VS Code (View → Ports)
- Manually forward: Right-click port → "Forward Port"

### Dependencies not installed?
```bash
npm install
```

### Clean start?
```bash
rm -rf node_modules
npm install
```

## 📚 Resources

- [Codespaces Docs](https://docs.github.com/en/codespaces)
- [Dev Containers Docs](https://code.visualstudio.com/docs/devcontainers/containers)
- [Cloud Run Quickstart](https://cloud.google.com/run/docs/quickstarts)
