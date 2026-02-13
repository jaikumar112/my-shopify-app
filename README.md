# My Shopify App

A Shopify app built with Remix, React, and Polaris for managing inventory and products.

## Setup

### Prerequisites
- Node.js 18+ and npm
- A Shopify Partner account
- A development store

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Add your Shopify API credentials to `.env`

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── routes/          # Page routes
│   ├── root.tsx         # App root component
│   ├── entry.client.tsx # Client entry point
│   └── entry.server.tsx # Server entry point
├── public/              # Static assets
├── remix.config.js      # Remix configuration
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## Features

- **Product Management**: View and manage products
- **Inventory Tracking**: Track product inventory
- **Dashboard**: Overview of app metrics
- **Shopify Polaris UI**: Beautiful, accessible UI components

## Learn More

- [Remix Documentation](https://remix.run)
- [Shopify App Development](https://shopify.dev/docs/apps)
- [Polaris Design System](https://polaris.shopify.com)

## Support

For help with this app, check the [Shopify Developer Docs](https://shopify.dev/docs).
