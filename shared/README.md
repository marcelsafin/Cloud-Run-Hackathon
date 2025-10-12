# Shared Utilities

This directory contains shared code, types, and utilities used across multiple services.

## Contents
- **types/**: TypeScript type definitions
- **utils/**: Common utility functions
- **constants/**: Application constants
- **config/**: Configuration schemas
- **validators/**: Input validation schemas

## Structure
```
shared/
├── types/
│   ├── api.ts
│   ├── user.ts
│   └── events.ts
├── utils/
│   ├── logger.ts
│   ├── validation.ts
│   └── helpers.ts
├── constants/
│   ├── errors.ts
│   └── status-codes.ts
└── config/
    ├── database.ts
    └── cloud-run.ts
```

## Usage
```typescript
import { User } from '../shared/types/user';
import { logger } from '../shared/utils/logger';
import { STATUS_CODES } from '../shared/constants/status-codes';
```

## Publishing as Package
For larger projects, consider publishing as an npm package:
```bash
npm publish @hackathon/shared
```
