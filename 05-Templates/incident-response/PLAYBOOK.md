# Incident Response Playbook

## Severity Levels
| Level | Response Time | Example |
|-------|--------------|---------|
| SEV1 | 15 min | Complete outage |
| SEV2 | 1 hour | Major feature down |
| SEV3 | 4 hours | Degraded performance |
| SEV4 | 24 hours | Minor issue |

## Response Steps

### 1. Acknowledge
- [ ] Acknowledge incident in monitoring
- [ ] Create incident channel/thread
- [ ] Notify stakeholders

### 2. Assess
- [ ] Determine severity level
- [ ] Identify affected systems
- [ ] Estimate user impact

### 3. Communicate
- [ ] Post initial status update
- [ ] Update every 30 min (SEV1/SEV2)
- [ ] Update every 2 hours (SEV3/SEV4)

### 4. Mitigate
- [ ] Implement temporary fix
- [ ] Rollback if needed
- [ ] Increase monitoring

### 5. Resolve
- [ ] Confirm fix works
- [ ] Verify no data loss
- [ ] Update stakeholders

### 6. Review
- [ ] Write incident report
- [ ] Identify root cause
- [ ] Create follow-up tasks
