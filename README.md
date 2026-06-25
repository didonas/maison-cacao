# 🍫 Maison Cacao - Luxury Chocolate Atelier

A premium luxury chocolate e-commerce website featuring advanced WebGL transitions and 3D animations.

![Version](https://img.shields.io/badge/version-11.0-brown)
![WebGL](https://img.shields.io/badge/WebGL-Enabled-green)
![Performance](https://img.shields.io/badge/performance-60fps-brightgreen)

## ✨ Features

### 🌊 Flowing Chocolate Transition
- **Realistic liquid chocolate shader** with physics-based flow
- **Smooth animated waves** - sine wave motion with FBM noise
- **Dark chocolate color** - rich brown palette (not orange)
- **Ultra-smooth edges** - 4x smoothing for buttery transitions
- **One-way flow** - elegant top-to-bottom coverage
- **Slow page emergence** - 0.8s fade + scale reveal
- **60fps performance** - hardware-accelerated WebGL

### 🎨 3D Intro Animation
- **Three.js 3D scene** with rotating chocolate assembly
- **Particle burst effect** with 120 droplets
- **Cinematic camera movements** with FOV animation
- **Bloom post-processing** for premium glow
- **Custom chocolate materials** with clearcoat and metalness
- **Physics-based scatter** on burst trigger

### 🖱️ Premium Interactions
- **Custom cursor** with hardware acceleration
- **Magnetic hover effects** (can be enhanced)
- **Smooth scrolling** with passive listeners
- **Touch-optimized** for mobile devices

### 🎯 Design System
- **Luxury typography** - Cormorant Garamond + Inter
- **Gold accent colors** - sophisticated palette
- **Responsive grid** - mobile-first approach
- **Premium shadows** - multi-layer depth system
- **Accessibility-ready** - keyboard navigation support

## 🚀 Quick Start

### Prerequisites
- Modern web browser with WebGL support
- No build process required - pure HTML/CSS/JS

### Running Locally

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/maison-cacao.git
cd maison-cacao
```

2. Open `index.html` in your browser:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Or just open index.html directly
```

3. Navigate to `http://localhost:8000`

## 📁 Project Structure

```
maison-cacao/
├── index.html              # Main page
├── collections.html        # Collections page (standalone test)
├── app.js                  # Main application logic
├── webgl-chocolate.js      # Chocolate transition shader (v11)
├── styles.css              # Main stylesheet
├── package.json            # Project metadata
│
├── chocolate-transition-flagship.js  # Standalone transition module
│
└── docs/                   # Documentation
    ├── DARK-SMOOTH-CHOCOLATE.md
    ├── FLOWING-LIQUID-CHOCOLATE.md
    ├── IMPLEMENTATION-GUIDE.md
    ├── FLAGSHIP-AUDIT-REPORT.md
    └── ...
```

## 🎨 Chocolate Transition Versions

### v11 (Current) - Dark Smooth Flowing
- ✅ Dark chocolate color (rich brown)
- ✅ Ultra-smooth edges (4x smoothing)
- ✅ Animated flowing waves
- ✅ Subtle highlights
- ✅ 60fps performance

### Previous Versions
- **v10**: Flowing liquid (warmer color)
- **v9**: Dripping with teardrops
- **v8**: Silky single-flow
- **v7**: Flagship shader with physics

## 🛠️ Technical Details

### WebGL Chocolate Shader
```javascript
// Physics parameters
viscosity: 1.8          // Fluid flow
gravity: 1.1            // Realistic acceleration
surfaceTension: 0.12    // Liquid cohesion
thickness: 0.09         // Visual depth
glossiness: 0.96        // Surface shine
```

### Color Palette
```css
--ink:     #100608     /* Deep brown */
--truffle: #1e0b0d     /* Dark chocolate */
--ganache: #3b1a18     /* Rich brown */
--cream:   #fdf6ea     /* Light background */
--gold:    #c9a040     /* Accent color */
```

### Performance Optimizations
- Hardware-accelerated transforms
- Passive event listeners
- RequestAnimationFrame loops
- WebGL shader optimizations
- Lazy loading for images
- 60fps stable on modern devices

## 🎯 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 11 (fallback mode, no WebGL)

## 📱 Responsive Design

- **Desktop**: Full 3D experience with all effects
- **Tablet**: Optimized transitions, reduced particles
- **Mobile**: Simplified animations, touch-optimized

## 🔧 Configuration

### Adjust Transition Speed
In `webgl-chocolate.js`:
```javascript
const duration = 2.2;  // Adjust for slower/faster flow
```

### Change Chocolate Color
In `webgl-chocolate.js`, `calculateChocolateColor()`:
```javascript
vec3 deepColor = vec3(0.08, 0.03, 0.02);  // Adjust RGB values
```

### Smooth Edges
In `webgl-chocolate.js`:
```javascript
smoothstep(finalEdge - 0.04, finalEdge + 0.04, uv.y);
// Increase 0.04 for even smoother edges
```

## 📚 Documentation

- [Dark Smooth Chocolate Guide](DARK-SMOOTH-CHOCOLATE.md)
- [Flowing Liquid Implementation](FLOWING-LIQUID-CHOCOLATE.md)
- [Flagship Audit Report](FLAGSHIP-AUDIT-REPORT.md)
- [Implementation Guide](IMPLEMENTATION-GUIDE.md)
- [Quick Reference](QUICK-REFERENCE.md)

## 🎨 Design Philosophy

**Luxury First**
- Every interaction feels premium
- Attention to micro-details
- Cinematic motion design
- No compromise on quality

**Performance Matters**
- 60fps stable
- Hardware acceleration
- Efficient shader code
- Optimized assets

**Accessibility Included**
- Keyboard navigation
- Screen reader support
- Motion preferences respected
- Focus visible states

## 🚀 Deployment

### GitHub Pages
```bash
# Push to GitHub
git push origin main

# Enable GitHub Pages in repository settings
# Select branch: main, folder: / (root)
```

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## 🎯 Roadmap

- [ ] Add cart functionality
- [ ] Implement checkout flow
- [ ] Add product filtering
- [ ] Create admin panel
- [ ] Add backend API integration
- [ ] Implement user authentication
- [ ] Add wishlist feature
- [ ] Create mobile app version

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Three.js for 3D rendering
- WebGL for shader capabilities
- Unsplash for placeholder images
- Google Fonts for typography

## 📧 Contact

For questions or feedback, please open an issue or contact the maintainer.

---

**Made with 🍫 and WebGL**

*Maison Cacao - Where cocoa becomes art.*
