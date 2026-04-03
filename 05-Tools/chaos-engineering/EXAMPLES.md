# Chaos Engineering Examples

## Example Scenarios

### 1. Network Partition Test
```bash
./chaos-test.sh network
```
**Scenario:** A service can no longer reach its database.

### 2. CPU Saturation Test
```bash
./chaos-test.sh cpu
```
**Scenario:** Another process is consuming all CPU resources.

### 3. Memory Leak Test
```bash
./chaos-test.sh memory
```
**Scenario:** Application consumes all available memory.

### 4. Full Chaos Test
```bash
./chaos-test.sh all
```
**Scenario:** Multiple failures occur simultaneously.

## Real-World Use Cases

| Use Case | Chaos Type | Expected Outcome |
|----------|------------|------------------|
| Database failover | network | App fails over to replica |
| High traffic spike | cpu | Auto-scaling triggers |
| Dependency crash | memory | Graceful degradation |
| Region outage | network | Traffic routes to backup |

## Integration Ideas

- Add to CI/CD pipeline for pre-deployment testing
- Schedule weekly chaos drills
- Use with monitoring to validate alerts
