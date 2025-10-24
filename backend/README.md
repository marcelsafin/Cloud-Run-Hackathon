# Backend Service

Express.js API Gateway with TypeScript.

## Stack

- Node.js + Express
- TypeScript
- CORS enabled
- Health checks

## Development

```bash
cd backend
npm install
npm run dev
```

Access: `http://localhost:8080`

## Endpoints

- `GET /` - API info
- `GET /health` - Health check
- `GET /healthz` - Health check (Cloud Run)
- `GET /api/status` - Service status

## Build

```bash
npm run build
npm start
```

## Docker

```bash
docker build -t hackathon-backend .
docker run -p 8080:8080 hackathon-backend
```

## Deploy

```bash
gcloud run deploy hackathon-backend \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```

## Environment

```bash
PORT=8080
GEMINI_API_KEY=your-key
GOOGLE_CLOUD_PROJECT=your-project
```
