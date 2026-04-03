# SkillForge 🛠️✨

> The premier marketplace for AI prompts and skills. Buy, sell, and discover high-quality AI prompts from talented prompt engineers worldwide.

![SkillForge Banner](https://skillforge.io/banner.png)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Discord](https://img.shields.io/discord/1234567890?style=flat&logo=discord)](https://discord.gg/skillforge)
[![Twitter](https://img.shields.io/twitter/follow/skillforge)](https://twitter.com/skillforge)

## ✨ Features

- 🛒 **Marketplace** — Browse and purchase premium AI prompts
- 💰 **Sell Prompts** — Earn money by selling your prompt creations
- 📦 **Curated Collections** — Themed bundles and featured picks
- ⭐ **Ratings & Reviews** — Community feedback system
- 🔒 **Secure Payments** — Credit card & crypto support
- 🚀 **Instant Access** — Download prompts immediately after purchase

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14, React, TypeScript, Tailwind CSS |
| **Styling** | Tailwind CSS, Framer Motion |
| **Backend** | Next.js API Routes, Server Actions |
| **Database** | PostgreSQL (via Prisma) |
| **Auth** | NextAuth.js |
| **Payments** | Stripe, Crypto (onchain) |
| **Deployment** | Vercel |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database (local or hosted)
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/skillforge/skillforge.git
   cd skillforge
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure environment variables** (see below)

5. **Run database migrations**
   ```bash
   npx prisma migrate dev
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000)

## 🔐 Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/skillforge"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# OAuth Providers (optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_ID=""
GITHUB_SECRET=""

# Stripe
STRIPE_PUBLIC_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Crypto Payments (optional)
CRYPTO_WALLET_ADDRESS="0x..."
```

## 📁 Project Structure

```
skillforge/
├── app/                    # Next.js App Router
│   ├── about/             # About page
│   ├── FAQ/               # FAQ page
│   ├── collections/       # Collections page
│   ├── browse/           # Marketplace browse
│   ├── prompt/[id]/      # Prompt detail page
│   ├── api/              # API routes
│   └── sitemap.xml/      # Sitemap generator
├── components/            # React components
│   ├── CollectionCard.tsx
│   ├── PromptCard.tsx
│   └── ...
├── lib/                   # Utility functions
├── prisma/                # Database schema
├── public/                # Static assets
└── styles/                # Global styles
```

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guide](./CONTRIBUTING.md) first.

### Quick Start

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Coding Standards

- Use TypeScript for all new code
- Follow the existing code style
- Write tests for new features
- Update documentation for any changes

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.

```
MIT License

Copyright (c) 2026 SkillForge

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copions or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🔗 Links

- 🌐 **Website:** [https://skillforge.io](https://skillforge.io)
- 📖 **Documentation:** [https://docs.skillforge.io](https://docs.skillforge.io)
- 💬 **Discord:** [https://discord.gg/skillforge](https://discord.gg/skillforge)
- 🐦 **Twitter:** [@skillforge](https://twitter.com/skillforge)
- 📧 **Contact:** hello@skillforge.io

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Prisma](https://prisma.io)
- [Stripe](https://stripe.com)
- All our amazing contributors and community!

---

<div align="center">
  Made with ❤️ by the SkillForge Team
</div>
