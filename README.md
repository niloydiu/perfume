# 🌟 Luxe Perfumes - E-Commerce Platform

A full-stack luxury perfume e-commerce website built with modern technologies for selling authentic designer perfumes and premium decants.

## ✨ Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Express.js, TypeScript, MongoDB
- **Payment**: Stripe Integration
- **Authentication**: JWT-based auth
- **Icons**: Lucide React

## 🎯 Features

### Core Functionality

- 🛍️ **Product Catalog** - Browse authentic perfumes from luxury brands
- 📦 **Multiple Sizes** - Choose from 3ml, 5ml, 10ml, 15ml, 30ml, 50ml, or full bottles
- 🔍 **Advanced Filtering** - Filter by brand, gender, fragrance notes, price range, concentration
- 🛒 **Shopping Cart** - Persistent cart with size-specific pricing
- ❤️ **Wishlist** - Save favorite perfumes (authenticated users)
- ⭐ **Reviews & Ratings** - Read and write product reviews
- 💳 **Secure Checkout** - Stripe payment integration
- 📱 **Fully Responsive** - Beautiful design on all devices
- 🔐 **User Authentication** - Secure login/register system

## Project Structure

```
perfume2/
├── frontend/          # Next.js application
│   ├── src/
│   │   ├── app/      # App Router pages
│   │   ├── components/
│   │   ├── lib/      # Utilities and API client
│   │   └── types/    # TypeScript types
│   └── package.json
├── backend/           # Express.js API
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.ts
│   └── package.json
└── package.json       # Root package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- Stripe account

### Installation

1. Clone the repository:

```bash
git clone git@github.com:niloydiu/perfumo.git
cd perfume2
```

2. Install dependencies:

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
cd ..
```

3. Set up environment variables:

**Backend** (`backend/.env`):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/perfume-store
JWT_SECRET=your_jwt_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
FRONTEND_URL=http://localhost:3000
```

**Frontend** (`frontend/.env.local`):

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

4. Run the development servers:

```bash
npm run dev
```

This will start:

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Database Setup

The application uses MongoDB. Install MongoDB locally or use MongoDB Atlas (cloud).

### Local MongoDB Installation

**macOS (using Homebrew):**

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### MongoDB Atlas (Cloud)

1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string and update `MONGODB_URI` in backend/.env

## API Documentation

### Base URL: `http://localhost:5000/api`

#### Authentication

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

#### Perfumes

- `GET /perfumes` - Get all perfumes (with filters)
- `GET /perfumes/:id` - Get single perfume
- `POST /perfumes` - Create perfume (admin)
- `PUT /perfumes/:id` - Update perfume (admin)

#### Cart

- `GET /cart` - Get user cart
- `POST /cart/add` - Add item to cart
- `PUT /cart/update` - Update cart item
- `DELETE /cart/remove/:itemId` - Remove from cart

#### Wishlist

- `GET /wishlist` - Get user wishlist
- `POST /wishlist/add` - Add to wishlist
- `DELETE /wishlist/remove/:perfumeId` - Remove from wishlist

#### Reviews

- `GET /reviews/:perfumeId` - Get perfume reviews
- `POST /reviews` - Create review

#### Payment

- `POST /payment/create-checkout-session` - Create Stripe session
- `POST /payment/webhook` - Stripe webhook handler

## Deployment

### Frontend (Vercel)

```bash
cd frontend
vercel
```

### Backend (Railway/Heroku)

```bash
cd backend
# Follow platform-specific deployment guide
```

## License

MIT
