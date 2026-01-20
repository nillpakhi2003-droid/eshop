#!/bin/bash

echo "🚀 Quick Start - Medusa Marketplace"
echo "===================================="
echo ""

# For dev container, we'll use a simpler database setup
export DATABASE_URL="postgresql://codespace:codespace@localhost:5432/medusa_marketplace"

# Create database as current user
echo "📦 Setting up database..."
sudo -u postgres psql -c "CREATE USER codespace WITH PASSWORD 'codespace' CREATEDB;" 2>/dev/null || echo "User already exists"
sudo -u postgres psql -c "CREATE DATABASE medusa_marketplace OWNER codespace;" 2>/dev/null || echo "Database already exists"

# Update .env with correct database URL
cat > .env << EOF
DATABASE_URL=postgresql://codespace:codespace@localhost:5432/medusa_marketplace
REDIS_URL=redis://localhost:6379

JWT_SECRET=supersecret_local_dev_only
COOKIE_SECRET=supersecret_local_dev_only

STORE_CORS=http://localhost:8000,http://localhost:3000
ADMIN_CORS=http://localhost:7001,http://localhost:9000
AUTH_CORS=http://localhost:8000,http://localhost:7001,http://localhost:3000,http://localhost:9000

TELEGRAM_BOT_TOKEN=
EOF

echo "✅ Database configured!"
echo ""
echo "Next steps:"
echo "1. npm install"
echo "2. npm run db:generate"
echo "3. npm run db:migrate"
echo "4. npm run dev"
