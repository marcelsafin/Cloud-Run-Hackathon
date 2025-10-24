# GitHub Repository Setup Guide

## Step 1: Create GitHub Repository

### Option A: Create via GitHub Web Interface

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Fill in repository details:
   - **Repository name**: `cloud-run-hackathon` (or your preferred name)
   - **Description**: "A cloud-native application built for Google Cloud Run Hackathon"
   - **Visibility**: Public (required for hackathon submission)
   - **Initialize**: Don't check any boxes (we already have files)
4. Click "Create repository"

### Option B: Create via GitHub CLI

```bash
# Install GitHub CLI if not already installed
brew install gh  # macOS
# or follow https://github.com/cli/cli#installation

# Authenticate
gh auth login

# Create repository
gh repo create cloud-run-hackathon --public --description "A cloud-native application built for Google Cloud Run Hackathon"
```

## Step 2: Connect Local Repository to GitHub

```bash
# Add remote origin (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/cloud-run-hackathon.git

# Push existing code
git branch -M main
git push -u origin main
```

## Step 3: Set up Repository Settings

### Branch Protection

1. Go to repository → Settings → Branches
2. Add rule for `main` branch:
   - ✅ Require a pull request before merging
   - ✅ Require status checks to pass before merging
   - ✅ Restrict pushes that create files larger than 100MB

### Repository Topics

Add these topics in Settings → General:

- `cloud-run`
- `google-cloud`
- `hackathon`
- `microservices`
- `containerization`
- `serverless`

### Security

1. Settings → Security → Code security and analysis
2. Enable:
   - ✅ Dependency graph
   - ✅ Dependabot alerts
   - ✅ Dependabot security updates

## Step 4: Set up GitHub Actions Secrets

For CI/CD pipeline, add these secrets in Settings → Secrets and variables → Actions:

### Required Secrets

- `GCP_PROJECT_ID`: Your Google Cloud Project ID
- `GCP_SA_KEY`: Service account JSON key for Cloud Run deployment
- `SLACK_WEBHOOK`: (Optional) For deployment notifications

### Creating Google Cloud Service Account

```bash
# Create service account
gcloud iam service-accounts create hackathon-deployer \
    --description="Cloud Run deployment service account" \
    --display-name="Hackathon Deployer"

# Add necessary roles
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
    --member="serviceAccount:hackathon-deployer@YOUR_PROJECT_ID.iam.gserviceaccount.com" \
    --role="roles/run.admin"

gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
    --member="serviceAccount:hackathon-deployer@YOUR_PROJECT_ID.iam.gserviceaccount.com" \
    --role="roles/storage.admin"

gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
    --member="serviceAccount:hackathon-deployer@YOUR_PROJECT_ID.iam.gserviceaccount.com" \
    --role="roles/iam.serviceAccountUser"

# Create and download key
gcloud iam service-accounts keys create key.json \
    --iam-account=hackathon-deployer@YOUR_PROJECT_ID.iam.gserviceaccount.com

# Copy the contents of key.json to GCP_SA_KEY secret
```

## Step 5: Repository Templates

### Issue Templates

Create `.github/ISSUE_TEMPLATE/`:

- `bug_report.md`
- `feature_request.md`
- `question.md`

### Pull Request Template

Create `.github/pull_request_template.md`

### Contributing Guidelines

Create `CONTRIBUTING.md` with:

- Code style guidelines
- Commit message format
- Review process
- Testing requirements

## Step 6: Repository README Badges

Add these badges to your README.md:

```markdown
[![Deploy to Cloud Run](https://github.com/YOUR_USERNAME/cloud-run-hackathon/actions/workflows/deploy.yml/badge.svg)](https://github.com/YOUR_USERNAME/cloud-run-hackathon/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Google Cloud](https://img.shields.io/badge/Google%20Cloud-Cloud%20Run-blue)](https://cloud.google.com/run)
```

## Step 7: Project Management

### GitHub Projects

1. Go to repository → Projects → New Project
2. Create project: "Cloud Run Hackathon Development"
3. Add columns: Backlog, In Progress, Review, Done
4. Link issues and PRs to project

### Milestones

Create milestones for:

- MVP Release (Week 1)
- Feature Complete (Week 2)
- Final Submission (Week 3)

## Step 8: Team Collaboration

### Add Collaborators

If working with a team:

1. Settings → Manage access → Invite a collaborator
2. Set appropriate permissions

### Code Review Settings

1. Settings → Branches → Branch protection rules
2. Require review from code owners
3. Create `.github/CODEOWNERS` file

## Next Steps After GitHub Setup

1. **Update README.md** with actual repository URL
2. **Test GitHub Actions** by pushing a small change
3. **Set up Google Cloud Project** and enable necessary APIs
4. **Create first feature branch** and start development
5. **Set up local development environment**

## Useful GitHub CLI Commands

```bash
# View repository info
gh repo view

# Create an issue
gh issue create --title "Setup development environment" --body "..."

# Create a pull request
gh pr create --title "Add user authentication" --body "..."

# View workflow runs
gh run list

# Clone repository
gh repo clone YOUR_USERNAME/cloud-run-hackathon
```

---

**Repository URL**: `https://github.com/YOUR_USERNAME/cloud-run-hackathon`
**Next**: Start implementing the MVP features from the roadmap!
