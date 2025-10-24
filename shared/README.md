# Shared Code

Shared types, utilities, and constants used across services.

## Structure

```
shared/
├── types/
│   └── index.ts      # TypeScript interfaces
└── utils/
    └── logger.ts     # Logging utility
```

## Usage

```typescript
// In frontend or backend
import { logger } from '../shared/utils/logger';
import type { SubmissionData } from '../shared/types';

logger.info('Processing submission');
```

## Types

Common interfaces for:

- Submission data
- API responses
- Agent messages
- Configuration

## Utils

- Logger with Cloud Logging format
- Error handlers
- Validation helpers
