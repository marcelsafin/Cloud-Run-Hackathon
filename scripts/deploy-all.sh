#!/bin/bash
# Copyright 2025 Marcel Safin
# SPDX-License-Identifier: Apache-2.0

set -e

echo "🚀 Deploying to Google Cloud Run"
echo "=================================="
echo ""

# Configuration
PROJECT_ID="${GCP_PROJECT_ID:-your-project-id}"  # Replace with actual or set GCP_PROJECT_ID env var
REGION="${REGION:-europe-west1}"

# Validate project ID
if [ "$PROJECT_ID" = "your-project-id" ]; then
  echo "⚠️  Warning: Using default project ID. Set GCP_PROJECT_ID environment variable."
  echo "Usage: GCP_PROJECT_ID=my-project ./scripts/deploy-all.sh"
  echo ""
  read -p "Enter your GCP Project ID: " PROJECT_ID
fi

echo "📋 Configuration:"
echo "  Project ID: $PROJECT_ID"
echo "  Region:     $REGION"
echo ""

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
  echo "❌ Error: gcloud CLI is not installed"
  echo "Please install it from: https://cloud.google.com/sdk/docs/install"
  exit 1
fi

# Authenticate and set project
echo "🔐 Setting up Google Cloud..."
gcloud config set project "$PROJECT_ID"
echo ""

# Deploy Frontend
echo "📦 [1/4] Deploying Frontend Service..."
gcloud run deploy hackathon-frontend \
  --source ./frontend \
  --region "$REGION" \
  --platform managed \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 10 \
  --port 8080 \
  --timeout 300 \
  --project "$PROJECT_ID" \
  --quiet

echo "✅ Frontend deployed successfully!"
echo ""

# Deploy Backend
echo "📦 [2/4] Deploying Backend Service..."
gcloud run deploy hackathon-backend \
  --source ./backend \
  --region "$REGION" \
  --platform managed \
  --allow-unauthenticated \
  --memory 1Gi \
  --cpu 2 \
  --min-instances 1 \
  --max-instances 20 \
  --port 8080 \
  --timeout 300 \
  --project "$PROJECT_ID" \
  --quiet

echo "✅ Backend deployed successfully!"
echo ""

# Deploy Agents Service
echo "📦 [3/4] Deploying Agents Service..."
gcloud run deploy hackathon-agents \
  --source ./agents \
  --region "$REGION" \
  --platform managed \
  --allow-unauthenticated \
  --memory 2Gi \
  --cpu 2 \
  --min-instances 1 \
  --max-instances 15 \
  --port 8081 \
  --timeout 600 \
  --project "$PROJECT_ID" \
  --quiet

echo "✅ Agents Service deployed successfully!"
echo ""

# Deploy GPU Service
echo "📦 [4/4] Deploying GPU Service (with NVIDIA L4)..."
gcloud run deploy hackathon-gpu-service \
  --source ./gpu-service \
  --region "$REGION" \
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
  --project "$PROJECT_ID" \
  --quiet

echo "✅ GPU Service deployed successfully!"
echo ""

# Get all service URLs
echo "🎉 All services deployed successfully!"
echo ""
echo "=================================================="
echo "📋 Service URLs:"
echo "=================================================="

FRONTEND_URL=$(gcloud run services describe hackathon-frontend --region "$REGION" --project "$PROJECT_ID" --format="value(status.url)" 2>/dev/null || echo "Not available")
BACKEND_URL=$(gcloud run services describe hackathon-backend --region "$REGION" --project "$PROJECT_ID" --format="value(status.url)" 2>/dev/null || echo "Not available")
AGENTS_URL=$(gcloud run services describe hackathon-agents --region "$REGION" --project "$PROJECT_ID" --format="value(status.url)" 2>/dev/null || echo "Not available")
GPU_URL=$(gcloud run services describe hackathon-gpu-service --region "$REGION" --project "$PROJECT_ID" --format="value(status.url)" 2>/dev/null || echo "Not available")

echo "Frontend:     $FRONTEND_URL"
echo "Backend:      $BACKEND_URL"
echo "Agents:       $AGENTS_URL"
echo "GPU Service:  $GPU_URL"
echo ""

echo "📝 Next Steps:"
echo "1. Update environment variables in each service with the URLs above"
echo "2. Configure secrets (GEMINI_API_KEY, AI_STUDIO_API_KEY)"
echo "3. Test each service endpoint"
echo ""
echo "To list all services:"
echo "  gcloud run services list --region $REGION --project $PROJECT_ID"
echo ""
echo "To view logs:"
echo "  gcloud run services logs read SERVICE_NAME --region $REGION --project $PROJECT_ID"
echo ""
