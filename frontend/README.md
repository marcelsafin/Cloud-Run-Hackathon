# Frontend Service

Next.js 14 frontend with React, TypeScript, and Tailwind CSS v4.

## Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS v4 (CSS-first configuration)

## Development

```bash
cd frontend
npm install
npm run dev
```

Access: `http://localhost:3000`

## Build

```bash
npm run build
npm start
```

## Docker

```bash
docker build -t hackathon-frontend .
docker run -p 3000:3000 hackathon-frontend
```

## Deploy

```bash
gcloud run deploy hackathon-frontend \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```

## Environment

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080
```
