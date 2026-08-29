# 🚖 SUMAN TRIPS — Official Travel & Cab Booking Platform

<p align="center">
  <img src="public/assets/logo.png" alt="SUMAN TRIPS Logo" width="140" />
</p>

<p align="center">
  <strong>Making Your Journey Memorable</strong><br>
  <em>Premium, Safe & Reliable Cab Service & Tour Packages in Pune and Across Maharashtra</em>
</p>

<p align="center">
  <a href="https://wa.me/919096477967"><img src="https://img.shields.io/badge/WhatsApp-24%2F7%20Support-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" /></a>
  <a href="tel:9096477967"><img src="https://img.shields.io/badge/Direct%20Call-9096477967-F59E0B?style=for-the-badge&logo=phone&logoColor=white" alt="Phone" /></a>
  <a href="https://www.instagram.com/suman_trips_7004"><img src="https://img.shields.io/badge/Instagram-@suman__trips__7004-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" /></a>
</p>

---

## 📌 About SUMAN TRIPS

**SUMAN TRIPS** is a premier travel agency and cab rental service based in **Pune, Maharashtra, India**. Managed and operated by **Vivek Parshuram Katare**, Suman Trips specializes in punctual airport pickups & drops, custom Pune Darshan sightseeing itineraries, thrilling Western Ghats waterfall tours, family vacations, corporate journeys, and outstation cab services across Maharashtra and Goa.

---

## 👨‍💻 Developer & Project Credits

This client website was designed, architected, and developed with high-performance standards by:

* **Lead Developer**: [**Tejas Musale**](https://www.linkedin.com/in/tejas-musale)
* **LinkedIn Profile**: [linkedin.com/in/tejas-musale](https://www.linkedin.com/in/tejas-musale)
* **Client**: **SUMAN TRIPS** (Vivek Parshuram Katare)

---

## ✨ Key Features & Capabilities

* 📱 **Mobile-First Responsive Design**: Optimized layout across mobile, tablet, laptop, and ultra-wide desktops.
* ⚡ **Ultra-Fast Performance**: Built on React 18 + Vite 5 with sub-second page loads.
* 📋 **Smart Quick Booking Engine**:
  * Form validation for pickup, destination, passenger counts, trip types, and car preferences.
  * Direct 1-click **WhatsApp booking dispatcher** generating pre-filled structured inquiry messages.
* 🚘 **Verified Fleet Showcase**:
  * **Swift Dzire** (4+1 Sedan - Economical & City Trips)
  * **Maruti Suzuki Ertiga** (6+1 MUV - Family & Group Sightseeing)
  * **Toyota Innova / Crysta** (7+1 Luxury MUV - Outstation & Corporate)
* 🏛️ **Pune Darshan Sightseeing Hub**:
  * 14 featured Pune landmarks (Shaniwar Wada, Dagdusheth Ganpati, Aga Khan Palace, Sinhagad Fort, Parvati Hill, Mulshi Lake, etc.) with timings and day-tour itineraries.
* 🌲 **Western Ghats & Maharashtra Destinations Catalog**:
  * Searchable & filterable destination guide (Lonavala, Tamhini Ghat, Malshej Ghat, Mahabaleshwar, Konkan, Alibaug, Goa, Varandha Ghat, Naneghat).
* 📸 **Interactive Gallery with Lightbox**: Fullscreen high-resolution photo viewer with category filters.
* 📷 **Dedicated Instagram Hub (`/instagram`)**:
  * Live embedded account frame (`https://www.instagram.com/suman_trips_7004`).
  * Story highlights, post inspector popup, and traveler community hashtag invites.
* 🔒 **Enterprise-Grade Security & Anti-Hacking Protection**:
  * **Anti-XSS & HTML Sanitization**: All user strings cleaned of tags, scripts, and event handlers.
  * **SQLi & Command Injection Shield**: Pattern matching algorithms to detect and block SQL/script injection payloads.
  * **Invisible Anti-Bot Honeypot**: Hidden decoy field trapping automated spam robots.
  * **Client-Side Rate Limiting & Cooldown Protection**: Throttles malicious brute-force spamming.
  * **Strict Data Whitelisting**: Indian 10-digit mobile verification, RFC 5322 email checking, and length bounding.
  * **Security HTTP Headers**: `nosniff`, `strict-origin-when-cross-origin`, and restricted permissions policy.

---

## 🎨 Brand Guidelines & Color Palette

| Element | Color Code | Preview / Role |
| :--- | :--- | :--- |
| **Main Background** | `#FFFFFF` / `#F9FAFB` | Clean, airy, modern canvas |
| **Primary Brand / CTA** | `#F59E0B` / `#EAB308` | Warm Golden Amber / Vibrant Yellow |
| **Dark Contrast / Text** | `#111827` / `#1F2937` | Deep Charcoal & Slate for readable typography |
| **Success / WhatsApp** | `#25D366` | Instant messaging actions |

---

## 🛠️ Tech Stack

* **Framework**: [React 18](https://react.dev/)
* **Build Tool**: [Vite 5](https://vitejs.dev/)
* **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Routing**: [React Router DOM 6](https://reactrouter.com/)
* **Typography**: Plus Jakarta Sans (Google Fonts)

---

## 📁 Project Directory Structure

```text
suman-trips/
├── public/
│   └── assets/              # Clean URL-safe images, landmarks, fleet photos & brand logo
│       ├── logo.png
│       ├── swift-dzire.jpg
│       ├── shaniwarwada.jpg
│       ├── aga-khan-palace.jpg
│       ├── sinhagad-fort.jpg
│       ├── dagdusheth-ganpati.jpg
│       ├── parvati-hill.jpg
│       ├── varandha-ghat.jpg
│       └── ...
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx       # Desktop & Mobile responsive navigation with live brand logo
│   │   ├── Footer.jsx       # Business info, contact, developer credits (Tejas Musale)
│   │   ├── QuickBookingForm.jsx # Validated inquiry form with WhatsApp dispatcher
│   │   ├── BookingModal.jsx # Global instant booking popup
│   │   ├── MobileBottomNav.jsx # Fixed bottom action bar (Call, WhatsApp, Book)
│   │   ├── FloatingWhatsApp.jsx # 24/7 WhatsApp bubble
│   │   ├── InstagramEmbedFrame.jsx # Live embedded Instagram account widget
│   │   ├── Lightbox.jsx     # Fullscreen image viewer
│   │   └── TrustBadges.jsx  # Safety & quality guarantee badges
│   ├── data/
│   │   └── tripsData.js     # Centralized database for services, fleet, landmarks, & reviews
│   ├── pages/               # Multi-page application views
│   │   ├── Home.jsx         # Hero, quick booking, fleet preview, trust stats, FAQ
│   │   ├── About.jsx        # Company history, Vivek Parshuram Katare founder profile
│   │   ├── Services.jsx     # 10+ cab & tour solutions with pricing guidance
│   │   ├── Destinations.jsx # Searchable & filterable destination guide
│   │   ├── PuneDarshan.jsx  # 14 Pune landmarks & 1-day itinerary options
│   │   ├── Fleet.jsx        # Car specs, seating capacity, luggage & features
│   │   ├── Gallery.jsx      # Filterable photo gallery with Lightbox
│   │   ├── InstagramPage.jsx# Live Instagram account hub (@suman_trips_7004)
│   │   ├── Reviews.jsx      # Customer testimonials & review submission
│   │   └── Contact.jsx      # Contact form, phone, WhatsApp & Google Map embed
│   ├── utils/
│   │   └── whatsapp.js      # Formatted WhatsApp link generator
│   ├── App.jsx              # App layout, modal state & routing
│   ├── index.css            # Tailwind directives, animations & custom scrollbar
│   └── main.jsx             # React DOM root mounting
├── index.html               # SEO metadata, OpenGraph tags & JSON-LD schema
├── package.json             # Project dependencies & scripts
├── tailwind.config.js       # Custom colors & font configurations
└── vite.config.js           # Vite dev server & host settings
```

---

## 🚀 Getting Started (Local Development)

### 1. Clone the Repository
```bash
git clone https://github.com/MusaleTejas/suman-trips.git
cd suman-trips
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.  
*(To test on your mobile phone on the same Wi-Fi network, access `http://<your-local-ip>:3000`)*.

### 4. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory.

---

## 🌐 Deployment Guide

### Deploying on Vercel (Recommended — 1 Click)
1. Push this repository to your GitHub account.
2. Go to [Vercel Dashboard](https://vercel.com) and click **"Add New Project"**.
3. Select `MusaleTejas/suman-trips`.
4. Leave build settings as default (`npm run build`, output directory `dist`).
5. Click **Deploy**.

### Deploying on Netlify
```bash
npm run build
npx netlify deploy --prod --dir=dist
```

---

## 📞 Business & Booking Inquiries

* **Business Name**: SUMAN TRIPS
* **Proprietor**: Vivek Parshuram Katare
* **Phone / Helpline**: [+91 9096477967](tel:9096477967)
* **WhatsApp**: [+91 9096477967](https://wa.me/919096477967)
* **Email**: [vivekkatarep@gmail.com](mailto:vivekkatarep@gmail.com)
* **Instagram**: [@suman_trips_7004](https://www.instagram.com/suman_trips_7004)
* **Location**: Pune, Maharashtra, India

---

## 📄 License & Copyright

© 2026 **SUMAN TRIPS**. All Rights Reserved.  
Website developed by [**Tejas Musale**](https://www.linkedin.com/in/tejas-musale).
