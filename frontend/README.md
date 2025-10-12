# Frontend Service

This directory contains the frontend application for the Cloud Run Hackathon project.

## Technologies
- Framework: [To be determined - React, Vue, Angular, etc.]
- Build Tool: [Vite, Create React App, Next.js, etc.]
- Styling: [Tailwind CSS, Styled Components, etc.]

## Structure
```
frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── utils/
│   └── types/
├── public/
├── Dockerfile
├── package.json
└── README.md
```

## Development
```bash
cd frontend
npm install
npm run dev
```

## Docker
```bash
cd frontend
docker build -t hackathon-frontend .
docker run -p 3000:3000 hackathon-frontend
```

## Cloud Run Deployment
```bash
gcloud run deploy frontend-service --source ./frontend
```
