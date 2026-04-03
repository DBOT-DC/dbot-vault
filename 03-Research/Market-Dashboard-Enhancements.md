# Market Intelligence Dashboard - Enhancement Research

**Date:** March 16, 2026

## Current State

| Feature | Status |
|---------|--------|
| Market Overview | ✅ Working |
| Crypto prices | ✅ Working |
| GitHub trending | ✅ Working |
| AI & Tech Trends | ❌ Broken (SearXNG) |

---

## Proposed Enhancements

### 1. GitHub Trending - Sorting Options

**Add:**
- Daily trending
- Weekly trending  
- Monthly trending
- Programming language filter
- Spoken language filter

**API:** GitHub trending page: https://github.com/trending

---

### 2. ProductHunt Integration

**Options:**
| Source | Type | Cost |
|--------|------|------|
| RSS Feed | Free | Free |
| Product Hunt API | Official | Freemium |
|第三方 Scraper | API | $ |

**Recommended:** RSS Feed (free, no auth needed)

---

### 3. Professional Crypto Charts

**Open Source Options:**

| Library | Stars | License | Features |
|---------|-------|---------|----------|
| **TradingView Lightweight Charts** | 12K+ | Apache 2.0 | Professional, mobile-friendly |
| **Recharts** | 22K+ | MIT | React-based, customizable |
| **Chart.js** | 64K+ | MIT | Simple, widely used |
| **ApexCharts** | 14K+ | MIT | React support, animations |
| **D3.js** | 110K+ | ISC | Full customization |

**Recommended:** TradingView Lightweight Charts (professional, free, lightweight)

---

### 4. Crypto Lookup - Full Search

**API:** CoinGecko API (Free tier)
- 10,000+ coins
- Price, market cap, volume
- Historical data
- No API key needed for basic

**Add:**
- Search any cryptocurrency
- Detailed coin pages
- Price charts
- Market stats

---

### 5. News & Additional Feeds

| Source | API | Cost |
|--------|-----|------|
| CryptoPanic | api.cryptopanic.com | Free tier |
| CoinGecko News | docs.coingecko.com | Free |
| CryptoCompare News | cryptocompare.com | Free tier |
| Bing News Search | Azure | Free tier |

---

## Recommended Tech Stack

| Feature | Solution |
|---------|----------|
| Charts | TradingView Lightweight Charts |
| Crypto Data | CoinGecko API (free) |
| GitHub Trending | GitHub trending page + filters |
| News | CoinGecko News + CryptoPanic |
| Product Hunt | RSS feed |

---

## Implementation Plan

### Phase 1: GitHub Trending Enhancements
- [ ] Add daily/weekly/monthly filter
- [ ] Add language filters
- [ ] Add "Load More" pagination

### Phase 2: Crypto Charts
- [ ] Integrate TradingView Lightweight Charts
- [ ] Add price history charts
- [ ] Add candlestick charts

### Phase 3: Crypto Search
- [ ] Add coin search functionality
- [ ] Create coin detail pages
- [ ] Add trending coins section

### Phase 4: News & Feeds
- [ ] Integrate CoinGecko news
- [ ] Add Product Hunt RSS
- [ ] Create news aggregation

---

## Sources

- [CoinGecko API](https://docs.coingecko.com/)
- [TradingView Lightweight Charts](https://www.tradingview.com/free-charting-libraries/)
- [GitHub Trending](https://github.com/trending)
- [Public APIs List](https://github.com/public-apis/public-apis)

## Research Methods
- ✅ SearXNG web search
- ✅ API documentation review
