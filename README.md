# DeliveryHub - Local Delivery Platform

A modern full-stack web application for ordering groceries, food, and items from local stores with real-time delivery tracking for the South C Five Star Road to South B delivery zone.

## 🚀 Features

- **User Authentication**: Secure signup and login with JWT
- **Store Browsing**: Browse multiple local stores by category
- **Product Catalog**: View products from different stores with pricing and availability
- **Shopping Cart**: Add products to cart with quantity management
- **Checkout**: Process orders with delivery address
- **Order Tracking**: Real-time order status updates
- **Payment Integration**: Support for Stripe and M-Pesa payments
- **Vendor Management**: Stores can manage their inventory and orders
- **Reviews & Ratings**: Customer reviews and store ratings

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, Next.js API Routes
- **Database**: MongoDB
- **Authentication**: JWT + bcryptjs
- **Payments**: Stripe & M-Pesa
- **Real-time**: Socket.io (for future order tracking)

## 👨‍💻 Developer

Developed by **Benson Maina**

## 📁 Project Structure

```
opus/
├── app/                      # Next.js app directory
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── stores/         # Store endpoints
│   │   ├── products/       # Product endpoints
│   │   └── orders/         # Order endpoints
│   ├── auth/               # Auth pages (login, register)
│   ├── stores/             # Store listing and details
│   ├── cart/               # Shopping cart
│   └── layout.tsx          # Root layout
├── src/
│   ├── components/         # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── StoreCard.tsx
│   │   └── ProductCard.tsx
│   ├── lib/
│   │   ├── db.ts          # MongoDB connection
│   │   ├── auth.ts        # Authentication utilities
│   │   └── api.ts         # API response helpers
│   ├── models/            # MongoDB schemas
│   │   ├── User.ts
│   │   ├── Store.ts
│   │   ├── Product.ts
│   │   └── Order.ts
│   ├── types/             # TypeScript types
│   │   └── index.ts
│   └── api/               # API utilities
├── styles/                # Global CSS
├── public/                # Static assets
└── config/                # Configuration files
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- MongoDB instance running locally or MongoDB Atlas
- Stripe account (for payment integration)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd opus
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and fill in:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A random secret for JWT signing
   - `STRIPE_PUBLIC_KEY`: Your Stripe public key
   - `STRIPE_SECRET_KEY`: Your Stripe secret key

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Stores
- `GET /api/stores` - Get all active stores
- `GET /api/stores/:id` - Get store details

### Products
- `GET /api/products` - Get all products (optionally filtered by storeId)

### Orders
- `POST /api/orders` - Create a new order (requires auth)
- `GET /api/orders` - Get user's orders (requires auth)

## 🎨 UI Components

### Header
Navigation with logo, menu links, and login button

### Footer
Footer with company info, quick links, and contact

### StoreCard
Display store information with rating and delivery time

### ProductCard
Display product with pricing and add to cart button

## 🔐 Authentication

The app uses JWT tokens stored in localStorage. Protected API endpoints require the `Authorization: Bearer <token>` header.

## 🛒 Shopping Flow

1. Browse stores by category
2. View store details and products
3. Add products to cart
4. Review cart and proceed to checkout
5. Enter delivery address and payment method
6. Complete payment
7. Track order in real-time

## 🌐 Delivery Zone

Currently serving: **South C Five Star Road to South B**

## 📝 Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/deliveryhub
JWT_SECRET=your-super-secret-key
NEXT_PUBLIC_API_URL=http://localhost:3000/api
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
NODE_ENV=development
```

## 📦 Dependencies

- **next**: React framework
- **react**: UI library
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT authentication
- **bcryptjs**: Password hashing
- **stripe**: Payment processing
- **axios**: HTTP client
- **socket.io-client**: Real-time updates
- **tailwindcss**: CSS framework

## 🧪 Testing

```bash
npm run test
```

## 🏗️ Building for Production

```bash
npm run build
npm run start
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Create a feature branch
2. Make your changes
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📧 Support

For support, email support@deliveryhub.com or open an issue in the repository.

---

**Delivery Zone**: South C Five Star Road → South B  
**Launch Date**: May 2026  
**Version**: 1.0.0
