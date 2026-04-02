# Ember Bloom Menu

A modern, elegant restaurant menu application built with Next.js 16.1.0, featuring beautiful animations, bilingual support (English/Arabic), and a sophisticated dark theme.

## Features

- 🌍 **Bilingual Support**: Full support for English and Arabic with automatic RTL layout
- 🎨 **Modern UI**: Glassmorphism effects, 3D card animations, and smooth transitions
- 🛒 **Shopping Cart**: Add items to cart and send orders via WhatsApp
- 📱 **Responsive Design**: Optimized for all devices with mobile navigation
- 🔔 **Waiter Call**: Built-in waiter calling system with table number input
- ⚡ **Next.js 16.1.0**: Latest Next.js with App Router and React 19
- 🎭 **Framer Motion**: Stunning animations and interactions
- 🎯 **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Framework**: Next.js 16.1.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Animations**: Framer Motion
- **State Management**: React Context API
- **Forms**: React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── [lang]/           # Internationalized routes
│   │   ├── layout.tsx    # Layout with language support
│   │   └── page.tsx      # Home page
│   ├── page.tsx          # Root redirect
│   └── robots.ts         # SEO configuration
├── src/
│   ├── components/       # React components
│   ├── contexts/         # React contexts (Language, Cart)
│   ├── data/            # Menu items and categories
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Utilities
│   └── styles/          # Global styles
├── middleware.ts        # i18n routing middleware
└── next.config.ts       # Next.js configuration
```

## Internationalization

The app supports English (`/en`) and Arabic (`/ar`) routes:
- Default language: Arabic
- Automatic language detection from browser
- Manual language switching via UI
- RTL support for Arabic

## Customization

### Menu Items

Edit `src/data/menuItems.ts` to customize menu items, prices, and categories.

### Theme

Customize colors and styles in `src/styles/globals.css` and `tailwind.config.ts`.

### Translations

Update translations in `src/contexts/LanguageContext.tsx`.

## License

All rights reserved.

## Credits

Built with passion using modern web technologies.
