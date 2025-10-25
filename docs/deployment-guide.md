# Cloud Run Deployment Guide

Complete guide for deploying the Cloud Run Hackathon microservices to Google Cloud Platform.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Manual Deployment](#manual-deployment)
- [Environment Variables](#environment-variables)
- [Service Configuration](#service-configuration)
- [Post-Deployment](#post-deployment)
- [Troubleshooting](#troubleshooting)
- [CI/CD Setup](#cicd-setup)

---

## Prerequisites

### Required Tools

1. **Google Cloud SDK (gcloud)**
   ```bash
   # Install gcloud CLI
   curl https://sdk.cloud.google.com | bash
   exec -l $SHELL
   
   # Initialize gcloud
   gcloud init
   
   # Verify installation
   gcloud --version
   ```

2. **Docker** (optional, for local testing)
   ```bash
   docker --version
   ```

3. **Node.js 18+**
   ```bash
   node --version
   npm --version
   ```

### GCP Project Setup

1. **Create a Google Cloud Project**
   ```bash
   # Create new project
   gcloud projects create YOUR-PROJECT-ID --name="Cloud Run Hackathon"
   
   # Set as active project
   gcloud config set project YOUR-PROJECT-ID
   ```

2. **Enable Required APIs**
   ```bash
   # Enable Cloud Run API
   gcloud services enable run.googleapis.com
   
   # Enable Container Registry API
   gcloud services enable containerregistry.googleapis.com
   
   # Enable Cloud Build API
   gcloud services enable cloudbuild.googleapis.com
   
   # Enable Secret Manager API
   gcloud services enable secretmanager.googleapis.com
   
   # Enable Artifact Registry API (recommended over Container Registry)
   gcloud services enable artifactregistry.googleapis.com
   ```

3. **Set Up Billing**
   - Link a billing account to your project
   - Visit: https://console.cloud.google.com/billing

4. **Configure Authentication**
   ```bash
   # Login to Google Cloud
   gcloud auth login
   
   # Set application default credentials
   gcloud auth application-default login
   ```

---

## Quick Start

### Automated Deployment (Recommended)

Deploy all 4 microservices with a single script:

```bash
# Set your project ID
export GCP_PROJECT_ID="your-project-id"

# Run deployment script
./scripts/deploy-all.sh
```

The script will:
- ✅ Deploy Frontend (Next.js)
- ✅ Deploy Backend (Express)
- ✅ Deploy Agents Service (AI Agents)
- ✅ Deploy GPU Service (Gemma on NVIDIA L4)
- ✅ Display all service URLs

---

## Manual Deployment

### 1. Frontend Service

```bash
gcloud run deploy hackathon-frontend \
  --source ./frontend \
  --region europe-west1 \
  --platform managed \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 10 \
  --port 8080 \
  --timeout 300 \
  --project YOUR-PROJECT-ID
```

**Configuration:**
- **Memory:** 512Mi
- **CPU:** 1
- **Region:** europe-west1
- **Port:** 8080
- **Scaling:** 0-10 instances
- **Timeout:** 5 minutes

### 2. Backend Service

```bash
gcloud run deploy hackathon-backend \
  --source ./backend \
  --region europe-west1 \
  --platform managed \
  --allow-unauthenticated \
  --memory 1Gi \
  --cpu 2 \
  --min-instances 1 \
  --max-instances 20 \
  --port 8080 \
  --timeout 300 \
  --project YOUR-PROJECT-ID
```

**Configuration:**
- **Memory:** 1Gi
- **CPU:** 2
- **Region:** europe-west1
- **Port:** 8080
- **Scaling:** 1-20 instances (always warm)
- **Timeout:** 5 minutes

### 3. Agents Service

```bash
gcloud run deploy hackathon-agents \
  --source ./agents \
  --region europe-west1 \
  --platform managed \
  --allow-unauthenticated \
  --memory 2Gi \
  --cpu 2 \
  --min-instances 1 \
  --max-instances 15 \
  --port 8081 \
  --timeout 600 \
  --project YOUR-PROJECT-ID
```

**Configuration:**
- **Memory:** 2Gi
- **CPU:** 2
- **Region:** europe-west1
- **Port:** 8081
- **Scaling:** 1-15 instances
- **Timeout:** 10 minutes (AI processing)

### 4. GPU Service (NVIDIA L4)

```bash
gcloud run deploy hackathon-gpu-service \
  --source ./gpu-service \
  --region europe-west1 \
  --platform managed \
  --allow-unauthenticated \
  --gpu 1 \
  --gpu-type nvidia-l4 \
  --memory 4Gi \
  --cpu 4 \
  --min-instances 0 \
  --max-instances 5 \
  --port 8082 \
  --timeout 900 \
  --project YOUR-PROJECT-ID
```

**Configuration:**
- **Memory:** 4Gi
- **CPU:** 4
- **GPU:** 1x NVIDIA L4
- **Region:** europe-west1 (L4 availability)
- **Port:** 8082
- **Scaling:** 0-5 instances (GPU cost optimization)
- **Timeout:** 15 minutes (GPU inference)

**Note:** GPU-enabled Cloud Run is only available in specific regions:
- `europe-west1` (Belgium)
- `europe-west4` (Netherlands)
- `us-central1` (Iowa)
- `us-east1` (South Carolina)

---

## Environment Variables

### Create Secrets

Store sensitive data in Google Secret Manager:

```bash
# Create Gemini API key secret
echo -n "YOUR_GEMINI_API_KEY" | gcloud secrets create gemini-api-key \
  --data-file=- \
  --replication-policy="automatic"

# Create AI Studio API key secret
echo -n "YOUR_AI_STUDIO_API_KEY" | gcloud secrets create ai-studio-api-key \
  --data-file=- \
  --replication-policy="automatic"
```

### Update Service Environment Variables

After deployment, configure environment variables:

```bash
# Get service URLs
FRONTEND_URL=$(gcloud run services describe hackathon-frontend --region europe-west1 --format="value(status.url)")
BACKEND_URL=$(gcloud run services describe hackathon-backend --region europe-west1 --format="value(status.url)")
AGENTS_URL=$(gcloud run services describe hackathon-agents --region europe-west1 --format="value(status.url)")
GPU_URL=$(gcloud run services describe hackathon-gpu-service --region europe-west1 --format="value(status.url)")

# Update Frontend environment variables
gcloud run services update hackathon-frontend \
  --region europe-west1 \
  --update-env-vars BACKEND_URL=$BACKEND_URL,AGENTS_URL=$AGENTS_URL

# Update Backend environment variables
gcloud run services update hackathon-backend \
  --region europe-west1 \
  --update-env-vars AGENTS_URL=$AGENTS_URL,GPU_URL=$GPU_URL \
  --update-secrets GEMINI_API_KEY=gemini-api-key:latest

# Update Agents Service environment variables
gcloud run services update hackathon-agents \
  --region europe-west1 \
  --update-env-vars GPU_URL=$GPU_URL \
  --update-secrets GEMINI_API_KEY=gemini-api-key:latest

# Update GPU Service environment variables
gcloud run services update hackathon-gpu-service \
  --region europe-west1 \
  --update-secrets GEMINI_API_KEY=gemini-api-key:latest
```

---

## Service Configuration

### Health Check Endpoints

All services must implement health check endpoints:

| Service | Health Endpoint | Expected Response |
|---------|----------------|-------------------|
| Frontend | `GET /api/health` | `200 OK` |
| Backend | `GET /health` | `200 OK` |
| Agents | `GET /health` | `200 OK` |
| GPU Service | `GET /health` | `200 OK` |

### Port Configuration

| Service | Port | Environment Variable |
|---------|------|---------------------|
| Frontend | 8080 | `PORT=8080` |
| Backend | 8080 | `PORT=8080` |
| Agents | 8081 | `PORT=8081` |
| GPU Service | 8082 | `PORT=8082` |

**Note:** Cloud Run automatically sets the `PORT` environment variable. Your services should listen on `process.env.PORT || 8080`.

### Service-to-Service Communication

Services communicate using internal URLs:

```
Frontend → Backend → Agents → GPU Service
   ↓          ↓
  Users    Database
```

All Cloud Run services get HTTPS URLs automatically:
- `https://SERVICE-NAME-HASH.run.app`

---

## Post-Deployment

### Verify Deployments

```bash
# List all services
gcloud run services list --region europe-west1

# Check specific service status
gcloud run services describe hackathon-frontend --region europe-west1

# Test health endpoints
curl https://FRONTEND_URL/api/health
curl https://BACKEND_URL/health
curl https://AGENTS_URL/health
curl https://GPU_URL/health
```

### View Logs

```bash
# Tail logs (live streaming)
gcloud run services logs tail hackathon-frontend --region europe-west1

# Read recent logs
gcloud run services logs read hackathon-backend --region europe-west1 --limit 50

# Filter by severity
gcloud run services logs read hackathon-agents --region europe-west1 --log-filter="severity>=ERROR"
```

### Monitor Performance

```bash
# View metrics in Cloud Console
echo "https://console.cloud.google.com/run?project=$(gcloud config get-value project)"

# Get service metrics
gcloud run services describe hackathon-frontend \
  --region europe-west1 \
  --format="table(status.conditions)"
```

---

## Troubleshooting

### Common Issues

#### 1. Permission Denied

```bash
# Grant Cloud Run Admin role
gcloud projects add-iam-policy-binding YOUR-PROJECT-ID \
  --member="user:YOUR-EMAIL" \
  --role="roles/run.admin"

# Grant Service Account User role
gcloud projects add-iam-policy-binding YOUR-PROJECT-ID \
  --member="user:YOUR-EMAIL" \
  --role="roles/iam.serviceAccountUser"
```

#### 2. GPU Not Available

**Error:** `GPU type nvidia-l4 not available in region`

**Solution:** Use a GPU-supported region:
```bash
--region europe-west1  # or europe-west4, us-central1
```

#### 3. Build Timeout

**Error:** `Build timed out`

**Solution:** Increase Cloud Build timeout:
```bash
gcloud run deploy SERVICE-NAME \
  --source . \
  --timeout 20m  # Increase from default 10m
```

#### 4. Out of Memory (OOM)

**Error:** `Container terminated: OutOfMemory`

**Solution:** Increase memory allocation:
```bash
gcloud run services update SERVICE-NAME \
  --memory 2Gi \
  --region europe-west1
```

#### 5. Cold Start Too Slow

**Solution:** Set minimum instances:
```bash
gcloud run services update SERVICE-NAME \
  --min-instances 1 \
  --region europe-west1
```

#### 6. Service Unreachable

**Check:**
```bash
# Verify service is running
gcloud run services describe SERVICE-NAME --region europe-west1

# Check recent errors
gcloud run services logs read SERVICE-NAME --region europe-west1 --limit 20

# Test connectivity
curl -v https://SERVICE-URL/health
```

### Debugging Tips

1. **Enable detailed logging:**
   ```bash
   # Set LOG_LEVEL environment variable
   gcloud run services update SERVICE-NAME \
     --update-env-vars LOG_LEVEL=debug
   ```

2. **Check container startup:**
   ```bash
   gcloud run services logs read SERVICE-NAME \
     --region europe-west1 \
     --limit 100 \
     | grep "Container started"
   ```

3. **Monitor cold starts:**
   ```bash
   gcloud run services logs read SERVICE-NAME \
     --region europe-west1 \
     --limit 100 \
     | grep "Container Sandbox"
   ```

---

## CI/CD Setup

### GitHub Actions

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) for automatic deployment.

#### Setup Steps

1. **Create Service Account**
   ```bash
   # Create service account
   gcloud iam service-accounts create github-actions \
     --display-name="GitHub Actions CI/CD"
   
   # Grant Cloud Run Admin role
   gcloud projects add-iam-policy-binding YOUR-PROJECT-ID \
     --member="serviceAccount:github-actions@YOUR-PROJECT-ID.iam.gserviceaccount.com" \
     --role="roles/run.admin"
   
   # Grant Service Account User role
   gcloud projects add-iam-policy-binding YOUR-PROJECT-ID \
     --member="serviceAccount:github-actions@YOUR-PROJECT-ID.iam.gserviceaccount.com" \
     --role="roles/iam.serviceAccountUser"
   
   # Grant Storage Admin role (for Cloud Build)
   gcloud projects add-iam-policy-binding YOUR-PROJECT-ID \
     --member="serviceAccount:github-actions@YOUR-PROJECT-ID.iam.gserviceaccount.com" \
     --role="roles/storage.admin"
   
   # Create and download key
   gcloud iam service-accounts keys create key.json \
     --iam-account=github-actions@YOUR-PROJECT-ID.iam.gserviceaccount.com
   ```

2. **Add GitHub Secrets**
   
   Go to GitHub repository → Settings → Secrets and variables → Actions:
   
   - `GCP_PROJECT_ID`: Your Google Cloud Project ID
   - `GCP_SA_KEY`: Contents of `key.json` (base64 encoded)
   - `GEMINI_API_KEY`: Your Gemini API key
   - `AI_STUDIO_API_KEY`: Your AI Studio API key

3. **Trigger Deployment**
   ```bash
   # Push to main branch triggers deployment
   git push origin main
   ```

### Cloud Build

Use `cloudbuild.yaml` for Google Cloud Build:

```bash
# Trigger build manually
gcloud builds submit --config cloudbuild.yaml

# Create build trigger
gcloud builds triggers create github \
  --repo-name=Cloud-Run-Hackathon \
  --repo-owner=marcelsafin \
  --branch-pattern="^main$" \
  --build-config=cloudbuild.yaml
```

---

## Cost Optimization

### Pricing Estimates

| Service | Monthly Cost (approx.) |
|---------|------------------------|
| Frontend (0-10 instances) | $5-20 |
| Backend (1-20 instances) | $20-100 |
| Agents (1-15 instances) | $30-150 |
| GPU Service (0-5 instances) | $50-500 |
| **Total** | **$105-770** |

**Note:** Actual costs depend on:
- Request volume
- CPU/Memory usage
- GPU uptime
- Network egress

### Cost Reduction Tips

1. **Set minimum instances to 0 for low-traffic services:**
   ```bash
   gcloud run services update SERVICE-NAME \
     --min-instances 0
   ```

2. **Use concurrency effectively:**
   ```bash
   gcloud run services update SERVICE-NAME \
     --concurrency 80  # Handle more requests per instance
   ```

3. **Enable CPU allocation only during requests:**
   ```bash
   gcloud run services update SERVICE-NAME \
     --cpu-throttling  # Throttle CPU when idle
   ```

4. **Set aggressive timeout for GPU service:**
   ```bash
   # Already configured: 15 minutes max
   ```

---

## Additional Resources

### Documentation

- [Cloud Run Documentation](https://cloud.google.com/run/docs)
- [Cloud Run GPU Support](https://cloud.google.com/run/docs/configuring/services/gpu)
- [Cloud Build Documentation](https://cloud.google.com/build/docs)
- [Secret Manager](https://cloud.google.com/secret-manager/docs)

### Support

- [Cloud Run Issue Tracker](https://issuetracker.google.com/issues?q=componentid:190802)
- [Stack Overflow: google-cloud-run](https://stackoverflow.com/questions/tagged/google-cloud-run)
- [Google Cloud Community](https://www.googlecloudcommunity.com/)

### Monitoring Tools

- [Cloud Console](https://console.cloud.google.com/run)
- [Cloud Trace](https://console.cloud.google.com/traces)
- [Cloud Logging](https://console.cloud.google.com/logs)
- [Cloud Monitoring](https://console.cloud.google.com/monitoring)

---

**Last Updated:** 2025-10-25  
**Version:** 1.0.0  
**License:** Apache-2.0
