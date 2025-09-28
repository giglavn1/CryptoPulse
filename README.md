# CryptoPulse - AI-Powered Crypto Informer

A Next.js Base Mini App that provides real-time crypto insights, portfolio tracking, and AI-powered market analysis.

## Features

- **AI-Powered News & Sentiment Analysis**: Get concise news summaries with sentiment scoring
- **Real-time Market Alerts**: Custom price and volume alerts for your favorite assets
- **Integrated Portfolio Tracking**: Monitor your crypto holdings across multiple exchanges
- **Curated Crypto Event Calendar**: Stay updated on IDOs, listings, and major events
- **AI-Powered Market Insights**: Get actionable insights from AI analysis

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via OnchainKit)
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout
- **Authentication**: OnchainKit wallet integration

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   Add your OnchainKit API key:
   ```
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/          # Reusable UI components
│   ├── AppShell.tsx    # Main layout with navigation
│   ├── MetricCard.tsx  # Dashboard metrics display
│   ├── AssetCard.tsx   # Crypto asset information
│   ├── NewsCard.tsx    # News articles with sentiment
│   └── ...
├── portfolio/          # Portfolio tracking page
├── alerts/            # Alert management page
├── news/              # News feed page
├── insights/          # AI insights page
├── theme-preview/     # Theme customization
└── globals.css        # Global styles and design tokens

lib/
├── types.ts           # TypeScript type definitions
└── utils.ts           # Utility functions

```

## Design System

The app uses a professional finance theme with:
- **Colors**: Dark navy background with gold accents (#ffd700)
- **Typography**: Clean, readable fonts with proper hierarchy
- **Components**: Glass-morphism cards with subtle animations
- **Responsive**: Mobile-first design with desktop enhancements

## Theme Support

CryptoPulse supports multiple blockchain themes:
- **Default**: Professional finance (dark navy + gold)
- **Celo**: Black background with yellow accents
- **Solana**: Purple theme with magenta accents
- **Base**: Blue theme with Base branding
- **Coinbase**: Navy theme with Coinbase blue

Visit `/theme-preview` to test different themes.

## API Integration

The app is designed to integrate with:
- **CoinGecko API**: Real-time price data and market information
- **News APIs**: Crypto news aggregation
- **AI APIs**: Sentiment analysis and market insights
- **Exchange APIs**: Portfolio data import

## Deployment

The app is optimized for deployment on Vercel or similar platforms:

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
