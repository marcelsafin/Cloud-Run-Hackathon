# Dev Container Setup

## Quick Start

**GitHub Codespaces:**

1. Click **Code** → **Codespaces** → **Create codespace**
2. Wait 2-3 minutes for setup
3. Run `npm run dev`

**Local Dev Container:**

1. Install Docker Desktop
2. Install VS Code Dev Containers extension
3. Press F1 → "Reopen in Container"
4. Run `npm run dev`

## Included

- Node.js 20, TypeScript, Docker
- gcloud CLI, GitHub CLI
- ESLint, Prettier, Tailwind CSS
- GitHub Copilot, Cloud Code

## Ports

- `3000` - Frontend
- `8080` - Backend

Auto-forwarded when services start.

## Deploy

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud run deploy --source .
```

## Tips

- Free tier: 60 hours/month
- Auto-stops after 30 min idle
- Stop manually to save costs
