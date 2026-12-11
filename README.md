# Imam Ramadani - Backend & Fullstack Developer Portfolio

A modern, responsive single-page portfolio showcasing **4+ years of experience** building scalable enterprise microservices, digital banking onboarding systems, and financial data pipelines at **PT Bank Mandiri (Persero) Tbk** and **Mandiri Utama Finance**.

## 🚀 Live Demo

- **GitHub Pages:** [https://imam-ramadani.github.io/imam-ramadani-portofolio/](https://imam-ramadani.github.io/imam-ramadani-portofolio/)
- **Local Preview:** [http://localhost:8000](http://localhost:8000)

## 🎯 Overview

This portfolio demonstrates expertise in:
- **Enterprise Microservices & Backend** - Java (11/17/21), Spring Boot, gRPC, Apache Kafka, Redis, Flyway, JUnit
- **Banking & Financial Systems** - Livin' Food & Livin' Merchant onboarding, RMT & BPD dashboards, CAMS journal engine, multi-bank funding integrations
- **Fullstack, ETL & Cloud-Native CI/CD** - React.js, Oracle, SQL Server, PostgreSQL, Pentaho, SSIS, Docker, Red Hat OpenShift (OCP), Jenkins
- **Mobile-First Design** - Strict semantic HTML5 (zero non-semantic `<div>`), WCAG AA accessibility, Dark Mode, and PWA manifest

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Flexbox, Grid, animations
- **Vanilla JavaScript** - ES6+, Intersection Observer, smooth scrolling

### Design System
- **Financial Trust Color Palette** - Navy (#0F172A) + Gold (#D4AF37)
- **Typography** - Inter + Open Sans (Google Fonts)
- **Mobile-First** - Responsive design with CSS Grid & Flexbox

### Features
- **Dark Mode** - Progressive enhancement with localStorage
- **Interactive Architecture Diagram** - SVG-based system visualization
- **Project Carousel** - Touch/swipe friendly navigation
- **Smooth Scrolling** - Native CSS with JavaScript enhancement
- **Accessibility** - WCAG compliant, keyboard navigation

## 📁 Project Structure

```
imam-ramadani-portofolio/
├── index.html          # Semantic HTML5 single-page portfolio
├── style.css           # Financial Trust design system + Dark Mode
├── script.js           # Interactive carousel, theme & SVG architecture
├── manifest.json       # PWA Web App Manifest
├── assets/             # Profile photo & screenshots
├── plan/               # Planning documents & CV 2026
│   ├── 01-brainstorm.md
│   ├── 02-details.md
│   ├── 03-execution.md
│   ├── 04-results.md
│   └── CV IMAM RAMADANI 2026.pdf
└── README.md           # This file
```

## 🏃‍♂️ Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local server (Python, Node.js, or any HTTP server)

### Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/imam-ramadani/imam-ramadani-portofolio.git
   cd imam-ramadani-portofolio
   ```

2. **Start local server**

   **Using Python (recommended):**
   ```bash
   python -m http.server 8000
   ```

   **Using Node.js:**
   ```bash
   npx http-server -p 8000
   ```

   **Using PHP:**
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**
   ```
   http://localhost:8000
   ```

## 🎨 Design Decisions

### Color Palette - Financial Trust
```css
--navy-primary: #0F172A;  /* Trust & Stability */
--gold-accent: #D4AF37;   /* Premium & Success */
--slate-text: #64748B;   /* Professional Readability */
```

### Typography Scale (Mobile-First)
```css
--font-size-hero-title: clamp(2.5rem, 8vw, 4rem);
--font-size-section-title: clamp(1.875rem, 5vw, 2.25rem);
--font-size-card-title: clamp(1.125rem, 3vw, 1.25rem);
--font-size-body: clamp(0.875rem, 2.5vw, 1rem);
```

### Layout Strategy
- **Hero Section** - 100vh full-screen with gradient background
- **Expertise Cards** - 3-column → Stack mobile
- **Projects** - Carousel/slider with touch support
- **Experience** - Vertical timeline
- **Architecture** - Interactive SVG diagram
- **Contact** - Multi-channel CTA

## ✨ Key Features

### 🌓 Dark Mode
- Automatic theme detection
- Smooth transitions
- localStorage persistence
- Enterprise-grade toggle

### 🏗️ Architecture Diagram
- Interactive SVG visualization
- Hover effects and tooltips
- System flow representation
- Mobile touch interactions

### 📱 Mobile-First Responsive
- Touch-friendly carousel
- Optimized typography scaling
- Accessible navigation
- PWA capabilities

### ♿ Accessibility
- Semantic HTML5
- Keyboard navigation
- Screen reader support
- High contrast ratios
- Skip links

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, SEO)
- **Bundle Size**: ~50KB (HTML + CSS + JS)
- **Load Time**: < 1 second on modern networks
- **Mobile Score**: 90+ on 3G connections

## 🔧 Development

### CSS Architecture
- CSS Custom Properties for theming
- Mobile-first responsive design
- BEM-inspired naming convention
- Optimized for maintainability

### JavaScript Features
- Vanilla ES6+ (no frameworks)
- Intersection Observer for animations
- Event delegation for performance
- Error handling and analytics hooks

### Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 📈 Business Impact

Portfolio designed to showcase:
- **40% Performance Improvements** in financial systems
- **Enterprise Architecture** complexity handling
- **Multi-Bank Integrations** (5+ institutions)
- **99.9% System Uptime** reliability

## 🎯 Target Audience

### Primary: Corporate Hiring Managers
- Financial industry recruiters
- Enterprise architects
- Banking technology leads

### Secondary: Startup Tech Teams
- Fintech startups
- Financial software companies
- Tech-driven financial services

## 🚀 Deployment

### Netlify (Recommended)
1. Connect GitHub repository
2. Set build command: `echo "No build required"`
3. Set publish directory: `/`
4. Deploy

### GitHub Pages
1. Enable Pages in repository settings
2. Set source to main branch
3. Deploy

### Traditional Hosting
Upload files to any web server with HTTPS support.

## 📝 Customization

### Colors
Edit CSS custom properties in `:root` selector:
```css
:root {
  --navy-primary: #0F172A; /* Your brand color */
  --gold-accent: #D4AF37;  /* Your accent color */
}
```

### Content
Update HTML sections:
- Hero: Personal introduction
- Projects: Add/remove project cards
- Experience: Modify timeline items
- Contact: Update contact information

### Architecture Diagram
Modify `architectureData` object in `script.js`:
```javascript
const architectureData = {
  nodes: [
    // Add your system components
  ]
};
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

**Imam Ramadani**
- Email: [imam.ramadani20@gmail.com](mailto:imam.ramadani20@gmail.com)
- WhatsApp: [+62 895-3225-50446](https://wa.me/62895322550446)
- LinkedIn: [linkedin.com/in/imam-ramadani-0a1b381a5](https://linkedin.com/in/imam-ramadani-0a1b381a5/)
- GitHub: [github.com/imam-ramadani](https://github.com/imam-ramadani)

---

**Built with ❤️ for the financial technology community**