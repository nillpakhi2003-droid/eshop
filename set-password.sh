#!/bin/bash

echo "🔐 Setting PostgreSQL password to: rahman"
echo ""

# Set password for postgres user
sudo -u postgres psql << EOF
ALTER USER postgres WITH PASSWORD 'rahman';
CREATE DATABASE medusa_marketplace;
\q
EOF

echo ""
echo "✅ Password set successfully!"
echo "✅ Database 'medusa_marketplace' created"
echo ""
echo "Database URL: postgresql://postgres:rahman@localhost:5432/medusa_marketplace"
