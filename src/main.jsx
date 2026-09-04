import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ChevronDown, ChevronRight, Check, Play, Menu, X, Globe2, Code2, Cloud, ShieldCheck, Database, Smartphone, Star, Send, Search, Compass, Palette, Rocket, Gauge, Settings2, Mail, Phone, MapPin, Linkedin, Facebook, Youtube, Instagram, Github, Twitter } from 'lucide-react';
import './styles.css';
import heroOffice from './assets/hero-office.png';
import heroBackgroundVideo from './assets/hero-background.mp4';
import heroService from './assets/hero-service.png';
import trustCodeImage from './assets/trust-code-image.png';
import trustBackground from './assets/trust-background.png';
import processReference from './assets/process-reference.png';
import shopifyLogo from './assets/brands/shopify.png';
import microsoftLogo from './assets/brands/microsoft.png';
import hubspotLogo from './assets/brands/hubspot.png';
import wordpressLogo from './assets/brands/wordpress.png';
import googleLogo from './assets/brands/google.png';
import amazonLogo from './assets/brands/amazon.png';
import videoWoman from './assets/video-woman.jpg';
import videoManWhite from './assets/video-man-white.webp';
import videoManGlasses from './assets/video-man-glasses.jpg';
import globalMap from './assets/global-map.png';
import cyberVisionLogo from './assets/cyber-vision-logo.png';
import cyberVisionFooterLogo from './assets/cyber-vision-footer-logo.png';

const img = (src) => src;

const brandLogos = [
  { name: 'Shopify', src: shopifyLogo },
  { name: 'Microsoft', src: microsoftLogo },
  { name: 'HubSpot', src: hubspotLogo },
  { name: 'WordPress', src: wordpressLogo },
  { name: 'Google', src: googleLogo },
  { name: 'Amazon', src: amazonLogo },
];

const videos = [
  videoWoman,
  videoManWhite,
  videoManGlasses,
  videoManWhite,
  videoManGlasses,
  videoWoman,
];

function Button({ children, secondary=false, href='#contact' }) {
  return <a className={`btn ${secondary ? 'btn-secondary' : ''}`} href={href}>{children}<ArrowUpRight size={15}/></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <div className="container nav">
      <a href="#top" className="logo"><img className="logo-image" src={cyberVisionLogo} alt="Cyber Vision Infotech" /><span>Cyber Vision<br/><b>Infotech</b></span></a>
      <button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <a href="#services">Services <ChevronDown size={13}/></a>
        <a href="#work">Work</a>
        <a href="#industries">Industries</a>
        <a href="#process">Process</a>
        <a href="#about">About</a>
        <Button href="#contact">Get in touch</Button>
      </nav>
    </div>
  </header>
}

function Hero() {
  return <section className="hero" id="top">
    <video className="hero-video-bg" autoPlay muted loop playsInline preload="metadata" poster={img(heroOffice)} aria-hidden="true">
      <source src={img(heroBackgroundVideo)} type="video/mp4" />
    </video>
    <div className="hero-video-overlay" aria-hidden="true"/>
    <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="eyebrow reveal reveal-top" style={{ '--reveal-delay': '0ms' }}>AFFORDABLE · EFFECTIVE · RELIABLE</p>
        <h1 className="reveal reveal-right" style={{ '--reveal-delay': '90ms' }}>We Provide The Best <span>IT Solutions For Your Business</span></h1>
        <p className="lead reveal reveal-bottom" style={{ '--reveal-delay': '170ms' }}>We believe that every business is unique. Our approach is never one-size-fits-all. We tailor our strategies, technology and delivery to fit your goals.</p>
        <div className="actions reveal reveal-bottom" style={{ '--reveal-delay': '250ms' }}><Button>Get Started</Button><Button secondary href="#work">View Our Work</Button></div>
        <div className="hero-mini-card reveal reveal-bottom" style={{ '--reveal-delay': '330ms' }}>
          <img src={img(heroService)} />
          <div><strong>End-to-End IT Services</strong><p>From strategy and design to development, cloud and support.</p></div>
        </div>
      </div>
      <div className="hero-visual reveal reveal-right" style={{ '--reveal-delay': '120ms' }}>
        <div className="hero-image-wrap"><img src={img(heroOffice)} /><div className="image-overlay"/></div>
        <div className="floating-badge"><span>01</span><small>Digital<br/>solutions</small></div>
      </div>
    </div>
  </section>
}

function Brands() {
  const loop = [...brandLogos, ...brandLogos];
  return <section className="brands" aria-label="Trusted technology partners">
    <div className="brands-track-wrap">
      <div className="brands-track">
        {loop.map((brand, i) => (
          <div className="brand" key={`${brand.name}-${i}`}>
            <img src={brand.src} alt={brand.name} />
          </div>
        ))}
      </div>
    </div>
  </section>
}

function Trust() {
  return <section className="section trust" id="about" style={{ '--trust-bg': `url(${trustBackground})` }}>
    <div className="container trust-grid">
      <div className="photo-card reveal reveal-left" style={{ '--reveal-delay': '80ms' }}>
        <img src={trustCodeImage} alt="Developer working at dual coding monitors" />
      </div>
      <div className="copy-block trust-copy">
        <p className="eyebrow blue reveal reveal-top" style={{ '--reveal-delay': '0ms' }}>— ABOUT COMPANY</p>
        <h2 className="reveal reveal-right" style={{ '--reveal-delay': '100ms' }}>Trusted by 3500+ Clients, agencies, and SaaS entrepreneurs across 92 countries</h2>
        <p className="reveal reveal-bottom" style={{ '--reveal-delay': '180ms' }}>Founded in 2012, CV Infotech (Cyber Vision Infotech Pvt. Ltd.) is a Gurugram-based software development and digital services company helping businesses turn ideas into powerful digital products. We specialize in building custom web applications, mobile apps, AI platforms, SaaS products, and eCommerce solutions tailored to each client's unique goals.</p>
        <div className="trust-features">
          <div className="trust-feature reveal reveal-bottom" style={{ '--reveal-delay': '260ms' }}>
            <div className="feature-title"><Check size={16}/><strong>99.9% Reliable Systems</strong></div>
            <span>Engineered with high tolerance and smart failovers.</span>
          </div>
          <div className="trust-feature reveal reveal-right" style={{ '--reveal-delay': '320ms' }}>
            <div className="feature-title"><Check size={16}/><strong>Expert Support</strong></div>
            <span>Dedicated response engineers ready 24/7/365.</span>
          </div>
        </div>
        <div className="trust-actions reveal reveal-right" style={{ '--reveal-delay': '390ms' }}>
          <Button>Learn More</Button>
          <span>Or explore our extensive service catalog.</span>
        </div>
      </div>
    </div>
  </section>
}

function Solutions() {
  const items = [
    {
      title: 'IT Infrastructure',
      short: 'Modernize systems, networks and core infrastructure for reliable growth.',
      detail: 'We design resilient infrastructure that keeps critical systems fast, secure and ready to scale.',
      Icon: Cloud,
    },
    {
      title: 'Cybersecurity & Compliance',
      short: 'Protect applications, data and operations with practical security controls.',
      detail: 'From threat protection to compliance readiness, we build security into the technology instead of adding it later.',
      Icon: ShieldCheck,
    },
    {
      title: 'Cloud & DevOps',
      short: 'Ship faster with automated, observable and scalable cloud environments.',
      detail: 'We streamline deployments, infrastructure and monitoring so engineering teams can release with confidence.',
      Icon: Cloud,
    },
    {
      title: 'Enterprise Software',
      short: 'Build dependable business software around the way your teams actually work.',
      detail: 'We turn complex workflows into maintainable digital products with clear architecture and measurable outcomes.',
      Icon: Database,
    },
  ];
  const [active, setActive] = useState(1);

  return <section className="section dark-section solutions-section" id="work">
    <div className="solution-orbit solution-orbit-one" aria-hidden="true" />
    <div className="solution-orbit solution-orbit-two" aria-hidden="true" />
    <div className="container two-col solution-grid">
      <div className="solution-copy">
        <p className="eyebrow reveal reveal-top" style={{ '--reveal-delay': '0ms' }}>— OUR SERVICES</p>
        <h2 className="reveal reveal-right" style={{ '--reveal-delay': '80ms' }}>Innovative IT Solutions for Your Business</h2>
        <p className="muted reveal reveal-bottom" style={{ '--reveal-delay': '150ms' }}>Technology built around your business needs — secure, scalable and designed to move your business forward.</p>
        <div className="accordion reveal reveal-bottom" style={{ '--reveal-delay': '230ms' }}>
          {items.map((item, i) => {
            const Icon = item.Icon;
            const isActive = active === i;
            return <div
              className={`accordion-row ${isActive ? 'active' : ''}`}
              key={item.title}
              onClick={() => setActive(isActive ? -1 : i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActive(isActive ? -1 : i);
                }
              }}
              tabIndex={0}
              role="button"
              aria-expanded={isActive}
            >
              <div className="accordion-main">
                <span className="accordion-label"><Icon size={17}/>{item.title}</span>
                <p className="accordion-detail">{item.short}</p>
              </div>
              <ChevronRight className="accordion-arrow" size={17}/>
            </div>
          })}
        </div>
      </div>
      <div className="solution-image reveal reveal-left" style={{ '--reveal-delay': '120ms' }}>
        <img src={img('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=90')} alt="Modern technology infrastructure" />
        <div className="solution-image-grid" aria-hidden="true" />
        <div className="solution-image-scan" aria-hidden="true" />
        <div className="solution-image-caption">
          <span className="solution-status-dot" />
          <div><strong>{active >= 0 ? items[active].title : 'Technology that works'}</strong><small>{active >= 0 ? items[active].detail : 'Built for security, speed and scale.'}</small></div>
        </div>
      </div>
    </div>
  </section>
}
function VideoTestimonials(){
  return <section className="section video-testimonials" id="testimonials">
    <div className="container video-testimonials-inner">
      <p className="eyebrow blue reveal reveal-top" style={{ '--reveal-delay': '0ms' }}>— OUR SERVICES</p>
      <h2 className="reveal reveal-right" style={{ '--reveal-delay': '80ms' }}>What Our Clients Are Saying</h2>
      <p className="section-intro video-intro reveal reveal-bottom" style={{ '--reveal-delay': '140ms' }}>Don't take our word for it. Hear from our clients how we have helped them achieve their goals.</p>
      <div className="video-grid">
        {videos.map((v,i)=><div className={`video-card video-card-${i+1} reveal ${i % 3 === 0 ? 'reveal-left' : i % 3 === 1 ? 'reveal-bottom' : 'reveal-right'}`} style={{ '--reveal-delay': `${180 + i * 70}ms` }} key={`${v}-${i}`}>
          <img src={v} alt="Client testimonial"/>
          <div className="play"><Play size={30} fill="currentColor" strokeWidth={1.5}/></div>
        </div>)}
      </div>
      <div className="center video-cta reveal reveal-bottom" style={{ '--reveal-delay': '560ms' }}><Button href="#reviews">More From Our Clients</Button></div>
    </div>
  </section>
}

function Process(){
  const steps=[
    {
      n:'01',
      t:'Discovery',
      d:'Understanding your goals, users, systems and the gaps holding growth back.',
      detail:'We map your business goals, existing architecture, user needs and technical constraints to identify risks, bottlenecks and the highest-value opportunities before any build begins.',
      Icon: Search,
    },
    {
      n:'02',
      t:'Planning & Design',
      d:'Turning requirements into a practical, scalable digital blueprint.',
      detail:'We define user journeys, system architecture, technical priorities and delivery milestones so the solution is built for performance, maintainability and long-term growth.',
      Icon: Compass,
    },
    {
      n:'03',
      t:'Agile Development',
      d:'Building, testing and refining software in focused delivery cycles.',
      detail:'Our teams work in focused iterations with continuous testing, code reviews and measurable milestones, keeping quality high while turning validated ideas into production-ready software.',
      Icon: Code2,
    },
    {
      n:'04',
      t:'Scale Delivery',
      d:'Moving from launch to reliable scale without unnecessary friction.',
      detail:'We prepare deployment, infrastructure, monitoring and support around your product so releases stay reliable, performance remains visible and scaling is predictable.',
      Icon: Rocket,
    },
  ];
  const [hovered,setHovered]=useState(null);
  return <section className="section dark-section process" id="process">
    <div className="process-bg-lines" aria-hidden="true"/>
    <div className="container process-layout">
      <div className="process-intro reveal reveal-left" style={{ '--reveal-delay': '0ms' }}>
        <p className="eyebrow">— OUR WORK PROCESS</p>
        <h2>How We Ensure Maximum<br className="process-title-break"/> Execution</h2>
        <p className="muted">Our process focuses on removing tech debt, implementing secure pipelines, and establishing absolute operational clarity.</p>
        <div className="process-photo"><img src={processReference} alt="Team member explaining software architecture"/></div>
      </div>
      <div className={`steps process-steps ${hovered !== null ? 'has-active-step' : ''} ${hovered !== null ? `active-step-${hovered + 1}` : ''}`} onMouseLeave={()=>setHovered(null)}>
        {steps.map((step,i)=>{
          const active=hovered===i;
          const Icon=step.Icon;
          return <div
            className={`step ${active?'is-expanded':''}`}
            key={step.n}
            onMouseEnter={()=>setHovered(i)}
            onClick={()=>setHovered(active ? null : i)}
            tabIndex={0}
            onFocus={()=>setHovered(i)}
            onBlur={(e)=>{if(!e.currentTarget.contains(e.relatedTarget)) setHovered(null)}}
            aria-expanded={active}
          >
            <div className="step-main">
              <div className="step-no">{step.n}</div>
              <div className="step-copy"><strong>{step.t}</strong><p>{step.d}</p></div>
              <ChevronRight className="step-arrow" size={19}/>
            </div>
            <div className="step-expanded-shell" aria-hidden={!active}>
              <div className="step-expanded">
                <div className="step-expanded-copy">
                  <p className="step-expanded-lead">{step.d}</p>
                  <p className="step-expanded-detail">{step.detail}</p>
                  <a href="#contact" className="step-read-more">Read more <ArrowUpRight size={13}/></a>
                </div>
                <div className="step-diagram" aria-hidden="true"><Icon size={25}/></div>
              </div>
            </div>
          </div>
        })}
      </div>
    </div>
    <div className="container process-cta reveal reveal-bottom" style={{ '--reveal-delay': '180ms' }}>
      <div className="process-cta-copy">
        <strong>Transforming Your Ideas Into Digital Reality</strong>
        <p>Partner with the industry's finest and elevate your technological agility index.</p>
        <form className="process-email" onSubmit={(e)=>e.preventDefault()}>
          <input type="email" aria-label="Your email" placeholder="Send your email"/>
          <button type="submit">Lets talk <ArrowUpRight size={13}/></button>
        </form>
      </div>
      <div className="process-expert">
        <div className="expert-heading"><div className="expert-avatars"><img src={videoManWhite} alt=""/><img src={videoManGlasses} alt=""/><img src={videoWoman} alt=""/></div><strong>Talk to our<br/>expert</strong></div>
        <a className="expert-button" href="#contact">Schedule Consult <ArrowUpRight size={14}/></a>
      </div>
    </div>
  </section>
}

const techGroups = [
  { title: 'FRONTEND & MOBILE', items: ['React JS','Next.js','Node.js','TypeScript','React Native','Flutter','Angular'] },
  { title: 'CMS & ECOMMERCE', items: ['PHP / Laravel','WordPress','Shopify','WooCommerce','Magento','PrestaShop'] },
  { title: 'INFRASTRUCTURE & DATA', items: ['MongoDB','PostgreSQL','AWS','Docker','iOS / Swift','Android','Vue.js'] },
  { title: 'AI TOOLS & BUILDERS', items: ['ChatGPT / OpenAI','GitHub Copilot','Cursor AI','Replit','Bolt / Lovable','Claude','Wix AI Website Builder','GoDaddy Website Builder'] },
  { title: 'PARTNERS & PROGRAMMES', items: ['Shopify Partner','Wix Studio Agency','Google Partner','Nasscom Member'] },
];
function Technologies(){
  return <section className="section tech" id="technology">
    <div className="tech-texture" aria-hidden="true" />
    <div className="tech-container">
      <div className="tech-heading">
        <p className="eyebrow blue reveal reveal-top" style={{ '--reveal-delay': '0ms' }}>— TECHNOLOGY STACK</p>
        <h2 className="reveal reveal-right" style={{ '--reveal-delay': '80ms' }}>We Build With the Best Tools</h2>
        <p className="section-intro reveal reveal-bottom" style={{ '--reveal-delay': '150ms' }}>Our full-stack capability and official partnerships, click any technology to explore our<br className="tech-copy-break"/> work in that stack.</p>
      </div>
      <div className="tech-groups">
        {techGroups.map((group, gi) => <div className={`tech-group tech-group-${gi+1} reveal reveal-bottom`} style={{ '--reveal-delay': `${220 + gi * 70}ms` }} key={group.title}>
          <div className="tech-group-title">{group.title}</div>
          <div className="tech-row">
            {group.items.map((name, i) => <button type="button" className={`tech-pill tech-pill-${(i + gi) % 6}`} key={name} title={`Explore ${name}`}>
              <span className="tech-icon"><Code2 size={13} strokeWidth={2.2}/></span>
              <span>{name}</span>
            </button>)}
          </div>
        </div>)}
      </div>
    </div>
  </section>
}

function Industries(){
  const cards=[
    ['FinTech & Banking','Military security for critical financial systems.',ShieldCheck,'fintech'],
    ['HealthTech & Med','Zero-error cloud telemedicine and care platforms.',Globe2,'health'],
    ['Global Commerce','Global multi-region catalog and commerce systems.',Smartphone,'commerce'],
    ['Logistics / Supply','Predictive supply fleet platforms and operations.',Database,'logistics'],
    ['SaaS Platforms','SaaS software optimized for scale and speed.',Cloud,'saas'],
    ['Robotics / IoT','Hardware endpoint coordination and connected systems.',Code2,'robotics'],
  ];
  return <section className="section dark-section industries" id="industries">
    <div className="container industries-container">
      <div className="industries-copy reveal reveal-left">
        <p className="eyebrow blue">— INDUSTRIES WE SERVE</p>
        <h2>Sectors Driving Modern Digital Enterprise</h2>
        <p className="muted">We integrate zero-latency structures directly into critical fields, assuring operational agility regardless of domain complexity.</p>
        <div className="industries-actions">
          <Button>See Case Studies</Button>
          <Button secondary href="#contact">Request Demo</Button>
        </div>
      </div>
      <div className="industry-grid">
        {cards.map(([title,desc,Icon,theme],i)=><article className={`industry-card industry-card-${theme} reveal reveal-right`} style={{'--reveal-delay':`${90+i*65}ms`}} key={title}>
          <div className="industry-thumb"><Icon size={25} strokeWidth={1.6}/><span/></div>
          <div className="industry-content"><strong>{title}</strong><p>{desc}</p></div>
          <ChevronRight className="industry-arrow" size={19}/>
        </article>)}
      </div>
    </div>
  </section>
}

function Reviews(){
  const reviews=[
    {
      text:'Switching our cloud architecture to TechZen saved our operations over 20% in system latency within the first two quarters of deployment.',
      name:'Alana Vance', role:'Director of Operations, NextVibe', avatar:videoWoman
    },
    {
      text:'Their cyber resilience defense systems are flawless. Real-time threat detection was tested during a critical scale surge and kept us entirely operational.',
      name:'Derrick Kox', role:'Principal Architect, SecureNet', avatar:videoManWhite, featured:true
    },
    {
      text:'The proprietary SaaS systems TechZen engineered for our commerce platform coordinates thousands of endpoints seamlessly every hour.',
      name:'Lara Croft', role:'Head of Infrastructure, CartFlow', avatar:videoManGlasses
    }
  ];
  return <section className="section reviews" id="reviews">
    <div className="container reviews-container">
      <div className="section-head reviews-head reveal reveal-bottom" style={{ '--reveal-delay': '0ms' }}>
        <div>
          <p className="eyebrow blue">— TESTIMONIALS</p>
          <h2>What Our Clients Say</h2>
          <p className="reviews-intro">Discover how global technical leaders elevate their core infrastructure standards with TechZen.</p>
        </div>
        <a href="#contact" className="reviews-view-all">View All <ArrowUpRight size={14}/></a>
      </div>
      <div className="review-grid">
        {reviews.map((review,i)=><article className={`review ${review.featured?'featured':''} reveal ${i===0?'reveal-left':i===1?'reveal-bottom':'reveal-right'}`} style={{'--reveal-delay':`${90+i*90}ms`}} key={review.name}>
          <div className="stars" aria-label="5 out of 5 stars">{[0,1,2,3,4].map(n=><Star key={n} size={13} fill="currentColor" strokeWidth={1.6}/>)}</div>
          <p>“{review.text}”</p>
          <div className="reviewer">
            <img className="review-avatar" src={review.avatar} alt=""/>
            <span><b>{review.name}</b><small>{review.role}</small></span>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

function Contact(){
  return <section className="section contact" id="contact">
    <div className="container contact-grid">
      <div className="contact-form reveal reveal-left" style={{'--reveal-delay':'80ms'}}>
        <h2>Ready to Build Something Great?</h2>
        <p>Connect directly with our master Sec-Ops engineers.</p>
        <form onSubmit={e=>e.preventDefault()}>
          <label>Your Name</label>
          <input placeholder="Enter name"/>
          <label>Corporate Email</label>
          <input placeholder="you@company.com" type="email"/>
          <div className="form-row">
            <div><label>Country</label><input placeholder="Your country name"/></div>
            <div><label>Your Phone</label><input placeholder="Your country name"/></div>
          </div>
          <label>Project Overview</label>
          <textarea placeholder="Briefly describe requirement..." rows="4"/>
          <button className="btn" type="submit">Submit Sec-Ops Ticket</button>
        </form>
      </div>
      <div className="global-card reveal reveal-right" style={{'--reveal-delay':'150ms'}}>
        <p className="eyebrow blue">— CONTACT TECHZEN</p>
        <h2>Accelerate Your Core Technology Transition</h2>
        <p>Our engineers are online around the clock, delivering zero-latency enterprise solutions across the globe.</p>
        <div className="global-contact-grid">
          <div className="global-contact-item"><span className="contact-icon"><Globe2 size={15}/></span><div><strong>Global HQ</strong><small>800 Infrastructure Ave, San Francisco, CA</small></div></div>
          <div className="global-contact-item"><span className="contact-icon"><Send size={14}/></span><div><strong>Engineering Ticket Support</strong><small>support@techzen.io</small></div></div>
          <div className="global-contact-item"><span className="contact-icon"><Send size={14}/></span><div><strong>Engineering Ticket Support</strong><small>support@techzen.io</small></div></div>
        </div>
        <div className="map"><img src={globalMap} alt="Global presence map with India highlighted"/></div>
      </div>
    </div>
  </section>
}

function FinalCTA(){
  return <section className="final-cta">
    <div className="container final-cta-inner reveal reveal-bottom" style={{'--reveal-delay':'80ms'}}>
      <div><p className="eyebrow blue">— LET'S BUILD TOGETHER</p><h2>Ready to turn your next idea into reality?</h2><p>Tell us what you're building and we'll help you plan the fastest path from concept to launch.</p></div>
      <Button href="#contact">Start Your Project</Button>
    </div>
  </section>
}
function Footer(){
  const footerColumns=[
    ['WEB & MOBILE','Website Development','Web Development','React JS','Node.js','Flutter Apps','Mobile App Development','AI SEO Agency','React Native','Android Apps','iOS Apps','UI/UX Design','Web Design Company India','Squarespace Development'],
    ['ECOMMERCE & MORE','WordPress & WooCommerce','eCommerce Development','WordPress Malware Removal','Hire Shopify Developers','BigCommerce Development','Angular Development','MERN Stack Development','AI SEO Agency','AI Development','SaaS Development','White Label Dev'],
    ['AI & BUILDERS','AI Tool Comparisons','Best Vibe Coding Tools','AI Models Guide','AI Website Builder','Replit AI Development','Vibe Coding to Production','Cursor AI Development','AI App Builder Alternatives','Wix AI Website Builder','GoDaddy Website Builder'],
    ['HIRE DEVELOPERS','Hire eCommerce Developers','Hire Shopify Developers','Hire PrestaShop Developers','Hire Magento Developers','Hire OpenCart Developers','Hire React Native Devs','Hire MERN Stack Developers','Hire PHP Developers','Hire Android Developers','White Label Development','Hire Developers UK'],
    ['COMPANY','About Us','Company Information','Case Studies','Portfolio','Client Reviews','Blog','Web Dev & AI Glossary','Career','Contact Us'],
  ];
  const socials=[
    [Linkedin,'LinkedIn'],[Twitter,'X'],[Facebook,'Facebook'],[Youtube,'YouTube'],[Instagram,'Instagram'],[Github,'GitHub']
  ];
  return <footer>
    <div className="container footer-grid">
      <div className="footer-brand">
        <a href="#top" className="footer-logo"><img src={cyberVisionFooterLogo} alt="Cyber Vision Infotech" /></a>
        <p>India's trusted software development company serving USA, UK, Australia and Canada since 2012.</p>
        <div className="footer-contact">
          <a href="mailto:letsbuild@cvinfotech.com"><Mail size={14}/> <span>letsbuild@cvinfotech.com</span></a>
          <a href="tel:+918882886294"><Phone size={14}/> <span>+91 88828 86294</span></a>
          <span><MapPin size={14}/> <span>Udyog Vihar, Gurugram,<br/>India</span></span>
        </div>
        <div className="socials">{socials.map(([Icon,label])=><a href="#" aria-label={label} key={label}><Icon size={15}/></a>)}</div>
      </div>
      {footerColumns.map((col,i)=><div className={`footer-col footer-col-${i+1}`} key={col[0]}>
        <strong>{col[0]}</strong>
        {col.slice(1).map(x=><a href="#" key={x}>{x}</a>)}
        {col[0]==='COMPANY' && <><strong className="footer-subhead">PRICING GUIDES</strong><a href="#">Web Development Cost</a><a href="#">App Development Cost</a><a href="#">SaaS Development Cost</a><a href="#">AI Development Cost</a><a href="#">Developer Hiring Cost</a></>}
      </div>)}
    </div>
    <div className="container footer-bottom"><span>© 2026 Cyber Vision Infotech. All rights reserved.</span><span>Privacy · Terms · Cookies</span></div>
  </footer>
}

function useRevealAnimations() {
  React.useEffect(() => {
    document.body.classList.add('js-ready');
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function App(){useRevealAnimations();return <><Header/><main><Hero/><Brands/><Trust/><Solutions/><VideoTestimonials/><Process/><Technologies/><Industries/><Reviews/><Contact/><FinalCTA/></main><Footer/></>}

createRoot(document.getElementById('root')).render(<App/>);
