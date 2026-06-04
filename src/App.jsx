import { useState, useEffect } from 'react';
import './App.css';

// SVG Icons Component Definitions
const Icons = {
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
  ),
  Close: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
  ),
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
  ),
  Mail: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  ),
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Star: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="var(--accent-gold)" stroke="var(--accent-gold)" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  Electrical: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
  ),
  Sanitary: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  ),
  Shield: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  ),
  Tag: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l4.58-4.58c.94-.94.94-2.48 0-3.42L12 2z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
  ),
  Award: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
  ),
  Truck: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
  ),
  UserCheck: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>
  ),
  MessageSquare: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  )
};

// Featured Products Database
const PRODUCTS = [
  {
    id: 1,
    name: 'Aura Smart Touch Switch',
    category: 'Switches & Sockets',
    division: 'electrical',
    image: '/product_switch.png',
    desc: 'Tempered glass touch panel with ambient LED indicator and smart home automation.'
  },
  {
    id: 2,
    name: 'Aero Gold Basin Mixer',
    category: 'Faucets',
    division: 'sanitary',
    image: '/product_faucet.png',
    desc: 'Matte black body with 24k brushed gold accents. Precision ceramic cartridge.'
  },
  {
    id: 3,
    name: 'Vortex LED Pendant Light',
    category: 'LED Lighting',
    division: 'electrical',
    image: '/product_led.png',
    desc: 'Geometric architectural suspension lamp with brushed gold finish.'
  },
  {
    id: 4,
    name: 'Privé Smart Bidet Toilet',
    category: 'Toilets',
    division: 'sanitary',
    image: '/product_toilet.png',
    desc: 'Intelligent rimless ceramic toilet with automatic flush and heated seat.'
  },
  {
    id: 5,
    name: 'Elite Heavy-Duty Copper Cable',
    category: 'Wires & Cables',
    division: 'electrical',
    image: '/division_electrical.png',
    desc: '99.9% pure electrolytic grade copper wires with flame retardant shielding.'
  },
  {
    id: 6,
    name: 'Starlight Thermostatic Shower',
    category: 'Showers',
    division: 'sanitary',
    image: '/division_sanitary.png',
    desc: 'Multi-flow ceiling mount shower with automatic temperature stabilization.'
  }
];

// Project Gallery Database
const GALLERY = [
  { id: 1, type: 'residential', title: 'Luxury Villa Living Room', image: '/product_led.png' },
  { id: 2, type: 'bathroom', title: 'Premium Gold Master Suite', image: '/product_faucet.png' },
  { id: 3, type: 'commercial', title: 'Tech Hub Corporate Lobby', image: '/division_electrical.png' },
  { id: 4, type: 'industrial', title: 'Automated Power Distribution', image: '/hero_luxury_bg.png' },
  { id: 5, type: 'bathroom', title: 'Minimalist Smart Washroom', image: '/product_toilet.png' },
  { id: 6, type: 'residential', title: 'Smart Home Automation Suite', image: '/product_switch.png' },
];

// Hero Auto-sliding Products Database
const HERO_SHOWCASE_ITEMS = [
  {
    name: 'Aero Gold Basin Mixer',
    category: 'Premium Faucets',
    division: 'Sanitary & Bath',
    image: '/product_faucet.png',
    tagline: '24k gold-brushed luxury brassware',
    bg: '/division_sanitary.png'
  },
  {
    name: 'Aura Smart Touch Switch',
    category: 'Modular Switches',
    division: 'Electrical',
    image: '/product_switch.png',
    tagline: 'Tempered glass touch control',
    bg: '/division_electrical.png'
  },
  {
    name: 'Privé Smart Toilet',
    category: 'Smart Sanitaryware',
    division: 'Sanitary & Bath',
    image: '/product_toilet.png',
    tagline: 'Automatic heated bidet systems',
    bg: '/division_sanitary.png'
  },
  {
    name: 'Vortex LED Pendant Light',
    category: 'Designer Lighting',
    division: 'Electrical',
    image: '/product_led.png',
    tagline: 'Minimalist geometric aesthetic',
    bg: '/division_electrical.png'
  }
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDivision, setActiveDivision] = useState('electrical');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [scrolled, setScrolled] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  // Auto moving hero slideshow items
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % HERO_SHOWCASE_ITEMS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', division: 'general', message: '' });
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', phone: '', qty: '1', remarks: '' });

  // Scroll effect to shrink navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const handleIntersect = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  // Form Handlers
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', division: 'general', message: '' });
    }, 5000);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setInquiryProduct(null);
      setInquiryForm({ name: '', email: '', phone: '', qty: '1', remarks: '' });
    }, 5000);
  };

  return (
    <>
      {/* Premium Header / Navigation */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <a href="#" className="logo-container">
            <span className="logo-main">MARWAR</span>
            <span className="logo-sub">Electrical & Sanitary</span>
          </a>

          <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#categories" onClick={() => setMobileMenuOpen(false)}>Categories</a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)}>Products</a>
            <a href="#why-choose" onClick={() => setMobileMenuOpen(false)}>Why Us</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="nav-cta">Contact Us</a>
          </nav>

          <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <Icons.Close /> : <Icons.Menu />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-container">
          {HERO_SHOWCASE_ITEMS.map((item, idx) => (
            <div 
              key={idx}
              className={`hero-bg-slide ${currentHeroIndex === idx ? 'active' : ''}`}
              style={{ backgroundImage: `url('${item.bg}')` }}
            ></div>
          ))}
          <div className="hero-overlay"></div>
        </div>

        {/* Floating Auto-moving Products Track (Left to Right) */}
        <div className="hero-scrolling-products-track">
          <div className="hero-scrolling-products-list">
            {[
              '/product_faucet.png',
              '/product_switch.png',
              '/product_toilet.png',
              '/product_led.png',
              '/division_sanitary.png',
              '/division_electrical.png',
              '/product_faucet.png',
              '/product_switch.png',
              '/product_toilet.png',
              '/product_led.png',
              '/division_sanitary.png',
              '/division_electrical.png'
            ].map((img, idx) => (
              <div key={idx} className="hero-floating-item">
                <img src={img} alt="Floating product item" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        <div className="container hero-container">
          <div className="hero-content animate-fade-in">
            <span className="hero-tag">DIRECT AUTHORIZED DEALER - BEST PRICING</span>
            <h1 className="hero-title">
              Your Trusted Partner for <br />
              <span className="highlight-gold">Electrical & Sanitary</span> Solutions
            </h1>
            <p className="hero-subheadline">
              Bringing premium quality electrical wires, switches, LED lighting, and designer bathroom fittings directly to your homes, commercial shops, and local building projects.
            </p>
            <div className="hero-actions">
              <a href="#categories" className="btn-primary">Explore Products</a>
              <a href="#contact" className="btn-secondary">Contact Us</a>
            </div>
          </div>
        </div>
        <div className="hero-bottom-bar"></div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about-section container reveal-on-scroll">
        <div className="about-grid">
          <div className="about-text-content">
            <span className="section-label">ABOUT MARWAR</span>
            <h2 className="section-title">Bringing City-Grade Premium Quality to Our Village & Town</h2>
            <p className="about-description">
              At Marwar, we believe that every home deserves top-tier electrical safety and premium bathroom comfort. Located right at the heart of our community, we bridge the gap by bringing leading global brands and certified genuine products to your doorstep at direct wholesale-level rates.
            </p>
            <p className="about-description">
              Whether you are building a new family house in the village, wiring a local agricultural setup, or managing a large-scale commercial installation in the city, our specialists ensure you get complete warranty support, official guidance, and unmatched quality.
            </p>
            <div className="about-badges">
              <div className="about-badge">
                <span className="badge-number">15+</span>
                <span className="badge-text">Years of Excellence</span>
              </div>
              <div className="about-badge">
                <span className="badge-number">10K+</span>
                <span className="badge-text">Happy Clients</span>
              </div>
            </div>
          </div>

          <div className="about-stats-grid">
            <div className="stat-card glass-panel">
              <div className="stat-icon-wrapper">
                <Icons.Shield />
              </div>
              <h3>100% Genuine</h3>
              <p>Direct from verified manufacturers and global brands with complete warranties.</p>
            </div>
            <div className="stat-card glass-panel">
              <div className="stat-icon-wrapper">
                <Icons.Award />
              </div>
              <h3>Luxury Grades</h3>
              <p>Engineered for high-end residential, hotel, and architectural projects.</p>
            </div>
            <div className="stat-card glass-panel">
              <div className="stat-icon-wrapper">
                <Icons.UserCheck />
              </div>
              <h3>Expert Advisory</h3>
              <p>Consultations to help you match technical specifications with design visuals.</p>
            </div>
            <div className="stat-card glass-panel">
              <div className="stat-icon-wrapper">
                <Icons.MessageSquare />
              </div>
              <h3>Elite Support</h3>
              <p>Dedicated customer service for builders, engineers, and individual buyers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Division Section */}
      <section id="categories" className="categories-section reveal-on-scroll">
        <div className="container">
          <div className="section-header-center">
            <span className="section-label">OUR COLLECTIONS</span>
            <h2 className="section-title">Explore Our Dual Division Catalog</h2>
            <p className="section-subtitle">Switch between our Electrical and Sanitary divisions to explore our specialized premium offerings.</p>
          </div>

          <div className="division-tabs">
            <button 
              className={`division-tab ${activeDivision === 'electrical' ? 'active' : ''}`}
              onClick={() => setActiveDivision('electrical')}
            >
              <Icons.Electrical />
              <span>Electrical Division</span>
            </button>
            <button 
              className={`division-tab ${activeDivision === 'sanitary' ? 'active' : ''}`}
              onClick={() => setActiveDivision('sanitary')}
            >
              <Icons.Sanitary />
              <span>Sanitary Division</span>
            </button>
          </div>

          {/* Division Panels */}
          <div className="division-content-wrapper">
            {activeDivision === 'electrical' ? (
              <div className="division-grid animate-scale">
                <div className="division-banner-card" style={{ backgroundImage: "url('/division_electrical.png')" }}>
                  <div className="division-banner-overlay">
                    <h3>Powering Modernity</h3>
                    <p>Experience precision and safety with top-of-the-line home switches, cabling, and light configurations.</p>
                  </div>
                </div>

                <div className="category-items-grid">
                  {[
                    { title: 'Wires & Cables', desc: 'Flame-retardant and highly conductive copper cables for safe residential & industrial grids.' },
                    { title: 'Switches & Sockets', desc: 'Luxury modular tactile controls, smart glass panels, and universal plug systems.' },
                    { title: 'LED Lighting', desc: 'Architectural pendants, warm linear strips, spot profiles, and dimmable smart lighting.' },
                    { title: 'Premium Fans', desc: 'High-speed designer ceiling fans, silent exhaust systems, and remote automation.' },
                    { title: 'Circuit Breakers', desc: 'Certified MCBs, RCCBs, and distributions boards designed to shield appliances.' },
                    { title: 'Industrial Equipment', desc: 'Premium busbars, high-load relays, panel accessories, and protective enclosures.' }
                  ].map((item, idx) => (
                    <div key={idx} className="category-subcard glass-panel">
                      <div className="subcard-glow"></div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                      <a href="#products" className="category-explore-link">Explore Collection &rarr;</a>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="division-grid animate-scale">
                <div className="division-banner-card" style={{ backgroundImage: "url('/division_sanitary.png')" }}>
                  <div className="division-banner-overlay">
                    <h3>Sculpting Sanctuaries</h3>
                    <p>Elevate your personal space with premium brass taps, smart commodes, and soothing shower designs.</p>
                  </div>
                </div>

                <div className="category-items-grid">
                  {[
                    { title: 'Designer Faucets', desc: 'Sophisticated counter-top water mixers in gold, matte black, and chrome finishes.' },
                    { title: 'Luxury Showers', desc: 'Multi-jet overhead rainfall panels, thermostatic valves, and massaging hand wands.' },
                    { title: 'Wash Basins', desc: 'Artisanal ceramic table tops, pedestal basins, and custom vanity modules.' },
                    { title: 'Smart Toilets', desc: 'Sleek wall-hung WCs, rimless flushing technologies, and electronic smart bidets.' },
                    { title: 'Bathroom Accessories', desc: 'Gold plated towel rails, designer robe hooks, soap dispensers, and premium mirrors.' },
                    { title: 'Plumbing Solutions', desc: 'Robust CPVC/UPVC piping, brass non-return valves, and leak-proof installation accessories.' }
                  ].map((item, idx) => (
                    <div key={idx} className="category-subcard glass-panel">
                      <div className="subcard-glow"></div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                      <a href="#products" className="category-explore-link">Explore Collection &rarr;</a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="products-section container reveal-on-scroll">
        <div className="section-header-center">
          <span className="section-label">SELECTED PRODUCTS</span>
          <h2 className="section-title">Featured High-End Products</h2>
          <p className="section-subtitle">Exquisite designs and top-tier specifications built to stand the test of time.</p>
        </div>

        <div className="products-grid">
          {PRODUCTS.map((prod) => (
            <div key={prod.id} className="product-card glass-panel">
              <div className="product-image-wrapper">
                <img src={prod.image} alt={prod.name} loading="lazy" />
                <span className="product-badge">{prod.division === 'electrical' ? 'Electrical' : 'Sanitary'}</span>
              </div>
              <div className="product-info">
                <span className="product-cat">{prod.category}</span>
                <h3 className="product-name">{prod.name}</h3>
                <p className="product-desc">{prod.desc}</p>
                <div className="product-footer">
                  <button 
                    onClick={() => {
                      setInquiryProduct(prod);
                      setInquiryForm(prev => ({ ...prev, remarks: `Interested in inquiring about: ${prod.name}` }));
                    }}
                    className="btn-product-inquire"
                  >
                    Inquire Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose" className="why-section reveal-on-scroll">
        <div className="container">
          <div className="section-header-center">
            <span className="section-label">THE MARWAR ADVANTAGE</span>
            <h2 className="section-title">Why Professionals Choose Us</h2>
            <p className="section-subtitle">We don't just supply products; we deliver standard-defining customer care and authenticity.</p>
          </div>

          <div className="why-grid">
            {[
              { icon: <Icons.Shield />, title: 'Genuine Products', desc: '100% authentic items sourced directly from licensed global manufacturers.' },
              { icon: <Icons.Tag />, title: 'Competitive Pricing', desc: 'Wholesale contract-grade rates for builders, architects, and bulk developers.' },
              { icon: <Icons.Award />, title: 'Trusted Brands', desc: 'Authorized partners of leading world-class electrical and bath brands.' },
              { icon: <Icons.Truck />, title: 'Fast & Secure Delivery', desc: 'Efficient logistics and logistics support to keep your site milestones on track.' },
              { icon: <Icons.UserCheck />, title: 'Expert Technical Guidance', desc: 'Experienced electrical & plumbing team to verify compatibility and installation rules.' },
              { icon: <Icons.MessageSquare />, title: '24/7 Dedicated Support', desc: 'Instant WhatsApp assistance, quotation response, and after-sales support.' }
            ].map((card, idx) => (
              <div key={idx} className="why-card glass-panel">
                <div className="why-icon-box">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Scrolling Carousel */}
      <section className="brands-section">
        <div className="container">
          <h3 className="brands-title">AUTHORIZED BRANDS WE DEAL IN</h3>
        </div>
        <div className="brands-carousel-container">
          <div className="brands-track">
            {/* Double list for infinite seamless loop */}
            {[
              'PHILIPS', 'KOHLER', 'LEGRAND', 'JAQUAR', 'HAVELLS', 'GROHE', 'ANCHOR', 'HINDWARE', 'L&T', 'CERA', 'FINOLEX', 'GEBERIT',
              'PHILIPS', 'KOHLER', 'LEGRAND', 'JAQUAR', 'HAVELLS', 'GROHE', 'ANCHOR', 'HINDWARE', 'L&T', 'CERA', 'FINOLEX', 'GEBERIT'
            ].map((brand, idx) => (
              <div key={idx} className="brand-logo-item">
                <span className="brand-logo-text">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Gallery Section */}
      <section id="gallery" className="gallery-section container reveal-on-scroll">
        <div className="section-header-center">
          <span className="section-label">INSPIRATIONS</span>
          <h2 className="section-title">Elite Project Gallery</h2>
          <p className="section-subtitle">Witness our products integrated beautifully into architectural marvels.</p>
        </div>

        <div className="gallery-filters">
          {['all', 'residential', 'commercial', 'industrial', 'bathroom'].map((filter) => (
            <button
              key={filter}
              className={`gallery-filter-btn ${galleryFilter === filter ? 'active' : ''}`}
              onClick={() => setGalleryFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {GALLERY.filter(item => galleryFilter === 'all' || item.type === galleryFilter).map((item) => (
            <div 
              key={item.id} 
              className="gallery-item-card"
              onClick={() => setLightboxImage(item.image)}
            >
              <div className="gallery-img-wrapper">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-img-overlay">
                  <span className="gallery-item-cat">{item.type.toUpperCase()}</span>
                  <h4 className="gallery-item-title">{item.title}</h4>
                  <span className="gallery-zoom-icon">&#43;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-section reveal-on-scroll">
        <div className="container">
          <div className="section-header-center">
            <span className="section-label">TESTIMONIALS</span>
            <h2 className="section-title">What Our Partners Say</h2>
            <p className="section-subtitle">Honest reviews from leading luxury interior developers and builders.</p>
          </div>

          <div className="testimonials-grid">
            {[
              {
                name: 'Vikramaditya Rathore',
                role: 'Principal Architect, V-Rathore Designs',
                text: 'Finding genuine, high-grade bathroom fixtures and premium custom switches under one roof was a challenge. Marwar solved this seamlessly. Their gold mixers look spectacular in our high-end villas.',
                stars: 5
              },
              {
                name: 'Meenakshi Sharma',
                role: 'Managing Partner, Apex Developers',
                text: 'The electrical cables and MCB boards supplied by Marwar were certified and delivered right on schedule. Outstanding support team that verifies compliance sheets and wiring specifications.',
                stars: 5
              },
              {
                name: 'Siddharth Mehta',
                role: 'Homeowner, Luxury Penthouse Owner',
                text: 'Their smart touch panels and elegant rimless sanitary installations completely changed the feel of my penthouse. Truly a premium experience, highly recommended for elite finishes.',
                stars: 5
              }
            ].map((review, idx) => (
              <div key={idx} className="testimonial-card glass-panel">
                <div className="stars-row">
                  {Array.from({ length: review.stars }).map((_, i) => (
                    <Icons.Star key={i} />
                  ))}
                </div>
                <p className="testimonial-text">"{review.text}"</p>
                <div className="testimonial-user">
                  <div className="user-details">
                    <h4 className="user-name">{review.name}</h4>
                    <span className="user-role">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section reveal-on-scroll">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Details */}
            <div className="contact-details-box">
              <span className="section-label">GET IN TOUCH</span>
              <h2 className="section-title">Let's Discuss Your Project Needs</h2>
              <p className="contact-intro">
                Reach out to our executive desk for general queries, bulk custom quotes, or technical spec sheets. We respond to emails and phone inquiries within 24 hours.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="info-icon"><Icons.Phone /></div>
                  <div className="info-text">
                    <span>Call Us Directly</span>
                    <a href="tel:+919876543210">+91 98765 43210</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="info-icon"><Icons.Mail /></div>
                  <div className="info-text">
                    <span>Email Workspace</span>
                    <a href="mailto:sales@marwarproducts.com">sales@marwarproducts.com</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <div className="info-icon"><Icons.MapPin /></div>
                  <div className="info-text">
                    <span>Main Showroom Address</span>
                    <p>Main Market Road, opposite Panchayat Bhavan, Village Center, Rajasthan (342001)</p>
                  </div>
                </div>
              </div>

              {/* Google Map Iframe */}
              <div className="map-wrapper glass-panel">
                <iframe 
                  title="Marwar Showroom Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14312.443152599723!2d73.01890539151594!3d26.258074962254394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3063fbf9ecffaa3d%3A0xe5a1b32ee8a7924c!2sJodhpur%2C%20Rajasthan%20342001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="220" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* General Inquiry Form */}
            <div className="contact-form-box glass-panel">
              <h3>Direct Quotation / Project Inquiry Form</h3>
              {contactSubmitted ? (
                <div className="form-success-box animate-scale">
                  <span className="success-icon">&#10003;</span>
                  <h4>Inquiry Successfully Logged!</h4>
                  <p>Our sales engineer will review your specs and contact you with a customized estimate details within 2 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit}>
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name</label>
                    <input 
                      type="text" 
                      id="contact-name" 
                      required 
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Vikramaditya Rathore"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-phone">Phone Number</label>
                      <input 
                        type="tel" 
                        id="contact-phone" 
                        required 
                        value={contactForm.phone}
                        onChange={e => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">Email Address</label>
                      <input 
                        type="email" 
                        id="contact-email" 
                        required 
                        value={contactForm.email}
                        onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="sales@architects.in"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-division">Interested Division</label>
                    <select 
                      id="contact-division"
                      value={contactForm.division}
                      onChange={e => setContactForm({ ...contactForm, division: e.target.value })}
                    >
                      <option value="general">General (Both Divisions)</option>
                      <option value="electrical">Electrical Products (Wires, Switches, Lighting)</option>
                      <option value="sanitary">Sanitary & Bathroom Products (Taps, Toilets, Showers)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Project Details / Requirements</label>
                    <textarea 
                      id="contact-message" 
                      rows="4" 
                      required
                      value={contactForm.message}
                      onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Describe your project, material specifications, or estimated supply volumes..."
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary form-submit-btn">Submit Request</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Elements */}
      {/* Floating WhatsApp Widget */}
      <a 
        href="https://wa.me/919876543210?text=Hello%20Marwar%2C%20I%20am%20interested%20in%20your%20premium%20electrical%20and%20sanitary%20products." 
        className="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="24" height="24" fill="#FFFFFF">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
        <span className="whatsapp-tooltip">Chat with Sales Desk</span>
      </a>

      {/* Inquiry Context Modal */}
      {inquiryProduct && (
        <div className="modal-backdrop" onClick={() => setInquiryProduct(null)}>
          <div className="modal-content glass-panel animate-scale" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setInquiryProduct(null)}><Icons.Close /></button>
            <div className="modal-header">
              <span className="modal-cat-tag">{inquiryProduct.division.toUpperCase()} / {inquiryProduct.category}</span>
              <h3>Product Specifications Inquiry</h3>
              <p>Requested item: <strong className="highlight-gold">{inquiryProduct.name}</strong></p>
            </div>

            {inquirySubmitted ? (
              <div className="form-success-box">
                <span className="success-icon">&#10003;</span>
                <h4>Technical Estimate Initiated!</h4>
                <p>We've logged your request for the <strong>{inquiryProduct.name}</strong>. A technical sales rep will follow up shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="modal-form">
                <div className="form-group">
                  <label htmlFor="inquiry-name">Your Full Name</label>
                  <input 
                    type="text" 
                    id="inquiry-name" 
                    required 
                    value={inquiryForm.name}
                    onChange={e => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="inquiry-phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="inquiry-phone" 
                      required 
                      value={inquiryForm.phone}
                      onChange={e => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                      placeholder="e.g. +91 98765 43210"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inquiry-email">Email Address</label>
                    <input 
                      type="email" 
                      id="inquiry-email" 
                      required 
                      value={inquiryForm.email}
                      onChange={e => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      placeholder="you@domain.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group flex-shrink-qty">
                    <label htmlFor="inquiry-qty">Estimated Quantity</label>
                    <input 
                      type="number" 
                      id="inquiry-qty" 
                      min="1" 
                      required
                      value={inquiryForm.qty}
                      onChange={e => setInquiryForm({ ...inquiryForm, qty: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="inquiry-remarks">Remarks / Technical Specs</label>
                    <input 
                      type="text" 
                      id="inquiry-remarks"
                      value={inquiryForm.remarks}
                      onChange={e => setInquiryForm({ ...inquiryForm, remarks: e.target.value })}
                      placeholder="E.g. size/finish details, switch gangs, wire gauge..."
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary modal-submit-btn">Send Specification Inquiry</button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="lightbox-backdrop" onClick={() => setLightboxImage(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImage(null)}><Icons.Close /></button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={lightboxImage} alt="Fullscreen Project View" />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer-section">
        <div className="container footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <span className="logo-main">MARWAR</span>
            <p className="footer-about">
              Supplying world-class certified electrical infrastructure items and elegant luxury bathroom fittings. Built on the bedrock of trust, longevity, and design sophistication.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Our Showroom</a></li>
              <li><a href="#categories">Dual Divisions</a></li>
              <li><a href="#products">Featured Products</a></li>
              <li><a href="#gallery">Elite Gallery</a></li>
              <li><a href="#testimonials">Client Testimonials</a></li>
              <li><a href="#contact">Direct Contacts</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-links">
            <h4>Our Catalogs</h4>
            <ul>
              <li><a href="#categories">Modular Switches & Sockets</a></li>
              <li><a href="#categories">Architectural LED Fixtures</a></li>
              <li><a href="#categories">Heavy Cables & MCBs</a></li>
              <li><a href="#categories">Designer Brass Faucets</a></li>
              <li><a href="#categories">Luxury Multi-Jet Showers</a></li>
              <li><a href="#categories">Electronic Smart Toilets</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-contact">
            <h4>Showroom Details</h4>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Email:</strong> sales@marwarproducts.com</p>
            <p><strong>Hours:</strong> Mon - Sat | 10:00 AM - 8:30 PM</p>
            <p><strong>Location:</strong> Plot 42, Elite Industrial Ave, Phase 1, Jodhpur, Rajasthan (342001)</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-container">
            <p>&copy; {new Date().getFullYear()} Marwar Electrical & Sanitary. All Rights Reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
