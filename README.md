# 🍽 The Jewels Kitchen — Premium Kenyan Catering Web App

> "Food is our love language."

A modern, fully responsive React web application for **The Jewels Kitchen** — Nairobi's premier catering and food delivery company.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment variables
cp .env.example .env
# Edit .env with your Supabase credentials

# 3. Setup Supabase database
# Go to https://supabase.com → Dashboard → SQL Editor
# Paste and run: sql/schema.sql

# 4. Start development server
npm run dev
```

Opens at **http://localhost:5173**

---

## 📦 Features

| Feature | Status |
|---------|--------|
| 8-page responsive website | ✅ |
| Real Jewels Kitchen photos | ✅ |
| Logo in navbar + footer | ✅ |
| Shopping cart with localStorage | ✅ |
| Cart page with checkout flow | ✅ |
| Add to Cart → redirect to cart | ✅ |
| Supabase backend integration | ✅ |
| Catering booking form | ✅ |
| Contact form | ✅ |
| Gallery with lightbox | ✅ |
| Collapsible services | ✅ |
| Mobile hamburger menu | ✅ |
| Scroll reveal animations | ✅ |
| WhatsApp float button | ✅ |
| Fully responsive (mobile-first) | ✅ |

---

## 📁 Project Structure

```
jewels-kitchen/
├── public/
│   └── images/               # All brand images + logo
│       ├── logo.png           # Official Jewels Kitchen logo
│       ├── hero-team.jpg      # Hero section team photo
│       ├── buffet-spread.jpg
│       ├── chapati-beef.jpg
│       └── ... (11 images)
├── sql/
│   └── schema.sql             # Complete Supabase SQL schema
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Logo + cart badge + hamburger
│   │   ├── Footer.jsx         # Logo + responsive grid
│   │   └── WhatsAppFloat.jsx
│   ├── context/
│   │   └── CartContext.jsx    # Global cart state + localStorage
│   ├── data/
│   │   └── index.js           # All meals, packages, testimonials
│   ├── layouts/
│   │   └── MainLayout.jsx     # Scroll reveal + route scroll-top
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Catering.jsx       # Collapsible service cards
│   │   ├── Delivery.jsx       # Fully responsive delivery page
│   │   ├── Packages.jsx
│   │   ├── Menu.jsx           # Add to Cart → /cart
│   │   ├── Gallery.jsx        # Lightbox + Team placeholders
│   │   ├── About.jsx          # Darius Nyambu review
│   │   ├── Contact.jsx        # Fully responsive booking form
│   │   └── Cart.jsx           # Full cart + checkout
│   ├── supabase/
│   │   ├── client.js          # Supabase client
│   │   └── api.js             # API functions
│   ├── App.jsx                # Routes + CartProvider
│   ├── main.jsx
│   └── index.css              # Brand CSS + animations
├── .env.example
├── package.json
└── vite.config.js
```

---

## 🎨 Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Brand Red | `#E8392E` | Buttons, accents, CTAs (sampled from team shirt) |
| Deep Red | `#BF2219` | Gradients, hover states |
| Black | `#0A0A0A` | Headings, dark sections |
| White | `#FFFFFF` | Background, text on dark |
| Gold | `#C9A84C` | Testimonial stars, taglines |

---

## 🗄️ Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor → New Query**
3. Paste the entire contents of `sql/schema.sql`
4. Click **Run**
5. Copy your **Project URL** and **Anon Key** from Settings → API
6. Paste into `.env`

### Tables Created
- `menu_items` — Food catalog
- `cart_items` — Session-based cart persistence
- `orders` — Customer orders
- `order_items` — Line items per order
- `catering_bookings` — Event catering requests
- `contact_messages` — Contact form submissions

---

## 📞 Business Contact

**Phone / WhatsApp:** 0717 569672
**Coverage:** Nairobi & Surrounding Areas
**Hours:** Mon–Sun, 7:00 AM – 9:00 PM

---

## 🔧 Build for Production

```bash
npm run build
```

Deploy `dist/` folder to **Vercel**, **Netlify**, or any static host.

---

*© 2024 The Jewels Kitchen. A Taste To Remember.*
