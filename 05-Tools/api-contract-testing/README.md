# API Contract Testing Tool

Validates API responses against OpenAPI specifications to ensure backend implementations match expected contracts.

## Usage

```bash
./test-contract.sh [openapi-spec.json] [base-url]
```

### Arguments
- `openapi-spec.json` - Path to OpenAPI spec file (default: openapi.json)
- `base-url` - API base URL (default: http://localhost:3000)

## Features

- **Basic Mode**: When no OpenAPI spec is found, performs health endpoint checks
- **Contract Mode**: Validates API responses against OpenAPI schema definitions
- **Error Detection**: Identifies response format mismatches

## Examples

```bash
# Test with defaults
./test-contract.sh

# Test specific API
./test-contract.sh ./openapi.json http://api.example.com

# Test local service
./test-contract.sh ./spec.yaml http://localhost:8080
```

## Exit Codes

- `0` - All tests passed
- `1` - One or more tests failed

## Requirements

- curl
- (Optional) openapi-validator for full contract testing
