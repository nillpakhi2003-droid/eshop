#!/bin/bash

echo "🔧 Setting up database without password for local dev..."

# Create user without password using peer authentication
sudo -u postgres psql << EOF
-- Create database
CREATE DATABASE medusa_marketplace;

-- Grant all privileges to codespace user
GRANT ALL PRIVILEGES ON DATABASE medusa_marketplace TO codespace;

-- Connect to database and grant schema privileges
\c medusa_marketplace
GRANT ALL ON SCHEMA public TO codespace;
ALTER SCHEMA public OWNER TO codespace;

\q
EOF

echo "✅ Database created: medusa_marketplace"
echo "✅ No password needed for local development"
echo ""
echo "Database URL: postgresql://codespace@localhost:5432/medusa_marketplace"
