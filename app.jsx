const { useEffect, useMemo, useState } = React;

const products = [
  { id: 'ecuador-72', name: 'Ecuador 72% Origin Bar', category: 'Bars', tag: 'Single Origin', price: 12, rating: 4.9, img: 'https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=900&q=85', notes: 'Red fruit, roasted almond, deep cocoa.' },
  { id: 'madagascar-68', name: 'Madagascar Sambirano', category: 'Bars', tag: 'Bright Finish', price: 13, rating: 4.8, img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85', notes: 'Raspberry, citrus, clean acidity.' },
  { id: 'pistachio-rose', name: 'Pistachio Rose Slab', category: 'Bars', tag: 'Limited', price: 16, rating: 4.8, img: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=900&q=85', notes: 'Silky white chocolate, pistachio, rose.' },
  { id: 'sea-salt-caramel', name: 'Sea Salt Dark Caramel', category: 'Bars', tag: 'Classic', price: 11, rating: 4.7, img: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85', notes: 'Maldon salt, dark toffee, caramel.' },
  { id: 'ocumare-75', name: 'Venezuelan Ocumare 75%', category: 'Bars', tag: 'Rare Cacao', price: 15, rating: 4.9, img: 'https://images.unsplash.com/photo-1548907040-4d42b52145ca?auto=format&fit=crop&w=900&q=85', notes: 'Honey, plum, warm tobacco.' },
  { id: 'ruby-crunch', name: 'Ruby Berry Crunch', category: 'Bars', tag: 'Ruby', price: 15, rating: 4.6, img: 'https://images.unsplash.com/photo-1517093157656-b9ec691c27d1?auto=format&fit=crop&w=900&q=85', notes: 'Tart berry, yogurt, crisp pearls.' },
  { id: 'espresso-cardamom', name: 'Espresso Cardamom Bar', category: 'Bars', tag: 'Infusion', price: 13, rating: 4.7, img: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?auto=format&fit=crop&w=900&q=85', notes: 'Espresso, cardamom, earthy cocoa.' },
  { id: 'bonbon-noir', name: 'Noir Ganache Bonbons', category: 'Bonbons', tag: 'Ganache', price: 24, rating: 4.9, img: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=900&q=85', notes: 'Glossy shells, slow cream ganache.' },
  { id: 'hazelnut-praline', name: 'Hazelnut Praline Bonbons', category: 'Bonbons', tag: 'Praline', price: 26, rating: 4.8, img: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=85', notes: 'Piedmont hazelnut, crisp wafer.' },
  { id: 'champagne-truffle', name: 'Champagne Truffles', category: 'Truffles', tag: 'Celebration', price: 28, rating: 4.9, img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85', notes: 'Cream, cocoa dust, champagne finish.' },
  { id: 'cocoa-dusted', name: 'Cocoa Dusted Truffles', category: 'Truffles', tag: 'Velvet', price: 22, rating: 4.7, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85', notes: 'Soft center, bitter cocoa powder.' },
  { id: 'atelier-box', name: 'Atelier Gift Box', category: 'Gifts', tag: 'Signature', price: 48, rating: 4.9, img: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?auto=format&fit=crop&w=900&q=85', notes: 'Bars, bonbons, truffles, tasting card.' },
  { id: 'origin-library', name: 'Single Origin Library', category: 'Gifts', tag: 'Collector', price: 58, rating: 4.8, img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85', notes: 'Six origins, guided tasting notes.' },
  { id: 'dark-flight', name: 'Dark Chocolate Flight', category: 'Gifts', tag: 'Tasting', price: 38, rating: 4.7, img: 'https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=900&q=85', notes: 'From 64% to 85%, balanced bitterness.' },
  { id: 'caramel-box', name: 'Salted Caramel Box', category: 'Bonbons', tag: 'Best Seller', price: 30, rating: 4.9, img: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85', notes: 'Deep caramel, dark shell, sea salt.' },
  { id: 'winter-keepsake', name: 'Winter Keepsake Chest', category: 'Gifts', tag: 'Seasonal', price: 64, rating: 4.8, img: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=85', notes: 'Spice bars, truffles, wooden box.' }
];

const categories = ['All', 'Bars', 'Bonbons', 'Truffles', 'Gifts'];
const topTen = products.slice(0, 10);

function App() {
  const initialRoute = document.body.dataset.startRoute || (location.pathname.includes('collections') ? 'collections' : 'home');
  const [route, setRoute] = useState(initialRoute);
  const [transitioning, setTransitioning] = useState(false);
  const [intro, setIntro] = useState(initialRoute === 'home');
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    if (!intro) return;
    const timer = setTimeout(() => setIntro(false), 2800);
    return () => clearTimeout(timer);
  }, [intro]);

  const navigate = (nextRoute, section) => {
    setTransitioning(true);
    setTimeout(() => {
      setRoute(nextRoute);
      history.pushState(null, '', nextRoute === 'collections' ? 'collections.html' : 'index.html');
      setTransitioning(false);
      setTimeout(() => {
        if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 40);
    }, 540);
  };

  const addToBag = (product) => {
    setBag((items) => items.some((item) => item.id === product.id) ? items : [...items, product]);
    setBagOpen(true);
  };

  return (
    <>
      {intro && <IntroExperience />}
      <TransitionVeil active={transitioning} />
      <Header route={route} navigate={navigate} count={bag.length} openBag={() => setBagOpen(true)} />
      {route === 'collections' ? <Collections addToBag={addToBag} /> : <Home navigate={navigate} addToBag={addToBag} />}
      <SelectionPanel open={bagOpen} items={bag} close={() => setBagOpen(false)} remove={(id) => setBag((items) => items.filter((item) => item.id !== id))} />
      <Footer />
    </>
  );
}

function Header({ route, navigate, count, openBag }) {
  const navItem = 'text-sm font-extrabold tracking-wide text-white/78 transition hover:text-champagne';
  return (
    <header className="fixed left-1/2 top-4 z-40 w-[min(1180px,calc(100%_-_24px))] -translate-x-1/2 rounded-full border border-white/15 bg-ink/64 px-3 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <button onClick={() => navigate('home')} className="flex items-center gap-3 text-white">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-champagne text-xs font-black text-ink">MC</span>
          <span className="hidden font-black sm:block">Maison Cacao</span>
        </button>
        <nav className="hidden items-center gap-7 lg:flex">
          <button className={navItem} onClick={() => navigate('home')}>Home</button>
          <button className={navItem} onClick={() => navigate('collections')}>Collections</button>
          <button className={navItem} onClick={() => navigate('home', 'about')}>About</button>
          <button className={navItem} onClick={() => navigate('home', 'gallery')}>Gallery</button>
          <button className={navItem} onClick={() => navigate('home', 'visit')}>Visit</button>
        </nav>
        <button onClick={openBag} className="rounded-full bg-champagne px-5 py-3 text-sm font-black text-ink transition hover:-translate-y-0.5 hover:bg-white">
          Selection <span className="ml-2 rounded-full bg-ink px-2 py-1 text-xs text-white">{count}</span>
        </button>
      </div>
    </header>
  );
}

function IntroExperience() {
  return (
    <div className="intro-film fixed inset-0 z-50 grid place-items-center overflow-hidden bg-ink text-cream">
      <div className="intro-chocolate-sphere" />
      <div className="intro-splash" />
      <div className="absolute bottom-[9vh] text-center">
        <div className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-full bg-champagne text-xs font-black text-ink">MC</div>
        <h1 className="font-display text-[clamp(3rem,9vw,8rem)] leading-none">Maison Cacao</h1>
      </div>
    </div>
  );
}

function TransitionVeil({ active }) {
  return <div className={`chocolate-veil fixed inset-0 z-50 pointer-events-none ${active ? 'is-active' : ''}`} />;
}

function Home({ navigate, addToBag }) {
  return (
    <main>
      <Hero navigate={navigate} />
      <Metrics />
      <TopTen addToBag={addToBag} />
      <CraftStory navigate={navigate} />
      <About />
      <Gallery />
      <Visit />
    </main>
  );
}

function Hero({ navigate }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-ink px-5 pb-16 pt-32 text-white sm:px-8 lg:px-10">
      <img className="absolute inset-0 h-full w-full object-cover opacity-55" src="https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=1800&q=85" alt="Premium chocolate bar and cocoa" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_20%,rgba(217,173,99,.24),transparent_28%),linear-gradient(90deg,rgba(22,9,10,.96),rgba(22,9,10,.58),rgba(22,9,10,.2))]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-10rem)] w-full max-w-7xl items-end gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-3xl pb-8">
          <p className="mb-5 text-xs font-black uppercase tracking-[0.32em] text-champagne">Luxury chocolate atelier</p>
          <h1 className="font-display text-[clamp(4.2rem,12vw,10.5rem)] font-bold leading-[.88]">Chocolate, made cinematic.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/76">Single-origin bars, glossy bonbons, and curated gifts crafted with slow conching, elegant restraint, and deep cocoa character.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => navigate('collections')} className="rounded-full bg-champagne px-7 py-4 text-sm font-black text-ink transition hover:-translate-y-1 hover:bg-white">Explore collections</button>
            <button onClick={() => navigate('home', 'gallery')} className="rounded-full border border-white/28 px-7 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:border-champagne hover:text-champagne">View gallery</button>
          </div>
        </div>
        <div className="hero-product mb-6 hidden min-h-[520px] rounded-[2rem] border border-white/12 bg-white/7 p-6 shadow-luxury backdrop-blur md:block">
          <div className="h-full rounded-[1.5rem] bg-[url('https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center" />
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="grid border-b border-ink/10 bg-cream md:grid-cols-3">
      {[['42', 'origin-led recipes'], ['72h', 'slow conched batches'], ['100%', 'traceable cacao']].map(([value, label]) => (
        <div key={label} className="border-ink/10 px-6 py-12 text-center md:border-r">
          <strong className="block font-display text-6xl text-rosewood">{value}</strong>
          <span className="mt-3 block text-sm font-black uppercase tracking-[0.18em] text-ink/58">{label}</span>
        </div>
      ))}
    </section>
  );
}

function TopTen({ addToBag }) {
  const rolling = [...topTen, ...topTen];
  return (
    <section className="overflow-hidden bg-[linear-gradient(135deg,#16090a,#351616_55%,#120607)] py-24 text-white">
      <div className="mx-auto mb-12 max-w-3xl px-5 text-center">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-champagne">Atelier favorites</p>
        <h2 className="font-display text-5xl leading-none md:text-7xl">Top 10 rolling selection</h2>
        <p className="mt-5 text-white/68">A smooth moving edit of the pieces customers ask for again and again.</p>
      </div>
      <div className="rolling-window">
        <div className="rolling-track">
          {rolling.map((product, index) => <ProductCard key={`${product.id}-${index}`} product={product} compact addToBag={addToBag} />)}
        </div>
      </div>
    </section>
  );
}

function CraftStory({ navigate }) {
  return (
    <section className="grid items-center gap-10 bg-cream px-5 py-24 lg:grid-cols-2 lg:px-10">
      <div className="mx-auto max-w-xl">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.28em] text-rosewood">The snap and melt</p>
        <h2 className="font-display text-5xl leading-none md:text-7xl">Polished shell, velvet center.</h2>
        <p className="mt-6 text-lg leading-8 text-ink/68">We keep the experience refined: restrained motion, beautiful photography, confident spacing, and products that feel desirable without visual noise.</p>
        <button onClick={() => navigate('collections')} className="mt-8 rounded-full bg-ink px-7 py-4 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-rosewood">Shop the collection</button>
      </div>
      <div className="overflow-hidden rounded-[2rem] shadow-luxury">
        <img className="aspect-[5/4] object-cover" src="https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1400&q=85" alt="Melted chocolate preparation" />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-[#fbefe0] px-5 py-24 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <img className="rounded-[2rem] shadow-luxury" src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85" alt="Chocolatier preparing cake" />
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.28em] text-rosewood">Maison standard</p>
          <h2 className="font-display text-5xl leading-none md:text-7xl">Quiet luxury, precise craft.</h2>
          <p className="mt-6 text-lg leading-8 text-ink/68">Maison Cacao is built around premium ingredients, careful finishing, and a calm visual language. Every interaction should feel intentional, from the opening motion to the final product choice.</p>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=85'
  ];
  return (
    <section id="gallery" className="bg-ink px-5 py-24 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.28em] text-champagne">Gallery</p>
            <h2 className="font-display text-5xl leading-none md:text-7xl">Dark, glossy, giftable.</h2>
          </div>
          <p className="max-w-md text-white/62">A focused visual system with rich chocolate texture, warm highlights, and room for products to breathe.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {images.map((img) => <img key={img} className="aspect-[4/5] rounded-[1.5rem] object-cover shadow-2xl" src={img} alt="Maison Cacao gallery" />)}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="bg-cream px-5 py-24 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-ink/10 bg-white p-8 shadow-luxury md:grid-cols-[1fr_auto] md:p-12">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.28em] text-rosewood">Visit</p>
          <h2 className="font-display text-5xl leading-none">Tasting flights and elegant gifts.</h2>
          <p className="mt-5 text-ink/62">18 Cocoa Lane, Downtown. Monday to Saturday, 10 AM to 8 PM.</p>
        </div>
        <a className="self-end rounded-full bg-ink px-7 py-4 text-center text-sm font-black text-white transition hover:bg-rosewood" href="tel:+15550184">Call store</a>
      </div>
    </section>
  );
}

function Collections({ addToBag }) {
  const [category, setCategory] = useState('All');
  const visible = useMemo(() => category === 'All' ? products : products.filter((product) => product.category === category), [category]);
  return (
    <main className="bg-cream pt-28">
      <section className="px-5 py-20 text-center lg:px-10">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-rosewood">Collections</p>
        <h1 className="mx-auto max-w-4xl font-display text-6xl leading-none md:text-8xl">Chocolate selected with intention.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink/62">Browse bars, bonbons, truffles, and gift boxes in a clean catalog designed for easy scanning.</p>
      </section>
      <section className="px-5 pb-24 lg:px-10">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-5 py-3 text-sm font-black transition ${category === item ? 'bg-ink text-white' : 'bg-white text-ink/68 hover:bg-champagne hover:text-ink'}`}>{item}</button>)}
        </div>
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => <ProductCard key={product.id} product={product} addToBag={addToBag} />)}
        </div>
      </section>
    </main>
  );
}

function ProductCard({ product, compact = false, addToBag }) {
  return (
    <article className={`group overflow-hidden rounded-[1.35rem] border border-ink/10 bg-white shadow-[0_18px_60px_rgba(22,9,10,.08)] transition duration-500 hover:-translate-y-2 hover:shadow-luxury ${compact ? 'w-[280px] shrink-0' : ''}`}>
      <div className="overflow-hidden bg-ink">
        <img className="aspect-[4/3] object-cover transition duration-700 group-hover:scale-105" src={product.img} alt={product.name} />
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-[.68rem] font-black uppercase tracking-[0.18em] text-rosewood">{product.tag}</span>
          <span className="text-sm font-black text-champagne">{product.rating}</span>
        </div>
        <h3 className="font-display text-2xl leading-tight text-ink">{product.name}</h3>
        {!compact && <p className="mt-3 min-h-12 text-sm leading-6 text-ink/58">{product.notes}</p>}
        <div className="mt-5 flex items-center justify-between">
          <strong className="text-lg">${product.price}</strong>
          <button onClick={() => addToBag(product)} className="rounded-full bg-ink px-4 py-2 text-xs font-black text-white transition hover:bg-rosewood">Add</button>
        </div>
      </div>
    </article>
  );
}

function SelectionPanel({ open, items, close, remove }) {
  return (
    <aside className={`fixed right-4 top-24 z-50 w-[min(420px,calc(100%-32px))] rounded-[1.5rem] border border-ink/10 bg-white p-5 shadow-luxury transition duration-300 ${open ? 'translate-x-0 opacity-100' : 'translate-x-8 pointer-events-none opacity-0'}`}>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-3xl">Selection</h2>
        <button onClick={close} className="rounded-full bg-ink px-4 py-2 text-xs font-black text-white">Close</button>
      </div>
      {items.length === 0 ? <p className="text-ink/58">No chocolates selected yet.</p> : <div className="grid gap-3">{items.map((item) => <div key={item.id} className="flex items-center gap-3 rounded-xl bg-cream p-3"><img className="h-14 w-14 rounded-lg object-cover" src={item.img} alt="" /><div className="min-w-0 flex-1"><strong className="block truncate text-sm">{item.name}</strong><span className="text-xs text-ink/58">${item.price}</span></div><button onClick={() => remove(item.id)} className="text-xs font-black text-rosewood">Remove</button></div>)}</div>}
    </aside>
  );
}

function Footer() {
  return <footer className="flex flex-col gap-2 bg-ink px-6 py-9 text-sm font-bold text-white/72 md:flex-row md:items-center md:justify-between"><span>Maison Cacao</span><span>Luxury chocolate, crafted with restraint.</span></footer>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
