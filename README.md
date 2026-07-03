# 🚀 Pryde - Modern Courier & Package Delivery Application

Pryde is a state-of-the-art, mobile-first courier booking and delivery ecosystem designed for seamless door-to-door parcel delivery. Built using **Next.js 15 (Turbopack & App Router)**, **TypeScript**, **Tailwind CSS v4**, **Prisma ORM**, **PostgreSQL**, and **Supabase**, Pryde offers a premium, high-fidelity experience for customers, delivery partners (drivers), and administrators alike.

---

## 🌟 Key Features

### 📦 Customer Booking Flow
- **Interactive Multi-Step Checkout**: Optimized form components spanning package type selection, contents, weight-brackets, declared value assessment, and delivery packaging (e.g. envelope cover options).
- **Google Maps & Location Services**: Google Maps integration featuring address autocompletion and a native "Choose on Map" picker popup.
- **Service Availability Check**: Automatic location zoning and pincode restrictions (e.g., service alerts for unserviceable zones/pincodes).
- **Flexible Scheduling**: Instant same-day courier dispatch or custom scheduling for future dates/time windows.
- **Promo Codes**: Integration of discount codes in the checkout process to reward loyalty.
- **Prohibited Items Verification**: Live warning checklist ensuring safety before order finalization.

### 🚴 Driver & Delivery Partner Portal
- **Partner Registration Flow**: Seamless onboarding flow for riders to apply and join the delivery team.
- **Dynamic Order Acceptance & Tracking**: Map integrations and tracking coordinates guiding riders through pickup and drop activities.
- **Cash-on-Delivery (COD) Collections**: Secure tracking of cash payments collected from sender or receiver.
- **Earnings Analytics Panel**: Driver dashboard representing dynamic earnings calculations, metrics, and collection statuses.

### 🛡️ Admin Management Console
- **Overview Dashboard**: High-fidelity charts showing revenue trends, completed orders, pending assignments, and registered user growth.
- **Role Management**: Complete administrative control over customers and delivery partners.
- **Cash Reconciliation System**: Specialized module to reconcile cash collected by drivers, tracking cash transfer status from `held_by_driver` to `transferred_to_admin`.
- **System Logs & Notifications**: In-app notifications alerting administrators to real-time events.

### 🔒 Security & Integrations
- **OTP Delivery Confirmation**: Secured deliveries utilizing mobile OTP verification sent to clients.
- **Secure Authentication**: Type-safe token verification using JSON Web Tokens (JWT) and Supabase database authentication.
- **Razorpay Online Payments**: Built-in payments flow supporting immediate checkout via Razorpay Payment Gateway.
- **PDF Invoice Generation**: Client-side invoice rendering using `@react-pdf/renderer` and HTML canvas layouts.

---

## 🛠️ Tech Stack

### Frontend & UI
* **Framework**: Next.js 15.3.8 (with Turbopack support)
* **Library**: React 19
* **Styles**: Tailwind CSS v4, styled-components
* **Animations**: framer-motion
* **Icons**: lucide-react
* **State Management**: zustand
* **Invoice Generation**: `@react-pdf/renderer`, `html2canvas`, `jspdf`, `qrcode`

### Backend, Database & Infrastructure
* **ORM**: Prisma ORM v6.16.2
* **Database**: PostgreSQL (configured for Supabase / Raw SQL fallback)
* **Auth**: JSON Web Tokens (`jose` / `jsonwebtoken` / `bcryptjs`)
* **Third-Party APIs**: Razorpay API, Google Maps Platform (Maps, Places Autocomplete), Fast2SMS, Pay4SMS

---

## 📁 Project Architecture

```bash
src/
 ├── app/                      # Next.js App Router Pages & APIs
 │    ├── about/               # About page
 │    ├── admin/               # Admin dashboard & control pages
 │    ├── api/                 # API endpoint routers (admin, auth, Razorpay, SMS, tracking)
 │    ├── business-delivery/   # B2B delivery flow
 │    ├── components/          # Shared global React components
 │    ├── context/             # Global contexts
 │    ├── delivery-details/    # Address and schedule selector
 │    ├── delivery-partner/    # Rider/Driver actions, listings, & earnings
 │    ├── join-delivery-partner/ # Rider onboarding form
 │    ├── login/               # Portal login components
 │    ├── order-details/       # Booking stepper components (payment, pricing, package details)
 │    ├── store/               # Zustand global state modules
 │    ├── track-order/         # Live order status tracking page
 │    ├── user-login/          # Customer auth views
 │    └── your-orders/         # Customer order history
 ├── components/               # UI Component templates (sheets, maps, notifications)
 ├── hooks/                    # Reusable React hooks (feature flags, responsive design checks)
 ├── lib/                      # DB initializers (Prisma client & Supabase adapters)
 ├── services/                 # Clientside API handlers (axios)
 ├── utils/                    # Shared validation helpers & pricing formulas
 └── styles/                   # Global CSS styles
prisma/
 ├── schema.prisma             # PostgreSQL schema definition
 └── seed.ts                   # Initial zones, pincodes, and demo riders seeder
```

---

## ⚙️ Environment Variables Setup

Create a `.env` file in the root directory. Below are the key environment configurations required:

| Environment Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string (compatible with Supabase PG poolers). |
| `NEXT_PUBLIC_GOOGLE_MAP_API_KEY` | Google Maps Platform API key (requires Places API, Maps JS, and Geocoding). |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL for authentication database mappings. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous token for public queries. |
| `NEXT_PUBLIC_SUPABASE_SERVICE_KEY` | Supabase service role key for system-level actions. |
| `NEXT_PUBLIC_DEV_MODE` | Set to `true` to bypass OTP delivery/verification endpoints in dev. |
| `NEXT_PUBLIC_PAY4SMS_API_KEY` | API Token for Pay4SMS service for sending order alerts. |
| `NEXT_PUBLIC_FAST2SMS_API_KEY` | Authorization key for Fast2SMS OTP verification flow. |
| `NEXT_PUBLIC_RZP_KEY` | Razorpay checkout public key. |
| `NEXT_PUBLIC_RZP_SECRET` | Razorpay merchant API secret key. |
| `NEXT_PUBLIC_JWT_SECRET` | String token used to sign local driver/admin JWT payloads. |
| `NEXT_PUBLIC_FEATURE_UI_UPGRADE` | Feature flag toggling experimental UI upgrades. |

---

## 🚀 Getting Started

### 1. Installation
Clone the repository and install all project dependencies:
```bash
git clone <your-repository-url>
cd pryde
npm install
```

### 2. Database Synchronization & Seeding
Pryde uses Prisma ORM. Synchronize the Postgres schema and load the initial zones, pincodes, and test accounts:

```bash
# Generate type-safe Prisma client
npx prisma generate

# Apply migrations to database
npx prisma migrate dev

# Seed default database data (admin account, zones, and partners)
npx prisma db seed
```

### 3. Running the App
Start the Next.js development server using Turbopack:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the application.

---

## 🏗️ Operational Workflows

### 🛡️ Access Roles Matrix

| Role | Access Level | Responsibilities |
| :--- | :--- | :--- |
| **User** | Portal Checkout | Booking deliveries, tracking, payment processing. |
| **Delivery Partner** | Rider Dashboard | Accepting orders, pickup/drop, updating statuses, collecting cash, viewing earnings. |
| **Admin** | Console Panel | Assigning drivers to zones, user/partner authorization, auditing revenue & cash collections. |

### 💵 Cash-on-Delivery (COD) Reconciliation Lifecycle
Pryde tracks cash collection with structured transaction models:
1. **Pickup/Delivery payment**: Driver collects cash and inputs it into the system. Order amount is mapped to a `CashTransaction` entry.
2. **Held by Driver**: The transaction status is set to `held_by_driver`.
3. **Admin Reconciliation**: Driver transfers cash to the admin office.
4. **Transferred to Admin**: Admin verifies the cash amount and updates the status to `transferred_to_admin`, resolving the driver's pending cash balance.

---

## 🧪 Testing & Linting

Verify formatting, lint rules, and unit tests:
```bash
# Run unit tests (e.g. driver earnings mathematics)
npm test

# Run ESLint validation
npm run lint

# Automatically fix lint issues
npm run lint:fix

# Run Prettier code formatting check
npm run format
```

---

## 📦 Production Builds

To compile and launch the production-ready build:
```bash
# Build production bundle
npm run build

# Start production server
npm run start
```

---

## 📝 License

Private Project — All Rights Reserved. Built by Vine.
