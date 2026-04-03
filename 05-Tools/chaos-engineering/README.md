# Chaos Engineering Toolkit

Intentional failure injection for testing system resilience.

## What is Chaos Engineering?

Chaos Engineering is the discipline of experimenting on software to build confidence in the system's reliability. By introducing controlled failures, you can discover weaknesses before they cause outages in production.

## Principles

1. **Start with hypotheses** - What do you expect to happen?
2. **Minimize blast radius** - Test in safe environments first
3. **Automate experiments** - Make chaos part of CI/CD
4. **Measure impact** - Know when things go wrong

## Available Tests

| Test | Description |
|------|-------------|
| `network` | Simulates network latency and partitions |
| `cpu` | Stresses CPU resources |
| `memory` | Exhausts memory resources |
| `all` | Runs all chaos tests |

## Usage

```bash
# Run all tests
./chaos-test.sh all

# Run specific test
./chaos-test.sh network
./chaos-test.sh cpu
./chaos-test.sh memory
```

## Production Considerations

In production, use established tools like:
- **Chaos Monkey** (Netflix) - Terminates VMs and containers
- **Gremlin** - Commercial chaos platform
- **litmus** - Kubernetes chaos engineering
- **stress-ng** - Linux stress testing tool

## Safety First

⚠️ **Never run chaos experiments on production systems without:**
- Proper monitoring and alerting
- Rollback procedures
- Team awareness
- Off-peak scheduling
