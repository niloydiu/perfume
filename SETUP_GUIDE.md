# Perfume E-Commerce Project Setup Guide

## ✅ What's Been Created

### Project Structure

```
perfume2/
├── backend/                 # Express.js API Server
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Authentication & validation
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API endpoints
│   │   ├── types/          # TypeScript interfaces
│   │   └── server.ts       # Main server file
│   ├── .env                # Environment variables
│   └── package.json
│
├── frontend/               # Next.js 14 App
│   ├── app/               # App Router pages
│   │   ├── layout.tsx     # Root layout with Header
│   │   └── page.tsx       # Homepage
│   ├── components/        # React components
│   │   └── Header.tsx     # Navigation header
│   ├── lib/               # Utilities
│   │   └── api.ts         # API client
│   ├── types/             # TypeScript types
│   │   └── index.ts       # Shared interfaces
│   ├── .env.local         # Environment variables
│   └── package.json
│
└── package.json           # Root scripts
```

### ✨ Features Implemented

#### Backend (Express.js + MongoDB)

- ✅ User authentication (JWT)
- ✅ Perfume CRUD operations
- ✅ Shopping cart management
- ✅ Product filtering & search
- ✅ Multiple size options support
- ✅ Review system (ready for implementation)
- ✅ TypeScript throughout

#### Frontend (Next.js 14)

- ✅ Modern App Router architecture
- ✅ Responsive header with navigation
- ✅ Elegant homepage with hero section
- ✅ Feature highlights
- ✅ Category browsing (Men/Women/Unisex)
- ✅ Newsletter signup
- ✅ Tailwind CSS styling
- ✅ TypeScript support
- ✅ Lucide React icons

### 🗄️ Database Models Created

1. **User** - Authentication & profiles
2. **Perfume** - Products with multiple sizes
3. **Cart** - Shopping cart items
4. **Wishlist** - Saved items
5. **Review** - Product ratings & comments

### 🔌 API Endpoints Ready

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `GET /api/perfumes` - List all perfumes (with filters)
- `GET /api/perfumes/:id` - Get single perfume
- `GET /api/perfumes/featured` - Featured perfumes
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:itemId` - Remove from cart

## 🚀 Quick Start

### 1. Start MongoDB

Make sure MongoDB is running on your machine:

**macOS (Homebrew):**

```bash
brew services start mongodb-community
```

**Or using Docker:**

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Or use MongoDB Atlas** (cloud):

- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string
- Update `backend/.env` with your connection string

### 2. Configure Environment Variables

**Backend** (`backend/.env`):

```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/perfume-store
JWT_SECRET=your_secret_key_here_change_in_production
STRIPE_SECRET_KEY=sk_test_your_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

**Frontend** (`frontend/.env.local`):

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
```

### 3. Start Development Servers

**Option A: Start both servers together (recommended)**

```bash
cd /Users/niloy/programming/webdev/perfume2
npm run dev
```

**Option B: Start servers separately**

Terminal 1 (Backend):

```bash
cd /Users/niloy/programming/webdev/perfume2/backend
npm run dev
```

Terminal 2 (Frontend):

```bash
cd /Users/niloy/programming/webdev/perfume2/frontend
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

## 📝 Next Steps

### Immediate Tasks

1. **Add Sample Data**

   - Create seed script for initial perfumes
   - Add product images

2. **Complete Shop Page**

   - Product listing with filters
   - Search functionality
   - Pagination

3. **Individual Perfume Page**

   - Size selection
   - Add to cart
   - Reviews section

4. **Cart & Checkout**

   - Cart page
   - Stripe integration
   - Order confirmation

5. **User Authentication UI**
   - Login/Register pages
   - Protected routes
   - User dashboard

### Additional Features to Build

- [ ] Wishlist functionality
- [ ] User reviews & ratings
- [ ] Admin dashboard
- [ ] Order history
- [ ] Search with autocomplete
- [ ] Product recommendations
- [ ] Email notifications
- [ ] Payment webhook handling

## 🛠️ Development Commands

```bash
# Root level
npm run dev              # Start both frontend & backend
npm run build            # Build both projects
npm run dev:frontend     # Start frontend only
npm run dev:backend      # Start backend only

# Backend
cd backend
npm run dev             # Development with hot reload
npm run build           # Compile TypeScript
npm run start           # Production server

# Frontend
cd frontend
npm run dev             # Development server
npm run build           # Production build
npm run start           # Production server
npm run lint            # Run ESLint
```

## 📦 Installed Packages

### Backend

- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT auth
- cors - CORS middleware
- dotenv - Environment variables
- stripe - Payment processing
- express-validator - Input validation

### Frontend

- next - React framework
- react & react-dom - UI library
- typescript - Type safety
- tailwindcss - CSS framework
- lucide-react - Icon library

## 🎨 Design System

### Colors

- **Primary**: Amber/Gold (#D97706)
- **Text**: Gray-900
- **Background**: White/Gray-50
- **Accents**: Various gradients

### Fonts

- **Serif** (Headings): Playfair Display
- **Sans** (Body): Inter

## 🔒 Security Notes

- JWT secret should be changed in production
- Use HTTPS in production
- Validate all user inputs
- Implement rate limiting
- Use environment variables for sensitive data

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Stripe API Docs](https://stripe.com/docs/api)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🐛 Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access (if using Atlas)

### Port Already in Use

```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9  # Backend
lsof -ti:3000 | xargs kill -9  # Frontend
```

### TypeScript Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📫 Need Help?

- Check the README.md files in each directory
- Review API endpoints in backend/src/routes/
- Examine types in types/index.ts for data structures

---

**Happy Coding! 🚀**
