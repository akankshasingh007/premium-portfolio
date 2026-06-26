# 🎨 Premium Dark Mode Portfolio

An award-winning, hyper-modern, cinematic personal portfolio website built with semantic HTML, Tailwind CSS, and GSAP animations. Designed to impress with glassmorphism, smooth interactions, and immersive visual effects.

## ✨ Features

### 🎯 Core Features
- **Glassmorphism Navigation Bar**: Floating, frosted-glass navbar with smooth interactions
- **Hero Section**: Split-text animation with cascading character effects on page load
- **Custom Cursor**: Interactive cursor trail with expand/shrink effects on hover
- **Project Grid**: 2x2 interactive card grid with zoom and slide animations
- **About Timeline**: Staggered timeline of professional experience
- **Contact Form**: Minimal form with smooth focus animations
- **Fully Responsive**: Mobile-first design for all screen sizes

### 🎬 Animation Features
- **Split-Text Animation**: Letters cascade up smoothly into place
- **Scroll-Triggered Effects**: Portfolio cards fade and slide in with staggered delays
- **Interactive Grid**: Hover reveals smooth zoom on backgrounds and slides up details
- **Smooth Cursor Trail**: Circle cursor expands on interactive elements
- **Parallax Scrolling**: Subtle depth effect on hero section
- **Gradient Animations**: Floating orb animations in background

### 🎨 Design Elements
- **Dark Mode Theme**: 
  - Background: `#0a0a0a` (Pitch Black)
  - Text: `#ffffff` (Pure White)
  - Accent: `#e8e8e8` (Cream)
  - Secondary Accent: `#c0c0c0` (Silver Chrome)
- **Premium Typography**: Outfit font for modern elegance
- **Gradient Accents**: Blue to Pink gradient buttons and accents
- **Smooth Transitions**: All interactions use cubic-bezier easing

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No dependencies required - all libraries loaded via CDN

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/akankshasingh007/premium-portfolio.git
   cd premium-portfolio
   ```

2. **Open in browser**
   Simply open `index.html` in your web browser:
   ```bash
   open index.html
   ```

3. **Or use a local server** (recommended)
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Python 2
   python -m SimpleHTTPServer 8000

   # Using Node.js with http-server
   npx http-server
   ```

   Then navigate to `http://localhost:8000` in your browser.

## 📁 File Structure

```
premium-portfolio/
├── index.html          # Semantic HTML structure
├── styles.css          # Complete responsive styling
├── scripts.js          # GSAP animations & interactivity
└── README.md          # Documentation
```

## 🎬 Animation Details

### Hero Section
- Characters animate in sequentially with `stagger` effect
- Split text breaks each character into individual span elements
- Easing: `back.out` for bouncy entrance

### Project Cards
- Triggered on scroll using `ScrollTrigger`
- Start animation when card reaches 80% of viewport
- Staggered delay of 0.15s between cards
- Opacity + Y position animation

### Timeline Items
- Slide in from left with horizontal translation
- Trigger on scroll detection
- Staggered delays for sequential animation

### Interactive Elements
- Buttons scale on hover with smooth easing
- Cursor expands on hover over interactive elements
- Form inputs animate padding on focus

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with gradients, glassmorphism, and animations
- **JavaScript**: Vanilla JS for DOM manipulation
- **GSAP 3**: Professional animation library
  - Core library for animations
  - ScrollTrigger plugin for scroll-based animations
- **Google Fonts**: Outfit and Space Mono typography
- **CDN Libraries**: All external libraries loaded via CDN (no build step required)

## 📱 Responsive Breakpoints

- **Desktop**: Full 2x2 grid layout
- **Tablet (768px)**: Adjusts navigation and spacing
- **Mobile (480px)**: Single column layout, optimized touch interactions

## 🎨 Color Palette

```css
--bg-dark: #0a0a0a;           /* Main background */
--bg-charcoal: #1a1a1a;       /* Card backgrounds */
--text-light: #ffffff;         /* Primary text */
--accent-cream: #e8e8e8;      /* Light accents */
--accent-silver: #c0c0c0;     /* Secondary accents */
--glow-blue: #667eea;         /* Gradient color 1 */
--glow-pink: #f5576c;         /* Gradient color 2 */
```

## 🔧 Customization

### Change Hero Title
Edit in `index.html`:
```html
<h1 class="hero-title">
    <span class="split-text">Your Title Here</span>
</h1>
```

### Modify Colors
Update CSS variables in `styles.css`:
```css
:root {
    --bg-dark: #0a0a0a;
    --glow-blue: #667eea;
    /* ... */
}
```

### Add New Projects
Add new project cards in the `.work-grid` section:
```html
<div class="project-card">
    <div class="card-image-wrapper">
        <div class="card-image" style="background: linear-gradient(...);"></div>
        <div class="card-overlay"></div>
    </div>
    <div class="card-content">
        <h3 class="card-title">Project Title</h3>
        <p class="card-description">Description</p>
        <div class="card-tags">
            <span class="tag">Tag 1</span>
            <span class="tag">Tag 2</span>
        </div>
    </div>
</div>
```

### Adjust Animation Speed
Modify duration values in `scripts.js`:
```javascript
gsap.to(element, {
    duration: 0.6,  // Change this value
    // ...
});
```

## 🚀 Performance Optimization

- **CSS Animations**: Optimized for 60fps using `transform` and `opacity`
- **GSAP**: Uses GPU-accelerated transforms
- **Lazy Loading**: Images load on demand
- **Minimal Bundle**: No unnecessary dependencies
- **CDN Delivery**: Fast library loading

## ♿ Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images (to be added)
- Keyboard navigation support
- Focus states on interactive elements
- Color contrast compliant

## 🐛 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📝 License

This project is open source and available under the MIT License.

## 📧 Contact & Support

For questions or feedback, reach out through the contact form on the portfolio or email: hello@example.com

---

**Made with ❤️ and precision for award-worthy design.**