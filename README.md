# Aura Horizon International Academy - Modern Single-Page School Website

A modern, fully responsive, and modular single-page School Website built with **React (Functional Components, Hooks, `.jsx`)**, **Tailwind CSS**, and **Lucide Icons**.

---

## 🏛️ Project Structure & Architecture

```
school-dev/
├── index.html                   # Main HTML entrypoint for Vite
├── preview.html                 # Direct zero-setup standalone browser preview
├── package.json                 # Project dependencies and build scripts
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration with Academic Navy & Gold palette
├── postcss.config.js            # PostCSS configuration
├── src/
│   ├── App.jsx                  # Main application container with scroll indicator & layout
│   ├── main.jsx                 # React root render entry
│   ├── index.css                # Custom CSS, Google Fonts, custom scrollbar & animations
│   ├── data/
│   │   └── schoolData.js        # Structured data store for faculty, leadership, gallery & stats
│   └── components/
│       ├── Navbar.jsx           # Sticky glassmorphism nav with mobile drawer & smooth scroll
│       ├── HeroSection.jsx      # High-impact hero, stats counters, badges, and core values
│       ├── Leadership.jsx       # Leadership profile cards (Principal, Manager, Head Teacher)
│       ├── TeacherStaff.jsx     # Faculty directory with department filter & live search
│       ├── CampusGallery.jsx    # Categorized gallery with lightbox preview modal
│       ├── AdmissionForm.jsx    # Controlled React form with real-time regex validation
│       ├── SuccessModal.jsx     # Official admission confirmation slip with print action
│       └── Footer.jsx           # Contact info, campus location, quick links & newsletter
└── README.md
```

---

## ✨ Features & Component Breakdown

### 1. Navigation (`Navbar.jsx`)
- **Sticky Glassmorphism Header**: Backdrop blur, dynamic scroll detection, and active section highlighting.
- **Academic Crest & Branding**: Premium Academy logo and emblem.
- **Admissions Announcement Bar**: Live banner showing admission status and quick phone/email contact links.
- **Mobile Hamburger Drawer**: Responsive slide-down navigation menu with quick action CTA.

### 2. Hero Section (`HeroSection.jsx`)
- **Engaging Headline & Mission**: Visionary academic branding with gradient highlights.
- **Dual CTA**: Smooth scroll to `#admissions` and `#gallery`.
- **Dynamic Stats Bar**: Counters for 2,500+ students, 135+ faculty, 25-acre campus, and 99.8% pass rate.
- **Core Values**: 4 Foundational pillars (Academic Rigor, Ethical Leadership, Innovation & Discovery, Holistic Wellness).

### 3. Leadership & Governance (`Leadership.jsx`)
- **Profile Cards**: Dedicated cards for Principal (Dr. Eleanor Vance), Managing Director (Marcus Thorne), and Head of Academics (Sarah Jenkins).
- **Credentials & Badges**: Degrees, years of leadership experience, and quotes.
- **Interactive Message Dialog**: Modal view to read the full welcome address and contact direct office emails.

### 4. Teacher & Faculty Directory (`TeacherStaff.jsx`)
- **Dynamic Mapping**: Sourced from `src/data/schoolData.js`.
- **Department Filters**: Filter by `All`, `STEM`, `Humanities`, `Arts & Culture`, `Sports`.
- **Live Search**: Instant keyword search by educator name, subject, or club tag.

### 5. Categorized Campus Gallery (`CampusGallery.jsx`)
- **Category Filter Tabs**: `All`, `Smart Classrooms`, `Labs & STEM`, `Library`, `Sports Ground`, `Creative Arts`.
- **Interactive Lightbox Modal**: Click any photo to open high-resolution view with navigation controls (`Previous`, `Next`, `Close`).

### 6. Controlled Admission Form (`AdmissionForm.jsx` & `SuccessModal.jsx`)
- **State Management**: Fully controlled state via React `useState`.
- **Fields**:
  - Student Full Name, Date of Birth (with age validation), Gender, Target Grade / Wing (Pre-K to Grade 12), Co-Curricular Interest.
  - Guardian Full Name, 10-Digit Mobile Number (Strict regex validation `/^[6-9]\d{9}$/`), Email Address, Residential Address.
- **Real-Time Client-Side Validation**: Error messages and visual border indicators on input blur/change.
- **Form Reset**: One-click reset to initial clean state.
- **Success Modal & Printable Slip**:
  - Generates unique Application Tracking ID (e.g. `AIA-2026-8492`).
  - Summarizes student and guardian data in a formatted official slip.
  - Includes **Print / Download** capability with dedicated `@media print` CSS.

### 7. Footer (`Footer.jsx`)
- Comprehensive campus address, office hours, phone & email directories, social media links, newsletter subscription with instant feedback, and back-to-top button.

---

## 🎨 Design System & UI Standards
- **Academic Color Palette**: Deep Navy Blue (`#0f172a`, `#020617`), Slate (`#1e293b`, `#334155`), Clean White (`#ffffff`), and Warm Gold/Amber (`#f59e0b`, `#d97706`).
- **Typography**: Google Fonts *Plus Jakarta Sans* & *Playfair Display*.
- **Accessibility**: Semantic HTML5, accessible labels, aria attributes (`aria-invalid`, `aria-describedby`), keyboard-friendly focus rings.

---

## 🚀 How to Run Locally

### Option A: Standard Node / Vite Dev Server
```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build
```

### Option B: Standalone Browser Preview
Simply double click or open `preview.html` in any web browser (Chrome, Edge, Firefox, Safari) to interact with the full React application with zero setup needed!
