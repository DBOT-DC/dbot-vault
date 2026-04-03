# Performance Baseline Tracking

Track key performance metrics to catch regressions before they ship.

## Metrics Tracked
- Page load time
- API response times
- Build times
- Bundle sizes

## Usage
Run: `./track-metrics.sh`
Review: `metrics history` or view `metrics.json`

## Thresholds
If a metric exceeds threshold, the build/tooling will warn.
