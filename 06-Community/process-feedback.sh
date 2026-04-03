#!/bin/bash
# Quick feedback logging script
# Usage: ./process-feedback.sh "feedback text" [category] [sentiment]

FEEDBACK="$1"
CATEGORY="${2:-uncategorized}"
SENTIMENT="${3:-neutral}"
DATE=$(date +"%Y-%m-%d %H:%M")

if [ -z "$FEEDBACK" ]; then
    echo "Usage: process-feedback.sh \"feedback text\" [category] [sentiment]"
    exit 1
fi

# Log to inbox
cat >> ~/Documents/DBOT-Vault/06-Community/Feedback/Inbox.md << 'MARKER'
---

**[$DATE]**
- **Feedback**: $FEEDBACK
- **Category**: $CATEGORY
- **Sentiment**: $SENTIMENT
MARKER

echo "✓ Logged feedback: $FEEDBACK"
