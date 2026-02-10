# 🌱 Tech Vriksh - Official Website

**India's Leading Student-Led Tech Community**

A world-class, vibrant website showcasing Tech Vriksh's mission to empower innovators through hackathons, workshops, and innovation events.

---

## 🎯 Project Overview

Tech Vriksh is India's fastest-growing student-led tech community with:
- **500+** Members across India
- **50+** Cities covered
- **10+** Major events organized
- **20+** Industry speakers

### Design Philosophy: "Peaceful Innovation"
A harmonious blend of calm design aesthetics with bold, energetic functionality. Every scroll rewards curiosity and invites users to belong.

---

## ✨ Key Features

### 🎨 Design & UX
- **Microsoft Fluent-inspired layouts** with smooth transitions
- **Glass-morphism effects** on navbar with blur
- **Animated gradient orbs** with parallax scrolling
- **Particle canvas animation** on hero section
- **WCAG 2.2 AA accessibility** compliant
- **Fully responsive** across all devices

### 🚀 Sections Included

1. **Hero Section**
   - Animated background with particles
   - Dynamic tech tags (AI, ML, Cloud, Web3, AR/VR)
   - Dual CTAs (Join Community / Host Event)
   - Scroll indicator animation

2. **Community Stats**
   - Animated counters (500+ members, 50+ cities)
   - Hover effects with elevation
   - Icon-based visual representation

3. **Events Section**
   - Color-coded event cards (Blue = Tech Vriksh, Green = Promoted)
   - Live countdown timers
   - Event tabs (Upcoming, Past, All)
   - Hover video preview overlays

4. **About Us**
   - Mission, Vision, Values cards
   - **Founder's Message** with photo & signature
   - Interactive timeline of journey
   - Animated scroll reveals

5. **Core Team**
   - Team member cards with social links
   - Hover overlay with contact options
   - "View All Members" link to dedicated page

6. **Resources Hub**
   - Learning materials, research papers
   - Newsletter archive
   - Code repositories

7. **Internships**
   - Active opportunity cards
   - Success stories testimonials
   - Application CTAs

8. **Gallery**
   - Filterable by category (Hackathons, Workshops, Meetups)
   - Lightbox modal for full-screen viewing
   - Smooth transitions

9. **Testimonials**
   - Auto-rotating carousel
   - 5-star ratings
   - Member photos and credentials

10. **Sponsor Section**
    - Benefits grid
    - Past partners showcase
    - Partnership inquiry form

11. **Join Us**
    - 3-tier membership (Volunteer, Intern, Core Team)
    - Feature comparison
    - Benefits lists

12. **Contact**
    - Multi-column layout
    - Contact information cards
    - Social media links
    - Contact form with validation

13. **Dedicated Members Page**
    - Search and filter functionality
    - City-based filtering
    - Tab navigation (All, Core, Volunteers, Interns)
    - 500+ member showcase

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **JavaScript (Vanilla)** - No framework dependencies
- **Font Awesome 6** - Icon library
- **Google Fonts** - Poppins & Inter

### Design Principles
- **Microsoft Fluent Design System** inspiration
- **Tailwind-like utility approach** in custom CSS
- **Mobile-first responsive design**
- **Progressive enhancement**

### Performance
- Lazy loading images
- Optimized animations with `requestAnimationFrame`
- Minimal external dependencies
- Lighthouse score target: **95+**

---

## 📁 File Structure

```
website/
├── index.html          # Main homepage
├── members.html        # Dedicated members directory page
├── styles.css          # Complete styling (9000+ lines)
├── script.js           # Interactive functionality
└── README.md           # Documentation
```

---

## 🎨 Color Palette

```css
--primary: #0066FF        /* Tech Blue */
--secondary: #00C292      /* Growth Green */
--accent: #0A0A23         /* Deep Navy */
--bg-primary: #FFFFFF     /* Pure White */
--bg-secondary: #F3F5F7   /* Soft Gray */
```

### Gradients
- **Primary Gradient**: `linear-gradient(135deg, #0066FF 0%, #00C292 100%)`
- **Hero Background**: Subtle gradient with animated orbs

---

## 🚀 Getting Started

### Installation

1. **Clone or Download** the repository
2. **Open** `index.html` in a modern web browser
3. **No build process required** - pure HTML/CSS/JS

### Requirements
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Internet connection (for Google Fonts and Font Awesome CDN)

### Local Development

```bash
# Option 1: Using Python
python -m http.server 8000

# Option 2: Using Node.js
npx serve

# Option 3: Using VS Code Live Server extension
# Right-click on index.html → "Open with Live Server"
```

Visit: `http://localhost:8000`

---

## ⚙️ Key JavaScript Features

### 🎬 Animations
- **Particle System**: Canvas-based tech particles with connection lines
- **Animated Counters**: Smooth number increments on scroll
- **AOS (Animate On Scroll)**: Custom implementation for fade/slide effects
- **Parallax**: Depth-based scrolling for gradient orbs

### 🕐 Real-time Features
- **Event Countdowns**: Live timers for upcoming events
- **Testimonial Carousel**: Auto-rotating with manual controls
- **Gallery Filters**: Instant category filtering

### 📱 User Experience
- **Smooth Scrolling**: All anchor links scroll smoothly
- **Mobile Menu**: Hamburger with slide-in animation
- **Form Validation**: Real-time feedback
- **Notification System**: Toast-style success messages
- **Lightbox Gallery**: Full-screen image viewer
- **Scroll to Top**: Appears after scrolling 500px

### ♿ Accessibility
- Keyboard navigation support
- Focus visible indicators
- ARIA labels where needed
- Semantic HTML structure
- Alt text for all images

---

## 📱 Responsive Breakpoints

```css
/* Desktop First Approach */
@media (max-width: 992px)  /* Tablets */
@media (max-width: 768px)  /* Mobile Landscape */
@media (max-width: 576px)  /* Mobile Portrait */
```

### Mobile Optimizations
- Hamburger navigation menu
- Stacked layouts for cards/grids
- Touch-friendly button sizes (44px+)
- Optimized font sizes
- Reduced animation complexity

---

## 🎯 Performance Optimizations

### Implemented
✅ Lazy loading images with Intersection Observer  
✅ Debounced scroll events  
✅ CSS containment for isolated animations  
✅ Minimal repaints/reflows  
✅ Optimized selector specificity  
✅ No blocking external scripts  

### Best Practices
- Images from Unsplash (optimized, responsive)
- CDN for fonts and icons
- Minified production-ready code structure
- No jQuery or heavy frameworks

---

## 🔧 Customization Guide

### Changing Colors

Edit CSS variables in `styles.css`:
```css
:root {
    --primary: #0066FF;        /* Your brand color */
    --secondary: #00C292;      /* Accent color */
    --accent: #0A0A23;         /* Dark theme color */
}
```

### Adding Events

In `index.html`, duplicate an event card:
```html
<div class="event-card own-event">
    <div class="event-badge">Tech Vriksh Event</div>
    <!-- Update content -->
</div>
```

### Adding Team Members

In `members.html` or `index.html`:
```html
<div class="team-card" data-category="core" data-city="bangalore">
    <!-- Update member info -->
</div>
```

### Modifying Animations

In `script.js`, adjust timing:
```javascript
// Testimonial auto-play speed
setInterval(() => {
    // Change 5000 to desired milliseconds
}, 5000);
```

---

## 📊 Analytics & SEO

### Meta Tags Included
- Open Graph (Facebook)
- Twitter Cards
- Description & Keywords
- Viewport settings

### Schema.org Ready
Structure supports:
- Organization schema
- Event schema
- Person schema (team members)

### SEO Checklist
✅ Semantic HTML5 tags  
✅ Descriptive alt attributes  
✅ Meaningful heading hierarchy  
✅ Fast load times  
✅ Mobile-friendly  
✅ HTTPS ready  

---

## 🐛 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome  | 90+     | ✅ Full |
| Firefox | 88+     | ✅ Full |
| Safari  | 14+     | ✅ Full |
| Edge    | 90+     | ✅ Full |
| Opera   | 76+     | ✅ Full |

### Fallbacks
- CSS Grid with Flexbox fallback
- `backdrop-filter` graceful degradation
- Canvas particle system with feature detection

---

## 📈 Future Enhancements

### Phase 2 (Recommended)
- [ ] Blog section with CMS integration
- [ ] Event registration backend
- [ ] Member login portal
- [ ] Real-time chat widget
- [ ] AI community guide chatbot
- [ ] Advanced search with Algolia
- [ ] Analytics dashboard

### Technical Upgrades
- [ ] Progressive Web App (PWA)
- [ ] Service Worker for offline mode
- [ ] Image optimization pipeline
- [ ] CDN integration for assets
- [ ] Automated testing suite

---

## 🤝 Contributing

### For Team Members
1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Code Style
- 4 spaces indentation
- Semantic class names
- Comment complex logic
- Mobile-first CSS

---

## 📞 Support & Contact

**Tech Vriksh Team**  
📧 Email: hello@techvriksh.com  
📱 Phone: +91 98765 43210  
🌐 Website: [techvriksh.com](#)

**Social Media**  
🔗 LinkedIn: [@techvriksh](#)  
📷 Instagram: [@techvriksh](#)  
💻 GitHub: [@techvriksh](#)  
🎥 YouTube: [@techvriksh](#)

---

## 📄 License

© 2025 Tech Vriksh. All rights reserved.

This website is the property of Tech Vriksh Community. For collaboration or partnership inquiries, please contact us.

---

## 💙 Acknowledgments

**Design Inspiration:**
- Microsoft Fluent Design System
- BharatXR.co
- Modern SaaS landing pages

**Resources:**
- Unsplash for imagery
- Font Awesome for icons
- Google Fonts for typography

**Built with 💙 by Tech Vriksh Community**

---

## 🚀 Quick Start Commands

```bash
# Clone repository
git clone https://github.com/techvriksh/website.git

# Navigate to directory
cd website

# Start local server (Python)
python -m http.server 8000

# Or use Node.js
npx serve

# Open browser
# Visit: http://localhost:8000
```

---

**⭐ Star this repository if you found it helpful!**

Made with passion and innovation by the Tech Vriksh team 🌱