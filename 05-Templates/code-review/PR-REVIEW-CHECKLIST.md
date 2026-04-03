# Code Review Checklist

## Pre-Review
- [ ] PR description explains WHY, not just WHAT
- [ ] Tests included
- [ ] No console.log/debug statements
- [ ] Code follows style guide

## Security
- [ ] No secrets/keys in code
- [ ] Input validation present
- [ ] SQL injection prevention
- [ ] XSS prevention

## Performance
- [ ] No N+1 queries
- [ ] Proper indexing considered
- [ ] Large data handled efficiently

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Edge cases covered

## UI/UX (if applicable)
- [ ] Responsive on mobile
- [ ] Loading states handled
- [ ] Error states displayed

## Documentation
- [ ] Comments for complex logic
- [ ] README updated (if needed)
