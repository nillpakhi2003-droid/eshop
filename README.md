# 🛍️ Drishtieshop - Multi-Vendor Marketplace

A full-featured multi-vendor marketplace built with **Medusa v2** and **Next.js 14**.

## ✨ Features Implemented

### Backend (Medusa v2)
- ✅ **Custom Marketplace Module** - Isolated vendor management
- ✅ **Remote Links** - Vendor-Product, Vendor-Order, VendorAdmin-Auth  
- ✅ **Workflow Engine** - Transactional vendor onboarding & product creation
- ✅ **Order Splitting** - Automatic order distribution to vendors
- ✅ **Telegram Notifications** - Real-time order alerts
- ✅ **JWT Authentication** - Secure vendor sessions
- ✅ **Image Upload API** - Product image management
- ✅ **Input Validation** - Zod schema validation on all endpoints

### Frontend (Next.js 14)
- ✅ **Mobile-First Dashboard** - Responsive vendor interface (Shadcn UI)
- ✅ **Login Form** - Email/password with validation
- ✅ **Product Management** - Create, edit, list products with image upload
- ✅ **Form Validation** - Client-side Zod validation with error display
- ✅ **Order Management** - View and fulfill orders
- ✅ **Image Upload Component** - Drag-and-drop with preview

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start PostgreSQL and Redis
sudo service postgresql start
sudo service redis-server start

# Run migrations
npm run db:generate
npm run db:migrate

# Start development server
npm run dev
```

**Access Points:**
- Backend API: `http://localhost:9000`
- Vendor Login: `/vendor/login`
- Vendor Dashboard: `/vendor/dashboard`

---

## 📁 Key Files Created

### Backend
- `src/modules/marketplace/` - Vendor & VendorAdmin models
- `src/links/` - Remote link definitions
- `src/workflows/marketplace/` - Vendor onboarding & product creation
- `src/api/store/vendors/` - Vendor API routes
- `src/subscribers/` - Order splitting & Telegram notifications
- `src/services/telegram-notification.ts` - Telegram service

### Frontend
- `src/components/layouts/dashboard-layout.tsx` - Mobile-responsive layout
- `src/components/vendor/image-upload.tsx` - Image upload component
- `src/app/vendor/login/page.tsx` - Login form
- `src/app/vendor/products/create/page.tsx` - Product creation form
- `src/lib/validations.ts` - Zod schemas

---

## 🔐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/store/vendors/register` | Register new vendor |
| POST | `/store/vendors/login` | Login (returns JWT) |
| GET | `/store/vendors/me` | Get vendor info |
| GET | `/store/vendors/me/products` | List products |
| POST | `/store/vendors/me/products/create` | Create product |
| GET/PUT/DELETE | `/store/vendors/me/products/:id` | Manage product |
| GET | `/store/vendors/me/orders` | List orders |
| POST | `/store/vendors/me/orders/:id/fulfill` | Fulfill order |
| POST | `/store/vendors/me/upload` | Upload images |

---

## 🔔 Telegram Setup

1. Create bot: [@BotFather](https://t.me/botfather)
2. Add token to `.env`: `TELEGRAM_BOT_TOKEN=your_token`
3. Vendors receive instant order notifications

---

## 🛠️ Tech Stack

- **Backend:** Medusa v2, PostgreSQL, Redis
- **Frontend:** Next.js 14, React 18
- **UI:** Shadcn UI, Tailwind CSS
- **Validation:** Zod
- **Notifications:** Telegram Bot API

---

## 🚧 Next Steps

- [ ] Vendor registration form (frontend)
- [ ] Payment integration (Stripe Connect)
- [ ] Commission calculation & payouts
- [ ] Email notifications
- [ ] Admin approval workflow