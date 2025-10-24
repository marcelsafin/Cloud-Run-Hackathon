# Security Policy

## 🔒 Project Security Overview

This project is built for the Google Cloud Run Hackathon 2025 and follows security best practices for serverless applications deployed on Google Cloud Platform.

---

## 📋 Supported Versions

We currently support security updates for the following versions:

| Version | Supported          | Status                      |
| ------- | ------------------ | --------------------------- |
| 1.0.x   | :white_check_mark: | Active development          |
| < 1.0   | :x:                | Pre-release (not supported) |

---

## 🛡️ Security Features

### Cloud Run Security

- **IAM Authentication** - Service-to-service authentication via Google Cloud IAM
- **HTTPS Only** - All endpoints enforce TLS encryption
- **Environment Variables** - Sensitive credentials stored in Cloud Secret Manager
- **Container Security** - Minimal base images, no root privileges
- **Network Policies** - VPC Service Controls for isolation

### Application Security

- **Input Validation** - All user inputs sanitized and validated
- **API Rate Limiting** - Protection against abuse and DoS
- **CORS Policy** - Strict Cross-Origin Resource Sharing rules
- **SQL Injection Protection** - Parameterized queries with Firestore
- **XSS Prevention** - Content Security Policy headers enabled

### AI/ML Security

- **API Key Protection** - Gemini/Gemma API keys stored securely
- **Prompt Injection Defense** - Input sanitization for AI prompts
- **Model Access Control** - GPU services restricted to authorized users
- **Data Privacy** - No PII stored; submissions are anonymized

---

## 🚨 Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability in this project, please follow these steps:

### 1. **Do NOT open a public GitHub issue**

Public disclosure could put users at risk.

### 2. **Report privately via:**

- **Email:** marcel.safin@proton.me
- **Subject Line:** `[SECURITY] Cloud Run Hackathon - [Brief Description]`

### 3. **Include in your report:**

- Description of the vulnerability
- Steps to reproduce the issue
- Potential impact and severity
- Suggested fix (if available)
- Your contact information for follow-up

### 4. **What to expect:**

- **Initial Response:** Within 48 hours
- **Status Update:** Within 5 business days
- **Fix Timeline:** Critical issues within 7 days, others within 30 days
- **Disclosure:** Coordinated disclosure after fix is deployed

### 5. **Recognition:**

If you responsibly disclose a valid security issue:

- Your name will be added to our **Security Hall of Fame** (with your permission)
- Public acknowledgment in release notes (if desired)

---

## 🔐 Security Best Practices for Contributors

If you're contributing to this project, please follow these guidelines:

### Code Security

- Never commit API keys, secrets, or credentials
- Use `.env.example` for environment variable templates
- Run `npm audit` before submitting PRs
- Follow TypeScript strict mode for type safety
- Implement proper error handling (no stack traces in production)

### Dependency Management
