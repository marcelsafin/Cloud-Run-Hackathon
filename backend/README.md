# Backend Services

This directory contains the backend services for the Cloud Run Hackathon project.

## Technologies
- Runtime: [Node.js, Python, Go, Java, etc.]
- Framework: [Express, FastAPI, Gin, Spring Boot, etc.]
- Database: Google Firestore / Cloud SQL
- Messaging: Google Pub/Sub

## Structure
```
backend/
├── api/                # Main API service
├── auth/               # Authentication service
├── data-processor/     # Data processing service
├── shared/            # Shared utilities
└── docker/            # Service-specific Dockerfiles
```

## Services Architecture
- **API Gateway**: Main entry point for frontend requests
- **Auth Service**: User authentication and authorization
- **Data Processor**: Background data processing tasks
- **Notification Service**: Real-time notifications

## Development
```bash
cd backend
npm install
npm run dev
```

## Docker
```bash
cd backend
docker build -t hackathon-backend .
docker run -p 8080:8080 hackathon-backend
```

## Cloud Run Deployment
```bash
# Deploy API service
gcloud run deploy api-service --source ./backend/api

# Deploy auth service
gcloud run deploy auth-service --source ./backend/auth
```
