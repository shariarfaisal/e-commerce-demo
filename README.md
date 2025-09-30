# E-Shop - E-commerce Demo Application

A modern, full-featured e-commerce application built with Next.js 15, TypeScript, and Chakra UI V3. This demo project showcases best practices for building production-ready online shopping platforms with external API integration, mobile-responsive design, and comprehensive testing.

## Features

- **Product Catalog**: Browse products from multiple categories (electronics, jewelry, men's & women's clothing)
- **Product Details**: View detailed product information with ratings and reviews
- **Shopping Cart**: Add, remove, and manage items in your cart
- **Real-time Weather Integration**: Displays current weather conditions on dashboard using OpenWeatherMap API
- **External REST API Integration**: Products fetched from FakeStore API
- **User Profile Management**: View and manage customer information
- **Customizable Settings**: Personalize preferences including theme, notifications, and favorite categories
- **Mobile-Responsive Design**: Fully responsive layouts using Chakra UI's responsive props
- **SEO Optimized**: All pages include proper meta tags, Open Graph, and Twitter Card data
- **Comprehensive Testing**: Unit tests for services, utilities, components, and pages
- **TypeScript**: Fully typed for better developer experience and code quality

## Tech Stack

- **Framework**: Next.js 15 (App Router with React 19)
- **Language**: TypeScript
- **UI Library**: Chakra UI V3
- **Testing**: Jest + React Testing Library
- **APIs**: FakeStore API (products) + OpenWeatherMap API (weather)
- **HTTP Client**: Native fetch API

## Project Structure

```
demo-project/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── dashboard/         # Dashboard page with featured products
│   │   ├── products/          # Product listing page
│   │   │   └── [id]/         # Dynamic product detail page
│   │   ├── cart/              # Shopping cart page
│   │   ├── profile/           # Customer profile page
│   │   ├── settings/          # Settings page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable UI components
│   │   ├── Navigation.tsx     # Navigation bar
│   │   ├── WeatherWidget.tsx  # Weather display
│   │   ├── ProductCard.tsx    # Product card component
│   │   ├── CartItem.tsx       # Cart item component
│   │   └── providers.tsx      # Chakra UI provider
│   ├── services/              # API integration
│   │   ├── weatherService.ts  # Weather API calls
│   │   └── productService.ts  # Product API calls
│   ├── types/                 # TypeScript interfaces
│   │   └── index.ts           # Type definitions
│   ├── utils/                 # Helper functions
│   │   ├── constants.ts       # App constants
│   │   ├── formatters.ts      # Formatting utilities
│   │   └── cartUtils.ts       # Shopping cart utilities
│   └── __tests__/             # Test files
│       ├── components/        # Component tests
│       ├── services/          # Service tests
│       └── utils/             # Utility tests
├── public/                    # Static assets
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── jest.config.ts             # Jest config
└── next.config.ts             # Next.js config
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd demo-prject
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Set up API keys:
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and add your Weather API key:
   - Get a Weather API key from: https://openweathermap.org/api

   **Note**: Product data from FakeStore API doesn't require an API key.

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Pages

### Home (`/`)
- Landing page with feature highlights
- Links to product catalog and dashboard
- SEO optimized with proper meta tags

### Dashboard (`/dashboard`)
- Personalized welcome message
- Current weather for user's location
- Featured products from various categories
- Quick access to all products

### Products (`/products`)
- Complete product catalog
- Category badges
- Responsive grid layout
- SEO optimized with keywords

### Product Detail (`/products/[id]`)
- Detailed product information
- Product images, price, and ratings
- Add to cart functionality
- Dynamic meta tags for social sharing

### Shopping Cart (`/cart`)
- View all cart items
- Update quantities
- Remove items
- Order summary with total calculation
- Empty cart state

### Profile (`/profile`)
- View customer profile information
- Display avatar, email, location
- Show user preferences and favorite categories

### Settings (`/settings`)
- Manage notification preferences
- Toggle theme (light/dark)
- Select favorite product categories
- Save settings functionality

## API Integration

### Product Service (FakeStore API)
- Fetches products from https://fakestoreapi.com
- No API key required
- Supports:
  - Get all products
  - Get product by ID
  - Get products by category
  - Get all categories
- Caching: 1 hour

### Weather Service (OpenWeatherMap)
- Fetches weather data from OpenWeatherMap API
- Falls back to mock data if no API key is provided
- Returns structured weather data with temperature, humidity, wind speed
- Caching: 10 minutes

## Testing

The project includes comprehensive unit tests:

- **Service Tests**: Test API integration logic (products, weather)
- **Utility Tests**: Test helper functions (formatters, cart utilities)
- **Component Tests**: Test React components with mocked data
- **Page Tests**: Test page rendering and functionality

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## SEO Optimization

All pages include:
- Proper title tags
- Meta descriptions
- Open Graph tags for social sharing
- Twitter Card tags
- Keywords (where applicable)
- Semantic HTML structure
- Dynamic meta tags for product pages

## Mobile Responsiveness

The application is fully responsive using Chakra UI's responsive props:
- Mobile-first design approach
- Responsive navigation with mobile menu
- Flexible grid layouts for products
- Touch-friendly interactive elements
- Optimized for all screen sizes

## E-commerce Features

### Product Management
- Product catalog with filtering by category
- Product detail pages with comprehensive information
- Product ratings and reviews display
- High-quality product images

### Shopping Cart
- Add products to cart
- Update item quantities
- Remove items from cart
- Persistent cart state (client-side)
- Real-time total calculation

### User Experience
- Fast page loading with Next.js App Router
- Smooth transitions and hover effects
- Loading states for async operations
- Empty states for cart and products
- Responsive design for mobile shopping

## Environment Variables

Create a `.env.local` file for API keys (optional):

```env
NEXT_PUBLIC_WEATHER_API_KEY=your_weather_api_key
```

Note: Weather will use mock data if no API key is provided. FakeStore API doesn't require authentication.

## Contributing

This is a demo project for showcasing purposes. Feel free to fork and modify as needed.

## License

ISC

## Author

Demo Project - E-commerce Application