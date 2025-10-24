# GitHub Codespaces

[![Open in Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/marcelsafin/Cloud-Run-Hackathon?quickstart=1)

## Setup

1. Click badge above or **Code** → **Codespaces** → **Create**
2. Wait 2-3 min for build
3. Run `npm run dev`
4. Access:
   - Frontend: `localhost:3000`
   - Backend: `localhost:8080`

## Deploy

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID

# Frontend
gcloud run deploy hackathon-frontend --source ./frontend --region us-central1

# Backend
gcloud run deploy hackathon-backend --source ./backend --region us-central1
```

## Secrets

GitHub → Settings → Codespaces → Secrets

Add:

- `GEMINI_API_KEY`
- `GOOGLE_CLOUD_PROJECT`

Access: `process.env.GEMINI_API_KEY`

## Tips

- **Free**: 60 hours/month
- **Auto-stop**: After 30 min idle
- **Pre-builds**: Settings → Codespaces → Enable prebuild

## Fix Issues

```bash
# Ports not showing
npm run dev

# Missing deps
npm install

# Auth issues
gcloud auth login --no-launch-browser
```
