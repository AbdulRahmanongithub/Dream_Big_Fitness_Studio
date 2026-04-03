# 💪 Dream Big Fitness Studio — Website

A modern, responsive single-page website for **Dream Big Fitness Studio**, a community-focused gym located in Kolappancheri village, Voyalanallur, Chennai.

> **Live for the local community — built to inspire fitness transformations.**

---

## 📸 Preview

The website features a dark-themed, premium design with vibrant accent colors, smooth scroll animations, and a mobile-first responsive layout.

---

## 🌟 Features

| Feature | Description |
|---|---|
| **Responsive Design** | Fully responsive layout optimized for mobile, tablet, and desktop screens |
| **Smooth Scrolling** | Seamless navigation between sections with smooth scroll behavior |
| **Scroll Animations** | Elements animate into view as the user scrolls (fade-in, slide-up) |
| **Sticky Navbar** | Fixed-top navigation bar with transparent-to-solid background transition on scroll |
| **Hero Section** | Full-screen hero with call-to-action buttons and gradient overlay |
| **Programs Grid** | Six fitness programs displayed in interactive hover-effect cards |
| **Stats Counter** | Animated statistics section (500+ members, 5.0 Google rating, etc.) |
| **Trainer Profiles** | Team section showcasing three expert trainers with image cards |
| **Pricing Plans** | Three-tier pricing display (Monthly / Quarterly / Yearly) with a "Most Popular" badge |
| **Testimonial Carousel** | Bootstrap carousel rotating real Google reviews |
| **FAQ Accordion** | Collapsible FAQ section powered by Bootstrap accordion |
| **Contact Section** | Contact form, location details, phone number, and map placeholder |
| **Footer** | Multi-column footer with quick links, programs, social icons, and address |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **HTML5** | — | Semantic page structure |
| **CSS3** | — | Custom styling, animations, and design tokens |
| **JavaScript** (Vanilla) | ES6+ | Scroll animations, navbar behavior, active link tracking |
| **jQuery** | 3.7.0 | DOM utilities |
| **Bootstrap** | 5.3.0 | Responsive grid, navbar, carousel, accordion components |
| **Font Awesome** | 6.4.0 | Icon library for UI icons |

### CDN Dependencies

- Bootstrap CSS & JS: `cdn.jsdelivr.net/npm/bootstrap@5.3.0`
- Font Awesome: `cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0`
- jQuery: `code.jquery.com/jquery-3.7.0.min.js`

---

## 📁 Project Structure

```
Dream_Big_Fitness_Studio/
├── index.html                  # Main single-page HTML file
├── README.md                   # Project documentation (this file)
└── assets/
    ├── css/
    │   └── styles.css          # Custom styles, design tokens, animations
    ├── js/
    │   └── main.js             # Scroll animations, navbar logic, interactivity
    └── img/
        └── deepan_profile.jpg  # Trainer profile image
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- No build tools, package managers, or server required — it's a static website

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Dream_Big_Fitness_Studio.git
   ```

2. **Open in browser**
   ```bash
   # Simply open the HTML file directly
   start index.html          # Windows
   open index.html           # macOS
   xdg-open index.html       # Linux
   ```

   Or use a local development server:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js (npx)
   npx serve .

   # Using VS Code
   # Install "Live Server" extension → Right-click index.html → Open with Live Server
   ```

3. **Visit** `http://localhost:8000` in your browser.

---

## 🎨 Design System

### Color Palette

| Token | Color | Usage |
|---|---|---|
| `--primary` | `#e63946` | Buttons, accents, highlights |
| `--secondary` | `#ffd166` | Subtitles, badges, hover states |
| `--bg-dark` | `#0d0d0d` | Main background |
| `--bg-dark-alt` | `#1a1a2e` | Alternating section background |
| `--text-light` | `#ffffff` | Primary text |
| `--text-muted` | `rgba(255,255,255,0.5)` | Secondary / muted text |

### Typography

- Primary font: System default stack (Bootstrap 5 defaults)
- Headings: Bold, uppercase section subtitles with letter-spacing

### Animations

- **Scroll-triggered fade-in**: Elements with `.animate-on-scroll` class fade and slide up when entering the viewport
- **Navbar transition**: Background changes from transparent to solid on scroll
- **Hover effects**: Cards scale up, icons rotate, and borders glow on hover
- **Staggered delays**: `.delay-100` through `.delay-400` classes for cascading entrance effects

---

## 📄 Page Sections

| # | Section | Anchor | Description |
|---|---|---|---|
| 1 | **Navbar** | — | Fixed-top responsive navbar with brand logo and CTA button |
| 2 | **Hero** | `#home` | Full-screen welcome banner with tagline and action buttons |
| 3 | **About** | `#about` | Studio story, community vibe, customer satisfaction highlights |
| 4 | **Programs** | `#programs` | Six fitness program cards (Weight Loss, Strength, Functional, Group, Personal, Ladies-Only) |
| 5 | **Stats** | — | Animated counters: 500+ members, 5.0 rating, 15+ equipment, 100% commitment |
| 6 | **Trainers** | `#trainers` | Three trainer profile cards with images and specializations |
| 7 | **Pricing** | `#pricing` | Three membership tiers: ₹1,500/mo, ₹4,000/3mo, ₹12,000/yr |
| 8 | **Testimonials** | `#testimonials` | Bootstrap carousel with real 5-star Google reviews |
| 9 | **FAQ** | — | Four common questions in a Bootstrap accordion |
| 10 | **Contact** | `#contact` | Contact form, address, phone, hours, map placeholder |
| 11 | **Footer** | — | Quick links, programs, social media, address, copyright |

---

## 📍 Business Information

| Detail | Value |
|---|---|
| **Studio Name** | Dream Big Fitness Studio |
| **Location** | Kolappancheri village, near Chaitanya School, Poonamallee, Voyalanallur, Chennai, Tamil Nadu 600072 |
| **Phone** | 090252 87877 |
| **Email** | info@dreambigfitness.com |
| **Hours** | Mon–Sat: 5:00 AM – 9:00 PM |
| **Google Rating** | 5.0 ⭐ |

---

## 🧑‍🏫 Trainers

| Name | Role | Specialization |
|---|---|---|
| **Deepan Chakaravathi B** | Head Coach & Strength Expert | Powerlifting, body recomposition (8+ years experience) |
| **Surender A** | Fat Loss & Functional Trainer | Ladies-only batches, HIIT sessions |
| **Thulasi Raman** | Personal Trainer & Dietitian | Nutrition planning, lifestyle coaching |

---

## 💰 Membership Plans

| Plan | Price | Highlights |
|---|---|---|
| **Monthly Starter** | ₹1,500/month | Full gym access, basic fitness assessment, floor guidance |
| **Quarterly Value** ⭐ | ₹4,000/3 months | Group classes, body composition tracking, nutrition advice |
| **Yearly Transformation** | ₹12,000/year | Unlimited access, 2 free PT sessions, custom diet, freeze option |

---

## 🔧 Customization Guide

### Changing Colors

Edit the CSS custom properties in `assets/css/styles.css`:

```css
:root {
    --primary: #e63946;      /* Change primary accent color */
    --secondary: #ffd166;    /* Change secondary accent color */
    --bg-dark: #0d0d0d;      /* Change main background */
}
```

### Adding a Google Map

Replace the map placeholder in `index.html` (line ~536) with an actual Google Maps embed:

```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%"
  height="300"
  style="border:0; border-radius: 10px;"
  allowfullscreen=""
  loading="lazy">
</iframe>
```

### Updating Trainer Photos

Replace the image URLs in the trainers section of `index.html` or add new images to `assets/img/`.

### Making the Contact Form Functional

The contact form currently has no backend. Options to make it work:

1. **Formspree** — Add `action="https://formspree.io/f/YOUR_ID"` and `method="POST"` to the `<form>` tag
2. **EmailJS** — Use the EmailJS SDK for client-side email sending
3. **Custom Backend** — Set up a Node.js/PHP endpoint to handle form submissions

---

## 🌐 Deployment

This is a static website and can be deployed to any static hosting provider:

| Platform | Command / Steps |
|---|---|
| **GitHub Pages** | Push to `main` branch → Settings → Pages → Deploy from branch |
| **Netlify** | Drag and drop the project folder, or connect your Git repo |
| **Vercel** | `npx vercel --prod` |
| **Firebase Hosting** | `firebase init hosting` → `firebase deploy` |
| **AWS S3** | Upload files to an S3 bucket with static website hosting enabled |

---

## 📱 Browser Support

| Browser | Support |
|---|---|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Edge | ✅ Latest |
| Safari | ✅ Latest |
| Opera | ✅ Latest |
| Mobile Browsers | ✅ iOS Safari, Chrome Android |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📜 License

This project is proprietary to **Dream Big Fitness Studio**. All rights reserved © 2026.

---

## 📞 Contact & Support

For questions, suggestions, or support regarding this website:

- **Phone**: [090252 87877](tel:09025287877)
- **Email**: info@dreambigfitness.com
- **Location**: Kolappancheri village, near Chaitanya School, Poonamallee, Chennai 600072

---

<p align="center">
  Made with ❤️ for the <strong>Kolappancheri Community</strong>
</p>
