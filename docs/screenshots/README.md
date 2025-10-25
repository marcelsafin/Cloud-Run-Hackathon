# Screenshots & Visual Assets

This folder contains screenshots and visual assets for the Cloud Run Hackathon project documentation, blog posts, and social media.

## Required Screenshots

### User Interface Screenshots

1. **landing-page.png** - Homepage with project overview and call-to-action
2. **submission-form.png** - Hackathon submission input form
3. **loading-state.png** - Analysis in progress with loading indicator
4. **results-display.png** - Detailed analysis results and scoring
5. **agent-breakdown.png** - Individual agent scores and feedback

### Technical Screenshots

6. **architecture-diagram.png** - System architecture showing all microservices
7. **cloud-run-console.png** - Google Cloud Run services dashboard
8. **cloud-run-metrics.png** - Performance metrics and auto-scaling
9. **gpu-service.png** - GPU inference service configuration
10. **logs-monitoring.png** - Cloud logging and monitoring view

### Demo Screenshots

11. **demo-video-thumbnail.png** - Thumbnail for demo video
12. **code-quality-agent.png** - Code analysis results example
13. **innovation-score.png** - Innovation evaluation example
14. **documentation-review.png** - Documentation assessment example

## Screenshot Guidelines

### Technical Requirements
- **Format**: PNG (preferred) or JPG
- **Resolution**: Minimum 1920x1080 for landscape, 1080x1920 for mobile
- **File Size**: Optimize to <500KB per image
- **Naming**: Use descriptive kebab-case names

### Content Guidelines
- Use high-contrast themes for readability
- Highlight important UI elements with annotations if needed
- Ensure no sensitive data (API keys, credentials) is visible
- Use realistic but sanitized sample data

### Taking Screenshots

**For Cloud Run Console:**
```bash
# Navigate to Google Cloud Console
# Go to Cloud Run > Services
# Capture overview, metrics, and logs
```

**For Local Development:**
```bash
# Start development servers
npm run dev

# Open browser to http://localhost:3000
# Use browser DevTools for responsive screenshots
# Use Command+Shift+4 (Mac) or Print Screen (Windows/Linux)
```

**For Architecture Diagrams:**
- Use the diagrams from `docs/architecture/` folder
- Export as PNG at 2x resolution for clarity
- Ensure all text is readable at standard blog post width (700px)

## Usage in Documentation

### Blog Post
- Featured image: `architecture-diagram.png`
- Inline screenshots: results display, Cloud Run console
- Social media preview: `demo-video-thumbnail.png`

### README.md
- Quick preview: `landing-page.png`
- Architecture: `architecture-diagram.png`

### Social Media
- X/Twitter: Square crop of `results-display.png` (1200x1200)
- LinkedIn: `architecture-diagram.png` with 1.91:1 ratio (1200x628)
- Instagram: Square or 4:5 ratio optimized versions

## Placeholder Images

Until actual screenshots are available, placeholder images can be generated or sourced from:
- https://placeholder.com (basic placeholders)
- https://unsplash.com (free stock photos with proper attribution)
- Figma mockups exported as PNG

## Attribution

All screenshots are from the Cloud Run Hackathon project and are licensed under Apache 2.0.
Architecture diagrams created using draw.io (diagrams.net).

---

**Note:** Remember to update this README when adding new screenshots and maintain consistent quality across all visual assets.

## Current Status

🚧 **Placeholder folder created** - Actual screenshots will be added during project deployment and testing phase.

To add screenshots:
1. Take high-quality screenshots following guidelines above
2. Place in this folder with descriptive names
3. Update this README with actual file references
4. Link to screenshots from blog post and social media content
