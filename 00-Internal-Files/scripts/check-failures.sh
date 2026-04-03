#!/bin/bash
# Check services and exit 0 if all OK, 1 if any fail
PORTS=(3848 3851 3855 3857 3861 3862 3870)
for port in "${PORTS[@]}"; do
    code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 3 http://localhost:$port 2>/dev/null)
    [ "$code" != "200" ] && echo "FAIL port $port" && exit 1
done
echo "All services OK"
exit 0
