# System Architecture Overview

## High-Level Architecture

```mermaid
graph TB
    U[Users] --> LB[Load Balancer]
    LB --> FE[Frontend Service<br/>Cloud Run]
    FE --> AG[API Gateway<br/>Cloud Run]

    AG --> AS[Auth Service<br/>Cloud Run]
    AG --> DP[Data Processor<br/>Cloud Run]
    AG --> AN[Analytics Service<br/>Cloud Run]
    AG --> NS[Notification Service<br/>Cloud Run]

    AS --> FS[Firestore]
    DP --> FS
    DP --> CS[Cloud Storage]
    DP --> PS[Pub/Sub]
    AN --> FS
    NS --> PS
    NS --> EM[Email Service]

    style FE fill:#e1f5fe
    style AG fill:#e8f5e8
    style AS fill:#fff3e0
    style DP fill:#fce4ec
    style AN fill:#f3e5f5
    style NS fill:#e0f2f1
```

## Service Communication

### Synchronous Communication (HTTP/REST)

- Frontend ↔ API Gateway
- API Gateway ↔ All Backend Services
- Inter-service calls for immediate responses

### Asynchronous Communication (Pub/Sub)

- Data processing events
- Notification triggers
- Audit logging
- Background tasks

## Data Flow

### User Request Flow

1. User interacts with Frontend (React)
2. Frontend calls API Gateway
3. API Gateway authenticates with Auth Service
4. API Gateway routes to appropriate service
5. Service processes request and returns response
6. Response propagated back to user

### Background Processing Flow

1. User uploads file or triggers process
2. API Gateway publishes event to Pub/Sub
3. Data Processor subscribes and processes
4. Results stored in Firestore
5. Notification sent via Pub/Sub
6. Notification Service sends user alert

## Deployment Architecture

### Google Cloud Services Used

- **Cloud Run**: Container hosting
- **Cloud Build**: CI/CD pipeline
- **Firestore**: NoSQL database
- **Cloud Storage**: File storage
- **Pub/Sub**: Message queue
- **Cloud Load Balancing**: Traffic distribution
- **Cloud Monitoring**: Observability
- **Identity & Access Management**: Security

### Networking

- All services in same VPC
- Private service communication
- External load balancer for frontend
- Cloud Armor for DDoS protection

## Scalability Considerations

### Auto-scaling

- Each Cloud Run service scales independently
- CPU and memory-based scaling
- Request-based scaling
- Cold start optimization

### Performance

- CDN for static assets
- Database connection pooling
- Caching strategies
- Async processing for heavy tasks

---

**Draw.io File**: Create detailed diagram at `system-overview.drawio`
**Last Updated**: Initial version
**Next Review**: After MVP implementation
