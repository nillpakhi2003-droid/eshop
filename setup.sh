#!/bin/bash

echo "🚀 Drishtieshop Marketplace Setup"
echo "=================================="
echo ""

# Check if PostgreSQL is running
echo "📦 Checking PostgreSQL..."
if command -v psql &> /dev/null; then
    echo "✅ PostgreSQL found"
else
    echo "❌ PostgreSQL not found. Please install it first."
    exit 1
fi

# Check if Redis is running
echo "📦 Checking Redis..."
if command -v redis-cli &> /dev/null; then
    echo "✅ Redis found"
else
    echo "❌ Redis not found. Please install it first."
    exit 1
fi

# Create database
echo ""
echo "🗄️  Creating database..."
psql -U postgres -c "CREATE DATABASE \"medusa-marketplace\";" 2>/dev/null || echo "Database already exists"

# Install dependencies
echo ""
echo "📥 Installing dependencies..."
npm install

# Generate migrations
echo ""
echo "🔧 Generating database migrations..."
npx medusa db:generate marketplace

# Run migrations
echo ""
echo "🔧 Running database migrations..."
npx medusa db:migrate

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the server, run:"
echo "  npm run dev"
echo ""
echo "The backend will be available at:"
echo "  Store API: http://localhost:9000"
echo "  Admin Panel: http://localhost:9000/app"
