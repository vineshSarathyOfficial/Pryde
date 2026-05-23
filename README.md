# Pryde

Modern courier & package delivery application built with Next.js, Tailwind CSS, Prisma, and TypeScript.

---

# Features

- Mobile-first courier booking flow
- Pickup & drop location selection
- Google Maps integration
- Address autocomplete
- Choose on map support
- Package category selection
- Premium package flow
- OTP-enabled delivery confirmation
- Delivery scheduling
- Envelope cover options
- Promo code selection flow
- Responsive mobile UI
- Modern bottom sheet modals
- Prisma database integration
- Type-safe codebase using TypeScript

---

# Tech Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide Icons

## Backend / Database

- Prisma ORM
- PostgreSQL / MySQL (configurable)

## Maps & Location

- Google Maps API
- Google Places Autocomplete API

---

# Project Structure

```bash
src/
 ├── app/
 ├── components/
 ├── lib/
 ├── hooks/
 ├── utils/
 ├── services/
 └── styles/

prisma/
public/
```

---

# Getting Started

## 1. Clone Repository

```bash
git clone <your-repository-url>
cd pryde
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Setup Environment Variables

Create a `.env` file in the root directory.

Example:

```env
DATABASE_URL="your_database_url"
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your_google_maps_key"
```

---

# Prisma Setup

## Generate Prisma Client

```bash
npx prisma generate
```

## Run Migrations

```bash
npx prisma migrate dev
```

---

# Running the App

## Development

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

---

## Production Build

```bash
npm run build
```

## Start Production Server

```bash
npm run start
```

---

# ESLint & Formatting

## Run ESLint

```bash
npm run lint
```

## Run Prettier

```bash
npm run format
```

---

# Recommended VS Code Extensions

- ESLint
- Prettier
- Tailwind CSS IntelliSense

---

# Mobile UI Notes

- Uses `100dvh` for better mobile viewport handling
- Mobile-first responsive design
- Optimized bottom-sheet modals
- Fixed CTA layouts
- Compact delivery flow screens

---

# Scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint .",
  "format": "prettier . --write --ignore-unknown"
}
```

---

# Deployment

Recommended platforms:

- Vercel
- Railway
- VPS (Production)

---

# Environment Variables

| Variable                        | Description                |
| ------------------------------- | -------------------------- |
| DATABASE_URL                    | Prisma database connection |
| NEXT_PUBLIC_GOOGLE_MAPS_API_KEY | Google Maps API key        |

---

# Future Improvements

- Real-time rider tracking
- Payment gateway integration
- Admin dashboard
- Rider application
- Push notifications
- Delivery history
- Wallet system
- Referral system

---

# License

Private Project — All Rights Reserved.

---

# Author

Built by Vine.
