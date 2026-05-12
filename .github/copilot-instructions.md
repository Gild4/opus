# DeliveryHub - Local Delivery Platform

## Project Overview
A full-stack delivery platform for South C Five Star Road to South B area, enabling users to order groceries, food, and items from local stores with real-time tracking.

## Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, Next.js API Routes
- **Database**: MongoDB
- **Authentication**: JWT + bcrypt
- **Payments**: Stripe/M-Pesa integration
- **Real-time**: Socket.io for order tracking

## Project Structure
```
opus/
├── app/                    # Next.js app directory
├── src/
│   ├── components/        # React components
│   ├── pages/            # API routes
│   ├── lib/              # Utilities
│   ├── models/           # MongoDB schemas
│   └── types/            # TypeScript types
├── public/               # Static assets
├── styles/              # Global styles
└── config/              # Configuration files
```

## Key Features
- User registration & authentication
- Store/vendor management
- Product catalog with categories
- Shopping cart & checkout
- Real-time order tracking
- Payment processing
- Order history
- Reviews & ratings

## Setup Instructions
1. Install dependencies: `npm install`
2. Configure environment variables in `.env.local`
3. Run development server: `npm run dev`
4. Open http://localhost:3000
