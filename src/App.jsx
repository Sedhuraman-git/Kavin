import React, { useState, useEffect } from 'react';
import profileImg from './assets/kavin.jpg';

// SVG Icons Component library
const Icons = {
  Location: () => (
    <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
    </svg>
  ),
  Email: () => (
    <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
    </svg>
  ),
  Phone: () => (
    <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
    </svg>
  ),
  Calendar: () => (
    <svg className="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{width: '16px', height: '16px', color: 'inherit'}}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
    </svg>
  ),
  Briefcase: () => (
    <svg className="highlight-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
    </svg>
  ),
  Award: () => (
    <svg className="highlight-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h0a2 2 0 01-2-2v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
    </svg>
  ),
  Film: () => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"></path>
    </svg>
  ),
  Sparkles: () => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
    </svg>
  ),
  Palette: () => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
    </svg>
  ),
  ArrowUp: () => (
    <svg style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
    </svg>
  ),
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#0A66C2"/>
      <path fill="#FFFFFF" d="M6.2 9.2h2.5v8.2H6.2V9.2Zm1.25-4c.8 0 1.45.65 1.45 1.45 0 .8-.65 1.45-1.45 1.45S6 7.45 6 6.65c0-.8.65-1.45 1.45-1.45Zm3.3 4H13v1.12h.03c.35-.66 1.18-1.35 2.43-1.35 2.6 0 3.08 1.71 3.08 3.94v4.51h-2.5v-4c0-.95-.02-2.18-1.33-2.18-1.33 0-1.53 1.04-1.53 2.1v4.08H10.7V9.2Z"/>
    </svg>
  ),
  Menu: () => (
    <svg style={{width: '24px', height: '24px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
    </svg>
  ),
  Close: () => (
    <svg style={{width: '24px', height: '24px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
  ),
  Eye: () => (
    <svg style={{width: '22px', height: '22px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
    </svg>
  )
};

// SVG Software Icons components styled exactly like Adobe apps
const SoftwareIcons = {
  PremierePro: () => (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" rx="72" fill="#140026" />
      <rect x="8" y="8" width="496" height="496" rx="64" stroke="#EA77FF" strokeWidth="16" />
      <text x="256" y="320" fill="#EA77FF" fontSize="210" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">Pr</text>
    </svg>
  ),
  AfterEffects: () => (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" rx="72" fill="#1F0038" />
      <rect x="8" y="8" width="496" height="496" rx="64" stroke="#D19BFF" strokeWidth="16" />
      <text x="256" y="320" fill="#D19BFF" fontSize="210" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">Ae</text>
    </svg>
  ),
  Photoshop: () => (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" rx="72" fill="#001C33" />
      <rect x="8" y="8" width="496" height="496" rx="64" stroke="#31A8FF" strokeWidth="16" />
      <text x="256" y="320" fill="#31A8FF" fontSize="210" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">Ps</text>
    </svg>
  ),
  Illustrator: () => (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" rx="72" fill="#261300" />
      <rect x="8" y="8" width="496" height="496" rx="64" stroke="#FF9A00" strokeWidth="16" />
      <text x="256" y="320" fill="#FF9A00" fontSize="210" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">Ai</text>
    </svg>
  ),
  CapCut: () => (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" rx="72" fill="#0F0F0F" />
      <rect x="8" y="8" width="496" height="496" rx="64" stroke="#22D3EE" strokeWidth="16" />
      {/* CapCut styled logo */}
      <path d="M160 160 H280 V220 L210 290 H352 V352 H160 V160 Z" fill="#FFFFFF" />
      <path d="M352 160 V240 L280 310 V160 H352 Z" fill="#22D3EE" />
      <circle cx="316" cy="316" r="36" fill="#22D3EE" />
    </svg>
  ),
  Canva: () => (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="512" height="512" rx="72" fill="url(#canvaGrad)" />
      <defs>
        <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00c4cc" />
          <stop offset="50%" stopColor="#7d2ae8" />
          <stop offset="100%" stopColor="#ff4f81" />
        </linearGradient>
      </defs>
      <text x="256" y="325" fill="#FFFFFF" fontSize="220" fontWeight="800" fontFamily="'Outfit', system-ui, sans-serif" textAnchor="middle">C</text>
    </svg>
  )
};

// Portfolio projects use real work samples stored in public/portfolio.
const PROJECTS = [
  {
    id: 1,
    title: "Silver Palace Shopping Bag Design",
    category: "graphic",
    tag: "Packaging Design",
    desc: "Bilingual Silver Palace carry-bag layout with storefront visual, category side panels, and retail contact details.",
    color: "#0f5ca8",
    type: "image",
    src: "/portfolio/silver-palace-bags.jpeg"
  },
  {
    id: 2,
    title: "Jewellery Banner Collection",
    category: "graphic",
    tag: "Banner Design",
    desc: "Premium web and social banners for silver jewellery, corporate gifts, men's collection, and digital silver promotions.",
    color: "#0f5ca8",
    type: "image",
    src: "/portfolio/jewellery-banners.jpeg"
  },
  {
    id: 3,
    title: "Product Retouching Composites",
    category: "graphic",
    tag: "Product Editing",
    desc: "Before-and-after product edits for jewellery and accessories, including model compositing and polished product presentation.",
    color: "#0f5ca8",
    type: "image",
    src: "/portfolio/product-retouching.jpeg"
  },
  {
    id: 4,
    title: "Print Poster Campaigns",
    category: "graphic",
    tag: "Poster Design",
    desc: "Real-estate, kids event, and silver app posters designed for promotional campaigns and local advertising.",
    color: "#0f5ca8",
    type: "image",
    src: "/portfolio/poster-campaigns.jpeg"
  },
  {
    id: 5,
    title: "Baby Event Bottle Label",
    category: "graphic",
    tag: "Label Design",
    desc: "Soft welcome label design with front, back, and wraparound mockups for a baby arrival celebration.",
    color: "#0f5ca8",
    type: "image",
    src: "/portfolio/baby-bottle-label.jpeg"
  },
  {
    id: 6,
    title: "Promotional Video Edit 01",
    category: "video",
    tag: "Video Editing",
    desc: "Short-form promotional edit prepared for brand and social media presentation.",
    color: "#dc2626",
    type: "video",
    src: "/portfolio/video-edit-01.mp4"
  },
  {
    id: 7,
    title: "Promotional Video Edit 02",
    category: "video",
    tag: "Video Editing",
    desc: "Client-facing video edit with pacing, transitions, and social-ready framing.",
    color: "#dc2626",
    type: "video",
    src: "/portfolio/video-edit-02.mp4"
  },
  {
    id: 8,
    title: "Promotional Video Edit 03",
    category: "video",
    tag: "Video Editing",
    desc: "Edited reel-style work sample focused on clean timing and product-led visuals.",
    color: "#dc2626",
    type: "video",
    src: "/portfolio/video-edit-03.mp4"
  },
  {
    id: 9,
    title: "Motion Promo Video",
    category: "motion",
    tag: "Motion Graphics",
    desc: "Motion-led promo sample combining edited visuals with animated presentation elements.",
    color: "#7c3aed",
    type: "video",
    src: "/portfolio/video-edit-04.mp4"
  },
  {
    id: 10,
    title: "Social Media Video Cut",
    category: "video",
    tag: "Video Editing",
    desc: "Compact social media edit made for quick viewing and campaign sharing.",
    color: "#dc2626",
    type: "video",
    src: "/portfolio/video-edit-05.mp4"
  }
];

// Configure your Web3Forms access key here to receive emails directly.
// Get a free key at: https://web3forms.com
const WEB3FORMS_ACCESS_KEY = "3dd5674c-fff5-49bf-9651-e7ad999fb680";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState('all');
  const [scrollTopVisible, setScrollTopVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Contact Form States
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null); // { type: 'success' | 'error', message: '' }

  // Monitor scroll for styling updates
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setScrollTopVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter projects based on active filter tab
  const filteredProjects = portfolioFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === portfolioFilter);

  // Handle contact form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setFormSubmitting(true);
    setFormStatus(null);
    
    // Check if Web3Forms key is configured
    if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE") {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: formData.name,
            email: formData.email,
            subject: formData.subject || "New Message from Portfolio",
            message: formData.message
          })
        });
        
        const result = await response.json();
        if (result.success) {
          setFormStatus({ type: 'success', message: 'Message sent successfully! I will get back to you shortly.' });
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          setFormStatus({ type: 'error', message: result.message || 'Form submission failed. Please try again.' });
        }
      } catch {
        setFormStatus({ type: 'error', message: 'Network error. Please email directly at gkavin2003@gmail.com' });
      }
    } else {
      // Fallback to direct mailto client link
      const subjectStr = encodeURIComponent(formData.subject || 'Portfolio Contact Inquiry');
      const bodyStr = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      const mailtoUrl = `mailto:gkavin2003@gmail.com?subject=${subjectStr}&body=${bodyStr}`;
      
      window.location.href = mailtoUrl;
      setFormStatus({ type: 'success', message: 'Opening your default mail client to send the email directly to Kavin!' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
    
    setFormSubmitting(false);
  };

  // Scroll smoothly to section and close mobile menu
  const navigateToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Header & Sticky Navigation */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="logo" onClick={(e) => { e.preventDefault(); navigateToSection('hero'); }}>
            GM.KAVIN
            <div className="logo-dot"></div>
          </a>
          
          <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); navigateToSection('about'); }}>About</a>
            <a href="#skills" className="nav-link" onClick={(e) => { e.preventDefault(); navigateToSection('skills'); }}>Skills & Tools</a>
            <a href="#experience" className="nav-link" onClick={(e) => { e.preventDefault(); navigateToSection('experience'); }}>Experience</a>
            <a href="#portfolio" className="nav-link" onClick={(e) => { e.preventDefault(); navigateToSection('portfolio'); }}>Portfolio</a>
            <a href="#education" className="nav-link" onClick={(e) => { e.preventDefault(); navigateToSection('education'); }}>Education</a>
            <a href="#contact" className="nav-btn" onClick={(e) => { e.preventDefault(); navigateToSection('contact'); }}>Contact Me</a>
          </nav>

          <button 
            className="mobile-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <Icons.Close /> : <Icons.Menu />}
          </button>
        </div>
      </header>

      {/* Main Content Sections */}
      <main>
        
        {/* HERO SECTION */}
        <section id="hero" className="hero-section">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="hero-badge-dot"></span>
                Available for Freelance Projects
              </div>
              <h1 className="hero-title">
                Hi, I&apos;m <span>GM.KAVIN</span>
              </h1>
              <h2 className="hero-subtitle">
                Professional Video Editor and Film Editor
              </h2>
              <p className="hero-tagline">
                Professional Video Editor and Film Editor with experience creating short films, trailers, reels, interviews, promotional videos, and social media content through cinematic storytelling.
              </p>
              
              <div className="hero-meta">
                <div className="meta-item">
                  <Icons.Location />
                  <span>Trichy, Tamil Nadu, 621 213</span>
                </div>
                <div className="meta-item">
                  <Icons.Email />
                  <a href="mailto:gkavin2003@gmail.com" className="nav-link">gkavin2003@gmail.com</a>
                </div>
                <div className="meta-item">
                  <Icons.Phone />
                  <a href="tel:+918438088819" className="nav-link">+91 84380 88819</a>
                </div>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <strong>2+</strong>
                  <span>Years Experience</span>
                </div>
              </div>

              <div className="hero-ctas">
                <button onClick={() => navigateToSection('portfolio')} className="btn btn-primary">
                  View Showreel
                </button>
                <button onClick={() => navigateToSection('contact')} className="btn btn-secondary">
                  Let's Discuss
                </button>
              </div>
            </div>

            <div className="hero-image-container">
              <div className="image-glow-ring">
                <div className="profile-image-wrapper">
                  <img 
                    src={profileImg} 
                    alt="GM.KAVIN Profile" 
                    className="profile-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about">
          <div className="section-header">
            <span className="section-subtitle">Biography</span>
            <h2 className="section-title">About Me</h2>
            <div className="creative-shape"></div>
          </div>

          <div className="about-grid">
            <div className="about-content">
              <p className="about-paragraph">
                I am a passionate and creative Video Editor and Graphic Designer based in Trichy, Tamil Nadu. With professional industry experience under my belt, I specialize in crafting quality visual content that engages audiences, highlights brand messages, and stays ahead of digital media trends.
              </p>
              <p className="about-paragraph">
                Whether designing social media assets or editing engaging reels and commercial advertisements, I combine structured workflows with design thinking. My ultimate goal is to produce pixel-perfect designs and seamless video transitions that capture a brand's style guide and leave a memorable impression.
              </p>

              <div className="about-highlights">
                <div className="highlight-card">
                  <Icons.Briefcase />
                  <h3 className="highlight-title">Professional Design</h3>
                  <p className="highlight-desc">Developing beautiful branding templates, banners, and layouts that fit commercial requirements.</p>
                </div>
                <div className="highlight-card">
                  <Icons.Award />
                  <h3 className="highlight-title">Creative Editing</h3>
                  <p className="highlight-desc">Utilizing industry-standard video editors to structure short-form and promotional video campaigns.</p>
                </div>
              </div>
            </div>

            <div className="about-visual">
              <div className="highlight-card" style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1.2rem', padding: '2.5rem' }}>
                <h3 style={{ fontSize: '1.4rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>Creative Philosophy</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontStyle: 'italic' }}>
                  "Great visual design is not just what looks good; it's about what communicates effectively. Every frame edited, every animation keyed, and every color chosen must tell a story."
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '0.5rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--bg-color)' }}>GK</div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem' }}>GM.KAVIN</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Designer & Editor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS & SOFTWARE SECTION */}
        <section id="skills">
          <div className="section-header">
            <span className="section-subtitle">Expertise</span>
            <h2 className="section-title">Core Skills</h2>
            <p className="section-desc">A breakdown of my professional capabilities in video production and graphic design.</p>
          </div>

          <div className="skills-container">
            {/* Core Capability Cards */}
            <div className="skills-grid">
              <div className="skill-card featured">
                <div className="skill-icon-wrapper">
                  <Icons.Film />
                </div>
                <h3 className="skill-title">Video Editing</h3>
                <p className="skill-desc">
                  Structuring and editing high-converting video campaigns, commercials, social ads, and Instagram reels. Expert in pacing, audio syncing, color grading, and custom cuts.
                </p>
              </div>

              <div className="skill-card">
                <div className="skill-icon-wrapper">
                  <Icons.Sparkles />
                </div>
                <h3 className="skill-title">Motion Graphics</h3>
                <p className="skill-desc">
                  Developing fluid text animations, kinetic transitions, explainer asset graphics, and logo reveals using keyframe editing techniques in After Effects.
                </p>
              </div>

              <div className="skill-card">
                <div className="skill-icon-wrapper">
                  <Icons.Palette />
                </div>
                <h3 className="skill-title">Graphic Design</h3>
                <p className="skill-desc">
                  Designing branding materials, web banners, social media posts, vector illustrations, and offline posters. Skilled in color harmonies, layouts, and typography.
                </p>
              </div>
            </div>

            {/* Software grid */}
            <div className="tools-block">
              <h3 className="tools-title">Software & Tools</h3>
              <div className="tools-grid">
                
                <div className="tool-card" style={{ '--hover-border': '#EA77FF', '--glow-color': 'rgba(234, 119, 255, 0.15)' }}>
                  <div className="tool-logo-wrapper">
                    <SoftwareIcons.PremierePro />
                  </div>
                  <span className="tool-name">Premiere Pro</span>
                </div>

                <div className="tool-card" style={{ '--hover-border': '#D19BFF', '--glow-color': 'rgba(209, 155, 255, 0.15)' }}>
                  <div className="tool-logo-wrapper">
                    <SoftwareIcons.AfterEffects />
                  </div>
                  <span className="tool-name">After Effects</span>
                </div>

                <div className="tool-card" style={{ '--hover-border': '#31A8FF', '--glow-color': 'rgba(49, 168, 255, 0.15)' }}>
                  <div className="tool-logo-wrapper">
                    <SoftwareIcons.Photoshop />
                  </div>
                  <span className="tool-name">Photoshop</span>
                </div>

                <div className="tool-card" style={{ '--hover-border': '#FF9A00', '--glow-color': 'rgba(255, 154, 0, 0.15)' }}>
                  <div className="tool-logo-wrapper">
                    <SoftwareIcons.Illustrator />
                  </div>
                  <span className="tool-name">Illustrator</span>
                </div>

                <div className="tool-card" style={{ '--hover-border': '#22D3EE', '--glow-color': 'rgba(34, 211, 238, 0.15)' }}>
                  <div className="tool-logo-wrapper">
                    <SoftwareIcons.CapCut />
                  </div>
                  <span className="tool-name">CapCut</span>
                </div>

                <div className="tool-card" style={{ '--hover-border': '#7d2ae8', '--glow-color': 'rgba(125, 42, 232, 0.15)' }}>
                  <div className="tool-logo-wrapper">
                    <SoftwareIcons.Canva />
                  </div>
                  <span className="tool-name">Canva</span>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* WORK EXPERIENCE SECTION */}
        <section id="experience">
          <div className="section-header">
            <span className="section-subtitle">Professional Path</span>
            <h2 className="section-title">Work Experience</h2>
            <p className="section-desc">My design and editing history, highlighting professional corporate work and client interactions.</p>
          </div>

          <div className="timeline">
            
            {/* Timeline item 1 */}
            <div className="timeline-item left">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <span className="timeline-date">
                  Jan 2025 - Present
                </span>
                <h3 className="timeline-role">Video & Graphic Designer</h3>
                <h4 className="timeline-company">Silver Palace Coimbatore</h4>
                <ul className="timeline-list">
                  <li>Designed social media posts, banners, posters, and promotional materials.</li>
                  <li>Edited videos for advertisements, product promotions, and Instagram reels.</li>
                  <li>Created simple motion graphics and text animations using After Effects.</li>
                  <li>Worked with the marketing team to follow brand style and design guidelines.</li>
                </ul>
              </div>
            </div>

            {/* Timeline item 2 */}
            <div className="timeline-item right">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <span className="timeline-date">
                  Dec 2025 - Present
                </span>
                <h3 className="timeline-role">Part-time Freelancer</h3>
                <h4 className="timeline-company">Remote Client Operations</h4>
                <ul className="timeline-list">
                  <li>Edited short-form videos and Instagram reels for clients and small businesses.</li>
                  <li>Followed trending reel styles to increase engagement and reach.</li>
                  <li>Communicated directly with clients to understand their ideas and deliver work on time.</li>
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* PORTFOLIO GRID SECTION */}
        <section id="portfolio">
          <div className="section-header">
            <span className="section-subtitle">Work Gallery</span>
            <h2 className="section-title">Creative Portfolio</h2>
            <p className="section-desc">A curated selection of my real graphic design, packaging, product editing, motion, and video editing work.</p>
          </div>

          {/* Filters */}
          <div className="portfolio-filter">
            <button 
              className={`filter-btn ${portfolioFilter === 'all' ? 'active' : ''}`}
              onClick={() => setPortfolioFilter('all')}
            >
              All Works
            </button>
            <button 
              className={`filter-btn ${portfolioFilter === 'video' ? 'active' : ''}`}
              onClick={() => setPortfolioFilter('video')}
            >
              Video Editing
            </button>
            <button 
              className={`filter-btn ${portfolioFilter === 'graphic' ? 'active' : ''}`}
              onClick={() => setPortfolioFilter('graphic')}
            >
              Graphic Design
            </button>
            <button 
              className={`filter-btn ${portfolioFilter === 'motion' ? 'active' : ''}`}
              onClick={() => setPortfolioFilter('motion')}
            >
              Motion Graphics
            </button>
          </div>

          {/* Grid */}
          <div className="portfolio-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="portfolio-card">
                <div className={`portfolio-img-wrapper ${project.type === 'video' ? 'video-preview' : ''}`}>
                  {project.type === 'video' ? (
                    <video
                      src={project.src}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => e.currentTarget.play()}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                    />
                  ) : (
                    <img src={project.src} alt={project.title} loading="lazy" />
                  )}
                  <div className="portfolio-overlay">
                    <button
                      className="portfolio-btn"
                      aria-label={`View ${project.title}`}
                      onClick={() => setSelectedProject(project)}
                    >
                      <Icons.Eye />
                    </button>
                  </div>
                  {project.type === 'video' && <span className="media-pill">Video</span>}
                </div>
                <div className="portfolio-info">
                  <span className="portfolio-tag" style={{ color: project.color }}>{project.tag}</span>
                  <h3 className="portfolio-title">{project.title}</h3>
                  <p className="portfolio-desc">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION & LANGUAGES SECTION */}
        <section id="education">
          <div className="section-header">
            <span className="section-subtitle">Qualifications</span>
            <h2 className="section-title">Education & Profile</h2>
            <p className="section-desc">My academic foundation and additional professional multimedia certifications.</p>
          </div>

          <div className="education-section">
            <div className="education-list">
              
              <div className="education-card">
                <span className="education-date">
                  Jul 2021 - Apr 2024
                </span>
                <h3 className="education-degree">Bachelor of Science</h3>
                <h4 className="education-field">Physics</h4>
                <p className="education-school">Bishop Heber College Trichy</p>
              </div>

              <div className="education-card">
                <span className="education-date">
                  May 2024 - Dec 2024
                </span>
                <h3 className="education-degree">Certificate Course</h3>
                <h4 className="education-field">Video Editing & Production</h4>
                <p className="education-school">Alpha6 Institute of Multimedia Kovai</p>
              </div>

            </div>

            <div className="languages-card">
              <h3 className="languages-title">Languages</h3>
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.9rem', marginTop: '-1.5rem', marginBottom: '0.5rem' }}>Communicative Capabilities</p>
              
              <div className="language-item">
                <div className="language-name-row">
                  <span>Tamil</span>
                  <span>Native / Fluent</span>
                </div>
                <div className="language-bar-bg">
                  <div className="language-bar-fill" style={{ width: '100%' }}></div>
                </div>
              </div>

              <div className="language-item">
                <div className="language-name-row">
                  <span>English</span>
                  <span>Professional Working</span>
                </div>
                <div className="language-bar-bg">
                  <div className="language-bar-fill" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact">
          <div className="section-header">
            <span className="section-subtitle">Connect</span>
            <h2 className="section-title">Contact Me</h2>
            <p className="section-desc">Get in touch for inquiries, collaborations, or custom media packages.</p>
          </div>

          <div className="contact-container">
            <div className="contact-info-list">
              
              <a href="mailto:gkavin2003@gmail.com" className="contact-info-card">
                <div className="contact-info-icon">
                  <Icons.Email />
                </div>
                <div>
                  <span className="contact-info-label">Email Address</span>
                  <div className="contact-info-value">gkavin2003@gmail.com</div>
                </div>
              </a>

              <a href="tel:+918438088819" className="contact-info-card">
                <div className="contact-info-icon">
                  <Icons.Phone />
                </div>
                <div>
                  <span className="contact-info-label">Phone Number</span>
                  <div className="contact-info-value">+91 84380 88819</div>
                </div>
              </a>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Icons.Location />
                </div>
                <div>
                  <span className="contact-info-label">Location</span>
                  <div className="contact-info-value">Trichy, Tamil Nadu, India</div>
                </div>
              </div>

            </div>

            <div className="contact-form-wrapper">
              {formStatus && (
                <div 
                  className="form-success-msg" 
                  style={{ 
                    color: formStatus.type === 'success' ? '#4ade80' : '#f87171',
                    backgroundColor: formStatus.type === 'success' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(248, 113, 113, 0.1)',
                    borderColor: formStatus.type === 'success' ? 'rgba(74, 222, 128, 0.2)' : 'rgba(248, 113, 113, 0.2)',
                    marginBottom: '1.5rem',
                    border: '1px solid',
                    padding: '1rem',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {formStatus.type === 'success' ? (
                    <svg style={{width: '24px', height: '24px', flexShrink: 0}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  ) : (
                    <svg style={{width: '24px', height: '24px', flexShrink: 0}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                    </svg>
                  )}
                  {formStatus.message}
                </div>
              )}
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      placeholder="John Doe" 
                      className="form-input" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={formSubmitting}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      placeholder="john@example.com" 
                      className="form-input" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={formSubmitting}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    placeholder="Project Collaboration" 
                    className="form-input" 
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    disabled={formSubmitting}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea 
                    id="message" 
                    required 
                    placeholder="Describe your design or editing requirements..." 
                    className="form-textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    disabled={formSubmitting}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ alignSelf: 'flex-start' }}
                  disabled={formSubmitting}
                >
                  {formSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      {selectedProject && (
        <div
          className="portfolio-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div className="portfolio-modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              type="button"
              aria-label="Close preview"
              onClick={() => setSelectedProject(null)}
            >
              <Icons.Close />
            </button>
            <div className="portfolio-modal-media">
              {selectedProject.type === 'video' ? (
                <video src={selectedProject.src} controls autoPlay playsInline />
              ) : (
                <img src={selectedProject.src} alt={selectedProject.title} />
              )}
            </div>
            <div className="portfolio-modal-info">
              <span className="portfolio-tag" style={{ color: selectedProject.color }}>{selectedProject.tag}</span>
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.desc}</p>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-copy">
            <span>Kavin</span>
            <span>+91 84380 88819</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
          <div className="footer-links">
            <span className="footer-developed-by">Developed by</span>
            <a href="https://www.linkedin.com/in/sedhuramank8" target="_blank" rel="noreferrer" aria-label="LinkedIn Sedhuraman">
              <Icons.LinkedIn />
              <span>Sedhuraman</span>
            </a>
          </div>
        </div>
      </footer>

      {/* SCROLL TO TOP */}
      <button 
        className={`scroll-to-top ${scrollTopVisible ? 'visible' : ''}`} 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to Top"
      >
        <Icons.ArrowUp />
      </button>
    </>
  );
}
