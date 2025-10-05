#!/bin/bash

echo "🚀 Starting Perfume E-Commerce Application..."
echo ""

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running!"
    echo ""
    echo "Please start MongoDB first:"
    echo ""
    echo "Option 1 - If installed via Homebrew:"
    echo "  brew services start mongodb-community"
    echo ""
    echo "Option 2 - If installed manually:"
    echo "  mongod --config /usr/local/etc/mongod.conf"
    echo ""
    echo "Option 3 - Using Docker:"
    echo "  docker run -d -p 27017:27017 --name mongodb mongo:latest"
    echo ""
    echo "Option 4 - Use MongoDB Atlas (cloud):"
    echo "  1. Sign up at https://www.mongodb.com/cloud/atlas"
    echo "  2. Create a free cluster"
    echo "  3. Get your connection string"
    echo "  4. Update backend/.env with: MONGODB_URI=<your-connection-string>"
    echo ""
    read -p "Press Enter after starting MongoDB, or Ctrl+C to exit..."
fi

echo "✅ MongoDB check passed"
echo ""

# Check if .env files exist
if [ ! -f backend/.env ]; then
    echo "⚠️  backend/.env not found. Creating from example..."
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env - Please update with your values"
fi

if [ ! -f frontend/.env.local ]; then
    echo "⚠️  frontend/.env.local not found. Creating from example..."
    cp frontend/.env.local.example frontend/.env.local
    echo "✅ Created frontend/.env.local"
fi

echo ""
echo "🎉 Starting development servers..."
echo ""
echo "Frontend will be available at: http://localhost:3000"
echo "Backend will be available at: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start both servers
npm run dev
