/* Maison Cacao app.js v3 */

console.log('App.js loaded');

/* ── Products ──────────────────────────────────────────────────────── */
const products = [
  {id:'p0',name:'Ecuador 72% Origin Bar',category:'Bars',tag:'Single Origin',price:12,rating:4.9,img:'https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=900&q=85',notes:'Red fruit, roasted almond, deep cocoa.',origin:'Ecuador',cocoa:'72%',craft:'Fermented 5 days under banana leaves. Stone-ground with volcanic water.'},
  {id:'p1',name:'Madagascar Sambirano',category:'Bars',tag:'Bright Finish',price:13,rating:4.8,img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85',notes:'Raspberry, citrus, clean acidity.',origin:'Madagascar',cocoa:'68%',craft:'Sun-dried on raised beds. Distinct Sambirano valley terroir.'},
  {id:'p2',name:'Pistachio Rose Slab',category:'Bars',tag:'Limited',price:16,rating:4.8,img:'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=900&q=85',notes:'Silky white chocolate, pistachio, rose.',origin:'Lebanon',cocoa:'White',craft:'Damascus rosewater. Sicilian Bronte pistachios.'},
  {id:'p3',name:'Sea Salt Dark Caramel',category:'Bars',tag:'Classic',price:11,rating:4.7,img:'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85',notes:'Maldon salt, dark toffee, caramel.',origin:'Peru',cocoa:'64%',craft:'House caramel at 160C. Maldon flake finish.'},
  {id:'p4',name:'Venezuelan Ocumare 75%',category:'Bars',tag:'Rare Cacao',price:15,rating:4.9,img:'https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=900&q=85',notes:'Honey, plum, warm tobacco.',origin:'Venezuela',cocoa:'75%',craft:'Criollo variety. Fewer than 5% of global cacao.'},
  {id:'p5',name:'Ruby Berry Crunch',category:'Bars',tag:'Ruby',price:15,rating:4.6,img:'https://images.unsplash.com/photo-1517093157656-b9ec691c27d1?auto=format&fit=crop&w=900&q=85',notes:'Tart berry, yogurt, crisp pearls.',origin:'Ecuador',cocoa:'Ruby',craft:'Natural ruby cacao. No artificial colouring.'},
  {id:'p6',name:'Espresso Cardamom Bar',category:'Bars',tag:'Infusion',price:13,rating:4.7,img:'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?auto=format&fit=crop&w=900&q=85',notes:'Espresso, cardamom, earthy cocoa.',origin:'Ethiopia',cocoa:'70%',craft:'Yirgacheffe espresso. Hand-cracked green cardamom.'},
  {id:'p7',name:'Noir Ganache Bonbons',category:'Bonbons',tag:'Ganache',price:24,rating:4.9,img:'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=900&q=85',notes:'Glossy shells, slow cream ganache.',origin:'France',cocoa:'70%',craft:'72-hour slow ganache. Hand-painted cocoa butter shells.'},
  {id:'p8',name:'Hazelnut Praline Bonbons',category:'Bonbons',tag:'Praline',price:26,rating:4.8,img:'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=85',notes:'Piedmont hazelnut, crisp wafer.',origin:'Italy',cocoa:'40%',craft:'Piedmont IGP hazelnuts. Copper-pan caramelised.'},
  {id:'p9',name:'Champagne Truffles',category:'Truffles',tag:'Celebration',price:28,rating:4.9,img:'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85',notes:'Cream, cocoa dust, champagne finish.',origin:'France',cocoa:'65%',craft:'Marc de Champagne reduction. Hand-rolled in Dutch cocoa.'},
  {id:'p10',name:'Cocoa Dusted Truffles',category:'Truffles',tag:'Velvet',price:22,rating:4.7,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',notes:'Soft center, bitter cocoa powder.',origin:'Belgium',cocoa:'72%',craft:'Classic French technique. Valrhona cocoa powder coating.'},
  {id:'p11',name:'Atelier Gift Box',category:'Gifts',tag:'Signature',price:48,rating:4.9,img:'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=900&q=85',notes:'Bars, bonbons, truffles, tasting card.',origin:'Multi',cocoa:'Multi',craft:'Hand-assembled in Paris atelier. Includes tasting notes.'},
  {id:'p12',name:'Single Origin Library',category:'Gifts',tag:'Collector',price:58,rating:4.8,img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85',notes:'Six origins, guided tasting notes.',origin:'Multi',cocoa:'Multi',craft:'Journey across 6 terroirs. With flavour wheel guide.'},
  {id:'p13',name:'Dark Chocolate Flight',category:'Gifts',tag:'Tasting',price:38,rating:4.7,img:'https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=900&q=85',notes:'64 to 85, balanced bitterness.',origin:'Multi',cocoa:'Multi',craft:'Structured tasting: 64, 68, 72, 78, 85%.'},
  {id:'p14',name:'Salted Caramel Box',category:'Bonbons',tag:'Best Seller',price:30,rating:4.9,img:'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85',notes:'Deep caramel, dark shell, sea salt.',origin:'France',cocoa:'68%',craft:'Fleur de sel from Guerande. Liquid caramel core.'},
  {id:'p15',name:'Winter Keepsake Chest',category:'Gifts',tag:'Seasonal',price:64,rating:4.8,img:'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=85',notes:'Spice bars, truffles, wooden box.',origin:'Multi',cocoa:'Multi',craft:'Hand-lacquered keepsake chest. 18 pieces inside.'}
];

/* ── State ─────────────────────────────────────────────────────────── */
let route  = document.body.dataset.startRoute || 'home';
let bag    = [];
let filter = 'All';
const root  = document.getElementById('root');
const $     = s => document.querySelector(s);
const $$    = s => document.querySelectorAll(s);
const money = n => '$' + n;

/* ── Card template ─────────────────────────────────────────────────── */
function card(p, compact) {
  return '<article class="card' + (compact ? ' compact' : '') + '" data-pid="' + p.id + '">'
    + '<div class="card-media">'
    + '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">'
    + '<div class="card-overlay"><button class="btn-quickview" data-detail="' + p.id + '">Quick View</button></div>'
    + '</div>'
    + '<div class="card-body">'
    + '<div class="meta"><span class="tag">' + p.tag + '</span><strong class="rating">' + p.rating + ' &#9733;</strong></div>'
    + '<h3>' + p.name + '</h3>'
    + (compact ? '' : '<p>' + p.notes + '</p>')
    + '<div class="card-foot"><b>' + money(p.price) + '</b>'
    + '<button class="btn-add" data-add="' + p.id + '">Add</button>'
    + '</div></div></article>';
}

/* ── Navigation ────────────────────────────────────────────────────── */
function nav() {
  return '<header class="header" id="site-header">'
    + '<button class="brand" data-route="home"><span class="brand-mark">MC</span><b>Maison Cacao</b></button>'
    + '<nav class="site-nav">'
    + '<button class="nav-link" data-route="home">Home</button>'
    + '<button class="nav-link" data-route="collections">Collections</button>'
    + '<button class="nav-link" data-jump="about">About</button>'
    + '<button class="nav-link" data-jump="gallery">Gallery</button>'
    + '<button class="nav-link" data-jump="visit">Visit</button>'
    + '</nav>'
    + '<button class="selection" data-bag>Selection <span class="bag-count">' + bag.length + '</span></button>'
    + '</header>';
}

/* ── Hero section ──────────────────────────────────────────────────── */
function heroHTML() {
  return '<section class="hero" id="home">'
    + '<div class="hero-bg"></div>'
    + '<div class="hero-particles" id="hero-particles"></div>'
    + '<div class="hero-inner">'
    + '<div class="hero-copy reveal-up">'
    + '<p class="eyebrow">Luxury chocolate atelier</p>'
    + '<h1>Chocolate,<br>made&nbsp;cinematic.</h1>'
    + '<p class="lead">Single-origin bars, glossy bonbons, and curated gifts crafted with slow conching, elegant restraint, and deep cocoa character.</p>'
    + '<div class="actions">'
    + '<button class="btn-primary" data-route="collections">Explore collections</button>'
    + '<button class="btn-ghost" data-jump="gallery">View gallery</button>'
    + '</div></div>'
    + '<div class="hero-visual reveal-scale">'
    + '<div class="hero-card"><img src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=85" alt="Luxury chocolate"></div>'
    + '<div class="hero-card-glow"></div>'
    + '</div></div>'
    + '<div class="hero-scroll-cue"><span>Scroll</span><div class="scroll-line"></div></div>'
    + '</section>';
}

/* ── Home page ─────────────────────────────────────────────────────── */
function home() {
  var rolling = products.slice(0,10).concat(products.slice(0,10)).map(function(p){ return card(p,true); }).join('');
  return nav()
    + '<main>'
    + heroHTML()
    + '<section class="metrics">'
    + '<div class="metric reveal-up" style="--d:.0s"><b>42</b><span>Origin-led recipes</span></div>'
    + '<div class="metric reveal-up" style="--d:.12s"><b>72h</b><span>Slow conched batches</span></div>'
    + '<div class="metric reveal-up" style="--d:.24s"><b>100%</b><span>Traceable cacao</span></div>'
    + '</section>'
    + '<section class="top10">'
    + '<div class="section-head reveal-up"><p class="eyebrow">Atelier favorites</p><h2>Top&nbsp;10 rolling selection</h2><p>A curated edit of the pieces our clients return for, again and again.</p></div>'
    + '<div class="carousel-3d-wrap" id="carousel-wrap">'
    + '<div class="carousel-3d" id="carousel-3d">' + rolling + '</div>'
    + '</div>'
    + '</section>'
    + '<section class="split">'
    + '<div class="split-copy reveal-left">'
    + '<p class="eyebrow">The snap and melt</p>'
    + '<h2>Polished shell,<br>velvet&nbsp;center.</h2>'
    + '<p>Every bar passes through four days of refinement — roasting, conching, tempering, and hand-finishing — before it earns the Maison Cacao mark.</p>'
    + '<button class="btn-primary" data-route="collections">Shop the collection</button>'
    + '</div>'
    + '<div class="split-media reveal-right">'
    + '<img src="https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1400&q=85" alt="Melted chocolate">'
    + '<div class="split-badge"><span>Est. 2009</span></div>'
    + '</div>'
    + '</section>'
    + '<section id="about" class="about">'
    + '<div class="about-inner">'
    + '<div class="about-media reveal-left"><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85" alt="Chocolatier at work"></div>'
    + '<div class="about-copy reveal-right">'
    + '<p class="eyebrow">Maison standard</p>'
    + '<h2>Quiet luxury,<br>precise&nbsp;craft.</h2>'
    + '<p>Maison Cacao is built around premium ingredients, careful finishing, and a calm visual language. Every interaction is intentional — from first glance to final unwrap.</p>'
    + '<div class="about-stats">'
    + '<div><strong>15+</strong><span>Years of craft</span></div>'
    + '<div><strong>28</strong><span>Origin partners</span></div>'
    + '<div><strong>3</strong><span>Master chocolatiers</span></div>'
    + '</div>'
    + '</div></div></section>'
    + '<section id="gallery" class="gallery">'
    + '<div class="section-head reveal-up"><p class="eyebrow">Gallery</p><h2>Dark, glossy, giftable.</h2></div>'
    + '<div class="gallery-grid">'
    + '<div class="gallery-item reveal-up" style="--d:.0s"><img src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85" alt="Chocolate"></div>'
    + '<div class="gallery-item reveal-up" style="--d:.12s"><img src="https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=900&q=85" alt="Dark bar"></div>'
    + '<div class="gallery-item reveal-up" style="--d:.24s"><img src="https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85" alt="Preparation"></div>'
    + '</div></section>'
    + '<section id="visit" class="visit">'
    + '<div class="visit-inner reveal-up">'
    + '<div><p class="eyebrow">Visit</p><h2>Tasting flights and elegant gifts.</h2><p>18 Cocoa Lane, Downtown. Monday to Saturday, 10&#8239;AM&nbsp;to&nbsp;8&#8239;PM.</p></div>'
    + '<a class="btn-primary" href="tel:+15550184">Call the store</a>'
    + '</div></section>'
    + '</main>'
    + footer() + bagPanel();
}

/* ── Collections page ──────────────────────────────────────────────── */
function collections() {
  var cats = ['All','Bars','Bonbons','Truffles','Gifts'];
  var visible = filter === 'All' ? products : products.filter(function(p){ return p.category === filter; });
  var filterBtns = cats.map(function(c){
    return '<button class="filter-btn' + (filter===c?' active':'') + '" data-filter="' + c + '">' + c + '</button>';
  }).join('');
  return nav()
    + '<main class="catalog">'
    + '<section class="catalog-hero reveal-up">'
    + '<p class="eyebrow">Collections</p>'
    + '<h1>Chocolate selected<br>with&nbsp;intention.</h1>'
    + '<p>Browse bars, bonbons, truffles, and gift boxes — each piece crafted for slow pleasure.</p>'
    + '</section>'
    + '<div class="filters reveal-up">' + filterBtns + '</div>'
    + '<section class="grid-products">' + visible.map(function(p){ return card(p,false); }).join('') + '</section>'
    + '</main>'
    + footer() + bagPanel();
}

/* ── Footer ────────────────────────────────────────────────────────── */
function footer() {
  return '<footer class="site-footer">'
    + '<div class="footer-inner">'
    + '<div class="footer-brand"><b>Maison Cacao</b><p>Luxury chocolate, crafted with restraint.</p></div>'
    + '<div class="footer-links">'
    + '<button data-route="home">Home</button>'
    + '<button data-route="collections">Collections</button>'
    + '<button data-jump="about">About</button>'
    + '</div></div>'
    + '<div class="footer-bottom"><span>&#169; 2026 Maison Cacao. All rights reserved.</span></div>'
    + '</footer>';
}

/* ── Bag panel ─────────────────────────────────────────────────────── */
function bagPanel() {
  var items = bag.length
    ? bag.map(function(p){
        return '<div class="bag-item">'
          + '<img src="' + p.img + '" alt="">'
          + '<div class="bag-info"><strong>' + p.name + '</strong><small>' + money(p.price) + '</small></div>'
          + '<button class="bag-remove" data-remove="' + p.id + '">&#215;</button>'
          + '</div>';
      }).join('')
    : '<p class="bag-empty">No chocolates selected yet.</p>';
  var total = bag.reduce(function(s,p){ return s+p.price; }, 0);
  return '<aside class="bag" id="bag">'
    + '<div class="bag-header"><h2>Selection</h2><button class="bag-close" data-close>&#215;</button></div>'
    + '<div class="bag-items">' + items + '</div>'
    + (bag.length ? '<div class="bag-footer"><span>Total</span><strong>' + money(total) + '</strong></div>' : '')
    + '</aside>';
}

/* ── Product detail modal ──────────────────────────────────────────── */
function openDetail(id) {
  var p = products.find(function(x){ return x.id === id; });
  if (!p) return;
  var backdrop = document.getElementById('modal-backdrop');
  var body     = document.getElementById('modal-body');
  if (!backdrop || !body) return;
  body.innerHTML = '<div class="modal-media"><img src="' + p.img.replace('w=900','w=1200') + '" alt="' + p.name + '"></div>'
    + '<div class="modal-info">'
    + '<p class="eyebrow">' + p.tag + '</p>'
    + '<h2>' + p.name + '</h2>'
    + '<p class="modal-notes">' + p.notes + '</p>'
    + '<div class="modal-specs">'
    + '<div class="spec-item"><span>Origin</span><strong>' + p.origin + '</strong></div>'
    + '<div class="spec-item"><span>Cocoa</span><strong>' + p.cocoa + '</strong></div>'
    + '<div class="spec-item"><span>Rating</span><strong>' + p.rating + ' &#9733;</strong></div>'
    + '<div class="spec-item"><span>Price</span><strong>' + money(p.price) + '</strong></div>'
    + '</div>'
    + '<div class="modal-craft"><p class="craft-label">Craftsmanship</p><p>' + p.craft + '</p></div>'
    + '<div class="modal-actions">'
    + '<button class="btn-primary" data-add="' + p.id + '" data-close-modal>Add to Selection</button>'
    + '<span class="modal-price">' + money(p.price) + '</span>'
    + '</div></div>';
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(function(){
    backdrop.querySelector('.modal-panel').classList.add('is-visible');
  });
  /* bind add button inside modal */
  backdrop.querySelector('[data-add]').onclick = function(){
    var prod = products.find(function(x){ return x.id === this.dataset.add; }, this);
    if (prod && !bag.some(function(x){ return x.id === prod.id; })) bag.push(prod);
    closeDetail();
    render();
    document.getElementById('bag').classList.add('open');
  };
}

function closeDetail() {
  var backdrop = document.getElementById('modal-backdrop');
  if (!backdrop) return;
  var panel = backdrop.querySelector('.modal-panel');
  if (panel) panel.classList.remove('is-visible');
  setTimeout(function(){ backdrop.classList.remove('is-open'); document.body.style.overflow = ''; }, 380);
}

/* ── Scroll reveal ─────────────────────────────────────────────────── */
function initReveal() {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add('is-revealed'); io.unobserve(e.target); }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right,.reveal-scale,.reveal-split').forEach(function(el){
    io.observe(el);
  });
  // Immediately reveal anything already in viewport (no scroll needed)
  setTimeout(function(){
    document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right,.reveal-scale,.reveal-split').forEach(function(el){
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('is-revealed');
      }
    });
  }, 100);
}

/* ── Custom luxury cursor — FLAGSHIP RESPONSIVE VERSION ─────────────── */
function initCursor() {
  var ring = document.getElementById('cursor-ring');
  var dot  = document.getElementById('cursor-dot');
  if (!ring || !dot) return;
  
  var mx=0, my=0, rx=0, ry=0, dx=0, dy=0;
  var isDragging = false;
  
  // Instant dot tracking with hardware acceleration
  document.addEventListener('mousemove', function(e){
    mx = e.clientX; 
    my = e.clientY;
    // Dot follows instantly - zero lag
    dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px, 0)';
  }, { passive: true });
  
  // Ring follows with refined easing - responsive but smooth
  (function tick(){
    if (!isDragging) {
      // Tighter easing (0.25 vs 0.10) for instant response
      dx = (mx - rx) * 0.25;
      dy = (my - ry) * 0.25;
      
      // Snap to position when very close (eliminate micro-lag)
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        rx = mx;
        ry = my;
      } else {
        rx += dx;
        ry += dy;
      }
    }
    ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px, 0)';
    requestAnimationFrame(tick);
  })();
  
  // Magnetic hover effect with precision
  function attachHover(){
    document.querySelectorAll('button,a,.card,.gallery-item,.filter-btn,.nav-link').forEach(function(el){
      el.addEventListener('mouseenter', function(){
        ring.classList.add('cursor-hover');
        dot.classList.add('cursor-hover');
        isDragging = false;
      });
      el.addEventListener('mouseleave', function(){
        ring.classList.remove('cursor-hover');
        dot.classList.remove('cursor-hover');
        isDragging = false;
      });
    });
  }
  
  // Handle drag states for carousel
  document.addEventListener('mousedown', function(){ isDragging = true; });
  document.addEventListener('mouseup', function(){ isDragging = false; });
  
  attachHover();
  window.__rebindCursor = attachHover;
}

/* ── Hero floating particles ───────────────────────────────────────── */
function initHeroParticles() {
  var c = document.getElementById('hero-particles');
  if (!c) return;
  c.innerHTML = '';
  for (var i=0; i<30; i++) {
    var p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = 'left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;width:'+(2+Math.random()*4)+'px;height:'+(2+Math.random()*4)+'px;animation-delay:'+Math.random()*9+'s;animation-duration:'+(7+Math.random()*10)+'s';
    c.appendChild(p);
  }
}

/* ── Hero mouse parallax ───────────────────────────────────────────── */
function initParallax() {
  var hero = document.querySelector('.hero');
  var bg   = document.querySelector('.hero-bg');
  var hc   = document.querySelector('.hero-card');
  if (!hero || !bg) return;
  hero.addEventListener('mousemove', function(e){
    var r  = hero.getBoundingClientRect();
    var nx = (e.clientX-r.left)/r.width  - 0.5;
    var ny = (e.clientY-r.top) /r.height - 0.5;
    bg.style.transform  = 'translate('+nx*-16+'px,'+ny*-10+'px) scale(1.06)';
    if (hc) hc.style.transform = 'translate('+nx*14+'px,'+ny*9+'px) rotate('+nx*1.8+'deg)';
  });
  hero.addEventListener('mouseleave', function(){
    bg.style.transform  = '';
    if (hc) hc.style.transform = '';
  });
}

/* ── Header scroll shrink ──────────────────────────────────────────── */
function initHeader() {
  var hdr = document.getElementById('site-header');
  if (!hdr) return;
  window.addEventListener('scroll', function(){
    hdr.classList.toggle('is-scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ── Number count-up animation for metrics ─────────────────────────── */
function initCounters() {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (!e.isIntersecting) return;
      var el  = e.target.querySelector('b');
      if (!el || el.dataset.counted) return;
      el.dataset.counted = '1';
      var raw   = el.textContent.trim();
      var num   = parseFloat(raw);
      var suffix = raw.replace(num,'');
      if (isNaN(num)) return;
      var start = performance.now();
      var dur   = 1600;
      (function step(now){
        var t = Math.min((now-start)/dur, 1);
        var ease = 1 - Math.pow(1-t, 3);
        el.textContent = (Math.round(num*ease*10)/10) + suffix;
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      })(start);
      io.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.metric').forEach(function(el){ io.observe(el); });
}

/* ── 3D Perspective Carousel ───────────────────────────────────────── */
function initCarousel() {
  var wrap  = document.getElementById('carousel-wrap');
  var track = document.getElementById('carousel-3d');
  if (!wrap || !track) return;

  var cards = Array.from(track.querySelectorAll('.card'));
  var N = cards.length;
  if (!N) return;

  // State
  var offset     = 0;          // current scroll offset in px (fractional)
  var velocity   = 0;          // momentum px/frame
  var autoSpeed  = 0.6;        // auto-scroll px per frame (positive = left)
  var isPaused   = false;
  var isDragging = false;
  var dragStartX = 0;
  var dragLastX  = 0;
  var dragVel    = 0;
  var lastDragT  = 0;
  var rafId      = null;
  var CARD_W     = 300;        // approximate card+gap width, recalc below
  var TOTAL_W    = 0;

  // Measure card width after layout
  function measure() {
    var c = cards[0];
    if (!c) return;
    CARD_W  = c.offsetWidth + 20; // 20 = gap
    TOTAL_W = CARD_W * N;
  }

  // Apply 3D perspective transform to each card based on its screen position
  function applyDepth() {
    var viewW   = wrap.offsetWidth;
    var centerX = viewW / 2;
    cards.forEach(function(card, idx) {
      var rect   = card.getBoundingClientRect();
      var wrapR  = wrap.getBoundingClientRect();
      var cardCX = rect.left - wrapR.left + rect.width / 2;
      var dist   = (cardCX - centerX) / centerX; // -1..1
      var absDist = Math.abs(dist);
      // Scale: center = 1.0, edges = 0.82
      var scale  = 1 - absDist * 0.18;
      // RotateY: cards curve away from center
      var rotY   = dist * -22;
      // TranslateZ: center pops forward
      var tz     = (1 - absDist) * 32 - 16;
      // Brightness: center brightest
      var bright = 0.72 + (1 - absDist) * 0.28;
      card.style.transform = 'perspective(900px) rotateY(' + rotY + 'deg) scale(' + scale + ') translateZ(' + tz + 'px)';
      card.style.filter    = 'brightness(' + bright + ')';
      card.style.zIndex    = Math.round((1 - absDist) * 10);
      card.style.transition = isDragging ? 'none' : 'transform 0.18s cubic-bezier(0.16,1,0.3,1), filter 0.18s, box-shadow 0.18s';
    });
  }

  // Set the CSS translateX on the track and apply depth
  function setPos() {
    // Infinite loop: clamp offset within [0, TOTAL_W)
    if (TOTAL_W > 0) {
      offset = ((offset % TOTAL_W) + TOTAL_W) % TOTAL_W;
    }
    // We duplicate cards visually by wrapping: shift by -offset
    track.style.transform = 'translateX(' + (-offset) + 'px)';
    applyDepth();
  }

  // Animation loop
  function loop() {
    rafId = requestAnimationFrame(loop);
    if (!isDragging) {
      if (!isPaused) {
        // Auto-scroll with gentle easing
        offset += autoSpeed + velocity * 0.85;
        velocity *= 0.96; // friction
      } else {
        // Just apply inertia decay while paused (drag release)
        offset += velocity;
        velocity *= 0.92;
      }
    }
    setPos();
  }

  // Init: duplicate cards for seamless loop
  function buildLoop() {
    // Clone cards to fill 3x so there's always content on both sides
    var originals = Array.from(track.querySelectorAll('.card'));
    originals.forEach(function(c) {
      var cl = c.cloneNode(true);
      cl.setAttribute('aria-hidden','true');
      track.appendChild(cl);
    });
    originals.forEach(function(c) {
      var cl = c.cloneNode(true);
      cl.setAttribute('aria-hidden','true');
      track.insertBefore(cl, track.firstChild);
    });
    // Re-collect all cards
    cards.length = 0;
    Array.from(track.querySelectorAll('.card')).forEach(function(c){ cards.push(c); });
    N = cards.length;
    measure();
    // Start offset in the middle set
    offset = CARD_W * (N / 3);
  }
  buildLoop();

  // Hover pause
  wrap.addEventListener('mouseenter', function(){ isPaused = true; });
  wrap.addEventListener('mouseleave', function(){
    if (!isDragging) {
      isPaused = false;
      velocity = 0; // snap back to auto-scroll smoothly
    }
  });

  // Mouse drag
  wrap.addEventListener('mousedown', function(e){
    isDragging = true;
    isPaused   = true;
    dragStartX = e.clientX;
    dragLastX  = e.clientX;
    dragVel    = 0;
    lastDragT  = performance.now();
    wrap.style.cursor = 'grabbing';
    e.preventDefault();
  });
  window.addEventListener('mousemove', function(e){
    if (!isDragging) return;
    var now  = performance.now();
    var dx   = dragLastX - e.clientX;
    var dt   = now - lastDragT;
    dragVel  = dt > 0 ? dx / dt * 16 : 0; // px per frame
    offset  += dx;
    dragLastX = e.clientX;
    lastDragT = now;
    setPos();
  });
  window.addEventListener('mouseup', function(){
    if (!isDragging) return;
    isDragging = false;
    wrap.style.cursor = '';
    // Release inertia
    velocity = dragVel * 1.4;
    isPaused = false;
  });

  // Touch drag
  var touchStartX = 0, touchLastX = 0, touchVel = 0, lastTouchT = 0;
  wrap.addEventListener('touchstart', function(e){
    isDragging = true;
    isPaused   = true;
    touchStartX = e.touches[0].clientX;
    touchLastX  = touchStartX;
    touchVel    = 0;
    lastTouchT  = performance.now();
  }, { passive: true });
  wrap.addEventListener('touchmove', function(e){
    if (!isDragging) return;
    var now = performance.now();
    var dx  = touchLastX - e.touches[0].clientX;
    var dt  = now - lastTouchT;
    touchVel   = dt > 0 ? dx / dt * 16 : 0;
    offset    += dx;
    touchLastX = e.touches[0].clientX;
    lastTouchT = now;
    setPos();
  }, { passive: true });
  wrap.addEventListener('touchend', function(){
    isDragging = false;
    velocity   = touchVel * 1.4;
    isPaused   = false;
  });

  // Rebind detail handlers on cloned cards
  track.addEventListener('click', function(e){
    var btn = e.target.closest('.btn-quickview,.btn-add,[data-add]');
    if (!btn) {
      var card = e.target.closest('.card[data-pid]');
      if (card && typeof openDetail === 'function') openDetail(card.dataset.pid);
    }
  });

  // Start
  measure();
  setPos();
  loop();
}

/* ── Render ────────────────────────────────────────────────────────── */
function render() {
  root.innerHTML = route === 'collections' ? collections() : home();
  bind();
  initReveal();
  initHeroParticles();
  initParallax();
  initHeader();
  initCounters();
  if (route === 'home') initCarousel();
  if (window.__rebindCursor) window.__rebindCursor();
}

/* ── Page transition ───────────────────────────────────────────────── */
function go(next) {
  var proceed = function() {
    route = next;
    history.pushState(null, '', next==='collections' ? 'collections.html' : 'index.html');
    render();
    window.scrollTo(0,0);
  };
  if (typeof window.__chocolateTransition === 'function') {
    window.__chocolateTransition(proceed);
  } else {
    proceed();
  }
}

/* ── Event binding ─────────────────────────────────────────────────── */
function bind() {
  /* routing */
  document.querySelectorAll('[data-route]').forEach(function(el){
    el.onclick = function(){ go(el.dataset.route); };
  });
  document.querySelectorAll('[data-jump]').forEach(function(el){
    el.onclick = function(){
      if (route !== 'home') { go('home'); setTimeout(function(){ var t = document.getElementById(el.dataset.jump); if(t) t.scrollIntoView({behavior:'smooth'}); }, 600); }
      else { var t = document.getElementById(el.dataset.jump); if(t) t.scrollIntoView({behavior:'smooth'}); }
    };
  });

  /* bag */
  document.querySelectorAll('[data-add]').forEach(function(el){
    el.onclick = function(e){
      e.stopPropagation();
      var p = products.find(function(x){ return x.id === el.dataset.add; });
      if (p && !bag.some(function(x){ return x.id === p.id; })) bag.push(p);
      render();
      document.getElementById('bag').classList.add('open');
    };
  });
  document.querySelectorAll('[data-filter],.filter-btn').forEach(function(el){
    el.onclick = function(){ filter = el.dataset.filter; render(); };
  });
  var bagBtn  = document.querySelector('[data-bag]');
  var closeBtn = document.querySelector('[data-close],.bag-close');
  if (bagBtn)   bagBtn.addEventListener('click', function(){ document.getElementById('bag').classList.add('open'); });
  if (closeBtn) closeBtn.addEventListener('click', function(){ document.getElementById('bag').classList.remove('open'); });
  document.querySelectorAll('[data-remove],.bag-remove').forEach(function(el){
    el.onclick = function(){
      bag = bag.filter(function(p){ return p.id !== el.dataset.remove; });
      render();
      document.getElementById('bag').classList.add('open');
    };
  });

  /* product detail */
  document.querySelectorAll('[data-detail],.btn-quickview').forEach(function(el){
    el.onclick = function(e){
      e.stopPropagation();
      openDetail(el.dataset.detail || el.closest('[data-pid]').dataset.pid);
    };
  });
  document.querySelectorAll('.card').forEach(function(el){
    el.addEventListener('click', function(e){
      if (e.target.closest('[data-add],.btn-quickview')) return;
      openDetail(el.dataset.pid);
    });
  });

  /* modal close */
  var mb = document.getElementById('modal-backdrop');
  var mc = document.getElementById('modal-close');
  if (mc) mc.onclick = closeDetail;
  if (mb) mb.onclick = function(e){ if (e.target === mb) closeDetail(); };

  /* keyboard close */
  document.addEventListener('keydown', function(e){ if (e.key==='Escape') closeDetail(); });
}

/* ── Bootstrap ─────────────────────────────────────────────────────── */
render();
initCursor();

console.log('App.js initialized, root content:', document.getElementById('root')?.innerHTML?.length);

// Emergency fallback: if loader is still blocking after 15 seconds, force remove it
setTimeout(function() {
  var loader = document.querySelector('[data-chocolate-loader]');
  if (loader && document.body.contains(loader)) {
    console.warn('Emergency: forcing loader removal');
    loader.remove();
    document.body.classList.remove('is-loading');
  }
}, 15000);
