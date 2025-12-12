# Test Repository

This is a sample TypeScript project with intentionally low test coverage, used for testing the TS Coverage Improver tool.

## Coverage Status

- **calculator.ts**: ~15% coverage (only `add` method tested)
- **user-service.ts**: ~40% coverage (partial tests)
- **validator.ts**: ~60% coverage (missing several validation methods)
- **string-utils.ts**: ~95% coverage (comprehensive tests)

## Setup

```bash
npm install
npm test
npm run test:coverage
```

## Expected Coverage Gaps

This repository is designed to demonstrate files that need test improvement:
- Files below 80% coverage should be flagged
- AI should generate comprehensive tests for untested methods
