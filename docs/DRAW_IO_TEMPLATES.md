# Draw.io Diagram Templates

This directory contains instructions and templates for creating architecture diagrams using draw.io.

## Getting Started with Draw.io

1. Visit [draw.io](https://app.diagrams.net/) or [diagrams.net](https://diagrams.net/)
2. Choose "Create New Diagram"
3. Select a template or start blank
4. Save files with `.drawio` extension for version control

## Recommended Diagrams to Create

### 1. System Overview (`system-overview.drawio`)

**Purpose**: High-level architecture showing all services and their relationships

**Elements to Include**:

- Users/Clients
- Load Balancer
- Frontend Service (Cloud Run)
- API Gateway (Cloud Run)
- Backend Microservices (Auth, Data Processor, Analytics, Notification)
- Google Cloud Services (Firestore, Pub/Sub, Cloud Storage)
- External integrations

**Template Style**:

- Use Google Cloud icons from draw.io library
- Color code by service type (Frontend: Blue, Backend: Green, Storage: Orange)
- Show data flow with arrows
- Include port numbers and protocols

### 2. Microservices Detail (`microservices-detail.drawio`)

**Purpose**: Detailed view of microservices architecture

**Elements to Include**:

- Each microservice with internal components
- API endpoints and methods
- Database schemas and relationships
- Message queues and events
- Security boundaries

### 3. Data Flow Diagram (`data-flow.drawio`)

**Purpose**: Show how data moves through the system

**Elements to Include**:

- User interactions
- API request/response flows
- Background processing pipelines
- Event-driven workflows
- Data transformation steps

### 4. Deployment Architecture (`deployment.drawio`)

**Purpose**: Infrastructure and deployment view

**Elements to Include**:

- Google Cloud regions and zones
- Cloud Run services and scaling configuration
- Network topology
- Security groups and IAM roles
- Monitoring and logging setup

### 5. UI Wireframes (`ui-wireframes.drawio`)

**Purpose**: Frontend user interface mockups

**Elements to Include**:

- Main dashboard layout
- User authentication flows
- Data upload and processing screens
- Analytics and reporting views
- Mobile responsive layouts

## Draw.io Best Practices

### Styling Guidelines

- **Colors**: Use consistent color scheme
  - Primary: #4285f4 (Google Blue)
  - Secondary: #34a853 (Google Green)
  - Accent: #ea4335 (Google Red)
  - Neutral: #9aa0a6 (Google Grey)

- **Fonts**: Use consistent fonts (Helvetica or Arial)
- **Shapes**: Use rounded rectangles for services, cylinders for databases
- **Lines**: Use different line styles for different types of connections

### Organization

- Group related elements
- Use layers for complex diagrams
- Add notes and annotations
- Include legends and keys

### Export Options

- Save as `.drawio` for editing
- Export as `.png` for documentation
- Export as `.svg` for scalable graphics

## Quick Start Templates

### Google Cloud Icons

1. In draw.io, go to "More Shapes"
2. Search for "Google Cloud Platform"
3. Enable the GCP icon library
4. Drag and drop relevant icons

### Recommended Shapes

- **Cloud Run**: Use container/docker icons
- **Firestore**: Use document database icons
- **Pub/Sub**: Use message queue icons
- **Users**: Use person/user icons
- **Load Balancer**: Use network load balancer icons

## File Naming Convention

- `system-overview.drawio` - Overall architecture
- `microservices-detail.drawio` - Service internals
- `data-flow.drawio` - Data movement
- `deployment.drawio` - Infrastructure
- `ui-wireframes.drawio` - Frontend mockups
- `security-model.drawio` - Security architecture

## Version Control

- Commit `.drawio` files to git
- Include exported images in documentation
- Add meaningful commit messages for diagram changes
- Review diagrams during code reviews

---

**Next Steps**:

1. Start with system-overview.drawio
2. Create basic microservices layout
3. Add data flow arrows
4. Export and include in README
5. Iterate based on implementation progress
