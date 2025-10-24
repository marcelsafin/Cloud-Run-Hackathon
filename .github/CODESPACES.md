# 🚀 GitHub Codespaces Quick Start

## Launch Codespace

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/marcelsafin/Cloud-Run-Hackathon?quickstart=1)

Click the badge above or:
1. Go to [Cloud-Run-Hackathon](https://github.com/marcelsafin/Cloud-Run-Hackathon)
2. Click **Code** → **Codespaces** → **Create codespace on main**

## What Happens Next?

1. **Environment builds** (~2-3 min first time)
   - Node.js 20 installed
   - Docker configured
   - Google Cloud CLI ready
   - VS Code extensions loaded

2. **Dependencies install** (automatic via `postCreateCommand`)
   ```
   npm install
   ```

3. **Start development** (manual)
   ```bash
   npm run dev
   ```

4. **Access services**
   - Frontend: http://localhost:3000 (auto-forwarded)
   - Backend: http://localhost:8080 (auto-forwarded)

## Included Tools

```bash
# Check versions
node --version      # v20.x
npm --version       # v10.x
gcloud --version    # Latest
gh --version        # Latest
docker --version    # Latest
```

## Deploy to Cloud Run

```bash
# 1. Authenticate
gcloud auth login

# 2. Set project
gcloud config set project YOUR_PROJECT_ID

# 3. Deploy frontend
gcloud run deploy hackathon-frontend \
  --source ./frontend \
  --region us-central1

# 4. Deploy backend
gcloud run deploy hackathon-backend \
  --source ./backend \
  --region us-central1
```

## Tips for Codespaces

### 💰 Cost Management
- **Free tier**: 60 hours/month
- **Stop when idle**: Codespaces auto-stop after 30 min
- **Manual stop**: Codespaces dashboard → Stop

### 🔐 Secrets
Store sensitive data in Codespaces secrets:
1. GitHub → Settings → Codespaces → Secrets
2. Add: `GEMINI_API_KEY`, `GOOGLE_CLOUD_PROJECT`, etc.
3. Access in code: `process.env.GEMINI_API_KEY`

### 🎨 Customization
Edit `.devcontainer/devcontainer.json` to:
- Add VS Code extensions
- Change Node version
- Install additional tools
- Configure settings

### 📦 Pre-build
Enable pre-builds for instant startup:
1. Repo → Settings → Codespaces
2. Enable "Prebuild configuration"
3. Select branch: `main`

## Troubleshooting

**Ports not visible?**
```bash
# Check if services are running
npm run dev
```

**Dependencies missing?**
```bash
npm install
```

**gcloud not authenticated?**
```bash
gcloud auth login --no-launch-browser
# Follow the URL and paste the token
```

## Resources

- 📘 [Codespaces Docs](https://docs.github.com/en/codespaces)
- ☁️ [Cloud Run Docs](https://cloud.google.com/run/docs)
- 🤖 [Gemini API](https://ai.google.dev/docs)
- 🛠️ [ADK Docs](https://developers.google.com/agent-developer-kit)
