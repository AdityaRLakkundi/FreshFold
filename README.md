# Freshfold — Smart Laundry System (Premium Frontend)

> **College Mini-Project Demonstration**  
> **Brand Name:** Freshfold  
> **Tagline:** *"Laundry Day, Made Effortless."*  
> **Platform Category:** Smart Laundry Booking & Apartment Garment Care Management

---

## 🌟 Executive Summary

**Freshfold** is a modern, responsive web application engineered to solve the real-world friction of laundry and dry-cleaning services for apartment communities, residential societies, and independent households. 

It introduces three differentiating innovations:
1. **Digital Garment Passport™:** Pre-collection item logging with counts, pre-existing condition notes, and intake inspection sign-offs to eliminate garment loss or damage disputes.
2. **Apartment-Aware Booking & Routing:** Tower- and flat-specific collection routes, grouped electric van scheduling, and automatic 10% community rebates.
3. **Multi-Role Operations Platform:** Dedicated portals for **Customers**, **Laundry Staff**, **Apartment Management (RWA)**, and **Operations Admin**, interconnected through a live synchronized state.

---

## 🎨 Design System & Visual Identity

- **Primary Deep Navy:** `#172B3A`
- **Soft Background White:** `#FAFCFB`
- **Secondary Mint:** `#DDF5E9`
- **Accent Emerald:** `#42B895`
- **Main Text Charcoal:** `#263238`
- **Muted Gray:** `#6B7280`
- **Typography:** *Poppins* (Headings) & *Inter* (Body)
- **Styling Standards:** Generous whitespace, rounded cards, subtle shadows, consistent icons via `lucide-react`, accessible color contrast, and smooth micro-interactions.

---

## 🚀 Key Features Implemented

### 1. Public Website Experience
- **Home Page:**
  - Sticky navigation with mobile drawer and quick role-access indicator.
  - Hero banner with tagline, trust badges, and floating live route cards.
  - Interactive Service Cards (Wash & Fold, Wash & Steam Iron, Steam Pressing, Eco Dry Cleaning, Household & Linens, Express 6-Hour).
  - 3-Step "How It Works" visual timeline.
  - Transparent pricing teaser with sample unit rates.
  - Apartment laundry synergy section.
  - Resident testimonial cards (marked with prototype evaluation disclaimers).
  - Expandable FAQs accordion and comprehensive footer.
- **Services Catalog (`/services`):** Detailed breakdown, fabric suitability, min-order requirements, and instant booking triggers.
- **Pricing & Calculator (`/pricing`):** Dynamic interactive estimator with weight (kg) and piece sliders, apartment 10% rebate toggle, and monthly subscription plans.
- **About Us (`/about`):** Mission, zero-discharge water recycling methodology (saving 8.5L water/kg), and EV fleet logistics.
- **Contact Us (`/contact`):** Direct channels, society partnership inquiry form, and instant callback feedback simulator.
- **Help Center (`/faq`):** Searchable categorized FAQs.
- **Authentication (`/login` & `/register`):**
  - **1-Click Prototype Role Switcher:** Instantly evaluate as **Customer (Priya Sharma)**, **Staff (Ramesh Kumar)**, **Apartment Manager (Sunil Mehta)**, or **Admin**!
  - Dual registration mode for Apartment Residents vs Independent Households.

---

### 2. Customer Portal (`/customer`)
- **Customer Dashboard:** Personalized greeting, active in-facility orders, live status badge, next scheduled pickup countdown, and quick statistics.
- **6-Step Booking Stepper (`/customer/book`):**
  1. *Location Selection:* Apartment Society, Tower, and Flat selector vs. Residential Street Address.
  2. *Service Care Choice:* Wash & Fold, Steam Press, Dry Cleaning, Linens, plus Express 6-Hour rush option.
  3. *Digital Garment Passport Builder:* Add individual items, colors, pre-existing stains, and care handling instructions.
  4. *Slot Scheduling:* Grouped morning/evening apartment slots or regular home slots.
  5. *Review & Smart Estimate:* Transparent breakdown (subtotal, 10% community rebate, tax, total) and workload-based return estimate.
  6. *Confirmation:* Order reference generation, instant tracking link, and printable receipt.
- **My Orders (`/customer/orders`):** Filter by Active or Delivered, search by ID, live status badges, and quick link to live progression.
- **Live Order Progression Tracker (`/customer/orders/:id`):** 6-step visual timeline:
  `Booked` → `Pickup Scheduled` → `Collected` → `Processing` → `Ready for Delivery` → `Delivered`.
  Displays assigned field driver, direct phone action, and verified intake timestamps.
- **Digital Garment Passport (`/customer/garment-checklist`):** Itemized breakdown of garments, reported conditions, and intake officer inspection signatures.
- **Saved Addresses (`/customer/addresses`):** Add, edit, delete, and set default apartment flats and villas.
- **Community & Family Passes (`/customer/subscriptions`):** Quota tracker, rollover kg, and subscription plan switcher.
- **Tax Invoices & Receipts (`/customer/invoices`):** Downloadable, printable GST tax invoice receipt dialog.
- **Complaints & Issues (`/customer/complaints`):** Support ticket submission form with simulated image upload preview, status tracker, and resolution log.
- **Profile & Settings (`/customer/profile`):** Tailor default starch levels, hypoallergenic detergents, and notification channels.

---

### 3. Laundry Staff Console (`/staff`)
- **Staff Dashboard:** Assigned pickups, orders in processing bays, deliveries due, and vehicle status (`KA-01-MJ-9921`).
- **Assigned Pickups (`/staff/pickups`):** Route queue grouped by apartment towers, resident phone link, and **Weigh & Collect** modal with hanging scale verification.
- **Assigned Deliveries (`/staff/deliveries`):** Delivery queue, resident details, collectible balance, and **Handover Sign-off** with OTP simulation.
- **Order Processing Console (`/staff/processing`):** Advance orders through operational stages:
  `Collected` → `Received at facility` → `Washing` → `Drying` → `Ironing and Folding` → `Ready for delivery` → `Delivered`.
- **Intake Inspection Desk (`/staff/inspection`):** Piece verification desk to inspect physical garments against customer passport, log stains/damage, and seal the passport.
- **Task History (`/staff/history`):** Complete operational log with timestamps.

---

### 4. Apartment Management Portal (`/management`)
- **Community Dashboard:** Registered building KPIs, enrolled flats count, active community orders, and water savings.
- **Privacy Notice Guard:** Built-in guarantee that personal garment items and resident payment information are strictly redacted from RWA views.
- **Buildings & Flats (`/management/flats`):** Tower breakdown (Tower A, B, C, D), enrolled resident percentages, and collection schedules.
- **Community Orders (`/management/orders`):** Privacy-safe order monitor displaying flat numbers, scheduled batch slots, and status without exposing garment contents.
- **Grouped Pickup Scheduler (`/management/scheduler`):** Consolidate morning and evening collection rounds with batch progress bars and exportable route manifests.
- **Service Announcements (`/management/announcements`):** Publish building bulletins (Monsoon deep cleaning, holiday changes, EV fleet updates).
- **Complaints Overview (`/management/complaints`):** Society-wide ticket resolution SLAs and zero-liability dispute tracking.
- **Usage Reports (`/management/reports`):** Interactive **Recharts** visualizations of weekly laundry volume (kg) and service distribution.

---

### 5. Central Operations Admin (`/admin`)
- **Admin Command Center:** System-wide gross revenue, active partner societies, fleet status, and active tickets.
- **User Directory (`/admin/users`):** Manage customers, staff members, and apartment managers with role badges.
- **Service & Price Management (`/admin/services`):** Live rate editor to update per-kg rates, turnaround times, and express multipliers.
- **Staff & Fleet Management (`/admin/staff`):** Vehicle allocations, assigned geographic zones, and customer ratings.
- **Master Orders (`/admin/orders`):** Global orders table with filters, search, and manual status overrides.
- **Complaints & Compensation (`/admin/complaints`):** Investigate and resolve customer issues with closure sign-offs.
- **System Settings (`/admin/settings`):** Global parameters, eco formula constants, and 1-click demo data reset.

---

## 🛠️ Technology Stack

- **Framework:** React 19 with Vite 8
- **Styling:** Tailwind CSS v4 with custom Freshfold design tokens
- **Routing:** React Router v7 (`react-router-dom`)
- **Icons:** `lucide-react`
- **Charts:** `recharts` (BarChart, PieChart, ResponsiveContainer)
- **State Management:** React Context API (`AppContext`) with `localStorage` persistence and cross-portal synchronization
- **Fonts:** Google Fonts (*Poppins* & *Inter*)

---

## 💻 Running the Application Locally

```bash
# Clone or navigate to the project directory
cd Freshfold

# Install dependencies (already pre-installed)
npm install

# Start the Vite development server
npm run dev

# Open your browser at
http://localhost:5173/
```

To build for production:
```bash
npm run build
```
