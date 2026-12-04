import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Zap,
  ShieldCheck,
  Layers,
  Cpu,
  Globe,
  CreditCard,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Terminal,
  Activity,
  Smartphone,
  Laptop,
  HelpCircle,
  Box
} from 'lucide-react';

const pricingData = {
  web: [
    {
      name: "Starter Web",
      range: "₹25,000 – ₹45,000",
      usdRange: "$600 – $1,100",
      duration: "1 – 2 Weeks",
      description: "Ideal for professional landing pages and conversion-focused business sites.",
      features: [
        "Responsive SEO-Optimized Website",
        "React/Vite Performance Stack",
        "Contact Forms & Lead Generation",
        "User Analytics Integration",
        "Basic Admin Panel",
        "Cloud Deployment (Vercel/AWS)",
        "Post-delivery Support"
      ],
      samples: ["Portfolio Sites", "Landing Pages", "Business Info Sites", "Simple Blogs"],
      monthlyBreakdown: [
        { month: "Phase 1", focus: "Design, Frontend & Hosting" }
      ],
      icon: <Globe size={24} />
    },
    {
      name: "Professional Web",
      range: "₹55,000 – ₹95,000",
      usdRange: "$1,400 – $2,400",
      duration: "3 – 5 Weeks",
      description: "Scalable web applications with complex logic and database integrations.",
      features: [
        "Advanced Management Dashboards",
        "Full E-commerce Checkout Flow",
        "Secure Payment Gateways",
        "Custom Database Architecture",
        "Role-based User Access",
        "Interactive UI Animations",
        "API Third-party Integrations"
      ],
      samples: ["Rental Portals", "Inventory Systems", "Booking Platforms", "E-commerce Stores"],
      monthlyBreakdown: [
        { month: "Phase 1", focus: "Core Architecture & Backend" },
        { month: "Phase 2", focus: "Frontend, API & Beta Testing" }
      ],
      popular: true,
      icon: <Layers size={24} />
    },
    {
      name: "Advanced SaaS",
      range: "₹1,50,000 – ₹3,00,000+",
      usdRange: "$3,500 – $7,000+",
      duration: "8 – 12 Weeks",
      description: "Enterprise-grade SaaS platforms built for high-scale performance.",
      features: [
        "Full-stack Multi-tenant SaaS",
        "Automated Billing & Subscriptions",
        "Real-time Data Processing",
        "AI/ML API Integrations",
        "Advanced Security Audits",
        "Microservices Architecture",
        "Technical Documentation"
      ],
      samples: ["SaaS Product Platforms", "Complex CRM Systems", "Social Media Engines", "Financial Tools"],
      monthlyBreakdown: [
        { month: "Phase 1", focus: "Discovery & Infrastructure" },
        { month: "Phase 2", focus: "Module Development & API" },
        { month: "Phase 3+", focus: "Scale Tuning & Deployment" }
      ],
      icon: <Cpu size={24} />
    }
  ],
  mobile: [
    {
      name: "Basic App",
      range: "₹35,000 – ₹60,000",
      usdRange: "$850 – $1,500",
      duration: "2 – 3 Weeks",
      description: "User-friendly mobile applications focused on core utility and performance.",
      features: [
        "iOS & Android (Cross-platform)",
        "React Native / Expo Workflow",
        "Smooth Interface Transitions",
        "Push Notification System",
        "Social Login Integration",
        "App Store Submission Support",
        "Basic Cache Optimization"
      ],
      samples: ["Utility Apps", "Educational Apps", "Lifestyle Trackers", "Basic Social Apps"],
      monthlyBreakdown: [
        { month: "Phase 1", focus: "UI/UX & Core Functionality" }
      ],
      icon: <Smartphone size={24} />
    },
    {
      name: "Pro Mobile App",
      range: "₹75,000 – ₹1,30,000",
      usdRange: "$1,800 – $3,200",
      duration: "4 – 7 Weeks",
      description: "High-performance apps with complex offline capabilities and custom logic.",
      features: [
        "Native Device API Integration",
        "Advanced State Management",
        "Complex Backend Sync Engine",
        "Real-time Chat & Updates",
        "Custom Animated UI/UX",
        "In-app Purchase Systems",
        "Advanced Performance Tuning"
      ],
      samples: ["Delivery Apps", "Fintech Solutions", "Service Marketplaces", "Healthcare Apps"],
      monthlyBreakdown: [
        { month: "Phase 1", focus: "Feature Set A & API Sync" },
        { month: "Phase 2", focus: "Feature Set B & UI Polish" }
      ],
      popular: true,
      icon: <Smartphone size={24} />
    },
    {
      name: "Advanced Mobile",
      range: "₹1,80,000 – ₹3,20,000+",
      usdRange: "$4,000 – $7,500+",
      duration: "8 – 14 Weeks",
      description: "Large-scale mobile ecosystems with proprietary features and high security.",
      features: [
        "High-Security Data Encryption",
        "Enterprise-grade Scalability",
        "Offline-First Architecture",
        "Custom Payment Gateways",
        "Advanced AI Integration",
        "Multi-language Support",
        "Long-term Strategy Planning"
      ],
      samples: ["Enterprise Mobile Tools", "Complex Social Platforms", "Streaming Apps", "B2B Ecosystems"],
      monthlyBreakdown: [
        { month: "Phase 1-2", focus: "Native APIs & Core Logic" },
        { month: "Phase 3-4", focus: "Encryption & Enterprise Sync" }
      ],
      icon: <Cpu size={24} />
    }
  ],
  hybrid: [
    {
      name: "Full Ecosystem",
      range: "₹2,00,000 – ₹3,80,000+",
      usdRange: "$4,500 – $8,500+",
      duration: "10 – 16 Weeks",
      description: "Complete digital ecosystem including Web Platform + Mobile Application.",
      features: [
        "Unified Centralized Backend",
        "Synchronized Web Dashboard",
        "React Native Mobile (iOS/Android)",
        "Cross-platform User Experience",
        "Automated Cloud Infrastructure",
        "Advanced Security Suite",
        "Performance Monitoring Tools"
      ],
      samples: ["Full Startup Product Launch", "Managed Business Ecosystems", "Sync-heavy Platforms"],
      monthlyBreakdown: [
        { month: "Phase 1-3", focus: "Unified Backend & Web" },
        { month: "Phase 4-6", focus: "Mobile Apps & Ecosystem Sync" }
      ],
      popular: true,
      icon: <Box size={24} />
    },
    {
      name: "Enterprise Solutions",
      range: "₹4,00,000+",
      usdRange: "$9,500+",
      duration: "4 – 6 Months (Custom)",
      description: "Custom high-scale systems built for companies and full product cycles.",
      features: [
        "Scalable Microservices",
        "AI/Automation Workflows",
        "Analytics & BI Integration",
        "Web + Multi-platform Apps",
        "Dedicated System Maintenance",
        "Legacy Migration Support",
        "Consultancy & Growth Roadmap"
      ],
      samples: ["Total Digital Transformation", "High-scale SaaS Infrastructure", "AI-driven Ecosystems"],
      monthlyBreakdown: [
        { month: "Milestones", focus: "Dedicated Support & Roadmap" }
      ],
      icon: <Terminal size={24} />
    }
  ]
};

const FreelancePage = () => {
  const [activeCategory, setActiveCategory] = useState('web');
  const [currency, setCurrency] = useState('INR');
  const [selectedPlan, setSelectedPlan] = useState(pricingData.web[1] || pricingData.web[0]);
  const [carouselIndex, setCarouselIndex] = useState(1);
  const carouselRef = React.useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToCard = (idx, instant = false) => {
    const container = carouselRef.current;
    if (!container) return;
    const cards = container.querySelectorAll('.apple-carousel-card');
    const target = cards[idx];
    if (target) {
      const targetLeft = target.offsetLeft - (container.clientWidth - target.clientWidth) / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: instant ? 'auto' : 'smooth',
      });
      setCarouselIndex(idx);
      setSelectedPlan(pricingData[activeCategory][idx]);
    }
  };

  useEffect(() => {
    const defaultIdx = pricingData[activeCategory].length > 1 ? 1 : 0;
    setSelectedPlan(pricingData[activeCategory][defaultIdx]);
    setCarouselIndex(defaultIdx);
    const timer = setTimeout(() => scrollToCard(defaultIdx, true), 40);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const cards = Array.from(container.querySelectorAll('.apple-carousel-card'));
    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const diff = Math.abs(containerCenter - cardCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    if (closestIdx !== carouselIndex) {
      setCarouselIndex(closestIdx);
      setSelectedPlan(pricingData[activeCategory][closestIdx]);
    }
  };

  const getLowerLimit = (range) => {
    return range.split('–')[0].trim();
  };

  return (
    <div className="freelance-page" style={{
      background: 'var(--primary-color)',
      minHeight: '100vh',
      color: 'var(--text-primary)',
      paddingTop: '110px',
      paddingBottom: '100px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label" style={{ display: 'block', marginBottom: '0.85rem' }}>
              Freelance Services
            </span>
            <h1 style={{
              fontSize: 'clamp(2.4rem, 7vw, 4.2rem)',
              fontWeight: 800,
              marginBottom: '1.25rem',
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: 'var(--text-primary)'
            }}>
              Project <span className="editorial-serif" style={{ color: 'var(--accent-color)', fontSize: '1.08em' }}>Pricing</span>
            </h1>
            <p style={{
              maxWidth: '720px',
              margin: '0 auto',
              color: 'var(--text-secondary)',
              fontSize: '1.05rem',
              lineHeight: 1.7
            }}>
              Choose the right development path for your business. From individual apps to full ecosystems.
              <br />
              <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>One-Time Project Costs</span> — Milestone-based payments for development. Ongoing maintenance & updates are billed separately.
            </p>

            {/* Core Principles Row */}
            <div className="freelance-principles" style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2.25rem',
              flexWrap: 'wrap'
            }}>
              {[
                { icon: <ShieldCheck size={20} />, title: "Fixed Budget", desc: "Know the total cost upfront" },
                { icon: <Activity size={20} />, title: "Progress Payments", desc: "Pay only as we hit goals" },
                { icon: <Layers size={20} />, title: "Feature-Driven", desc: "Price scales with complexity" }
              ].map((item, i) => (
                <div key={i} className="bento-card freelance-principle-card" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.9rem 1.3rem',
                  borderRadius: '14px'
                }}>
                  <div style={{ color: 'var(--accent-color)' }}>{item.icon}</div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* How it Works: The Simple 5-Step Process */}
        <div className="freelance-how-it-works" style={{ marginBottom: '5.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              How It Works
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>A simple, transparent path from idea to launch.</p>
          </div>

          <div className="freelance-steps-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
            position: 'relative'
          }}>
            {[
              { id: "01", title: "Discovery", desc: "We discuss your features and requirements." },
              { id: "02", title: "Fixed Quote", desc: "You get a total project price (no strings)." },
              { id: "03", title: "50% Deposit", desc: "We start building immediately." },
              { id: "04", title: "Milestones", desc: "You review work in stages." },
              { id: "05", title: "Final Launch", desc: "Pay balance and go live!" }
            ].map((step, i) => (
              <div key={i} className="bento-card" style={{ padding: '1.5rem' }}>
                <div style={{ color: 'var(--accent-color)', fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>{step.id}</div>
                <h4 style={{ margin: '0 0 0.45rem 0', color: 'var(--text-primary)', fontWeight: 700 }}>{step.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Category Switcher Tabs */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '4rem'
        }}>
          {/* Category + Currency Row */}
          <div className="freelance-controls-row" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.85rem',
            flexWrap: 'wrap',
            marginBottom: '1.5rem',
            width: '100%',
          }}>
            <div className="freelance-tabs" style={{
              display: 'inline-flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '0.3rem',
              borderRadius: '999px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              gap: '0.2rem',
            }}>
              {['web', 'mobile', 'hybrid'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="freelance-tab-btn"
                  style={{
                    padding: '0.6rem 1.25rem',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    borderRadius: '999px',
                    background: activeCategory === cat ? 'var(--btn-solid-bg)' : 'transparent',
                    color: activeCategory === cat ? 'var(--btn-solid-text)' : 'var(--text-secondary)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cat === 'web' && <Laptop size={15} />}
                  {cat === 'mobile' && <Smartphone size={15} />}
                  {cat === 'hybrid' && <Box size={15} />}
                  {cat === 'hybrid' ? 'Web + Mobile' : cat === 'web' ? 'Web' : 'Mobile'}
                </button>
              ))}
            </div>

            {/* INR / USD Currency Toggle */}
            <div className="freelance-currency-pill" style={{
              display: 'inline-flex',
              padding: '0.3rem',
              borderRadius: '999px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              gap: '0.2rem',
            }}>
              {[
                { id: 'INR', label: 'INR ₹' },
                { id: 'USD', label: 'USD $' },
              ].map((curr) => (
                <button
                  key={curr.id}
                  onClick={() => setCurrency(curr.id)}
                  className="freelance-currency-btn"
                  style={{
                    padding: '0.6rem 1rem',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    background: currency === curr.id ? 'var(--accent-color)' : 'transparent',
                    color: currency === curr.id ? '#fff' : 'var(--text-secondary)',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {curr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clarity Banner */}
          <div className="freelance-clarity-banner" style={{
            background: 'var(--accent-soft)',
            border: '1px solid rgba(217, 93, 57, 0.25)',
            padding: '0.7rem 1.4rem',
            borderRadius: '999px',
            fontSize: '0.84rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            textAlign: 'center',
          }}>
            <ShieldCheck size={16} style={{ color: 'var(--accent-color)' }} />
            Fixed project quotes for development. Ongoing maintenance is billed separately.
          </div>
        </div>

        {/* Apple-Style Horizontal Snap Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            style={{
              marginBottom: '5rem',
              position: 'relative',
              width: '100vw',
              marginLeft: 'calc(50% - 50vw)',
            }}
          >
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="apple-carousel-track"
              style={{
                display: 'flex',
                gap: 'clamp(1rem, 2vw, 1.75rem)',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                scrollBehavior: 'smooth',
                paddingTop: '1rem',
                paddingBottom: '1.75rem',
                paddingLeft: 'calc(50vw - min(260px, 38vw))',
                paddingRight: 'calc(50vw - min(260px, 38vw))',
                WebkitOverflowScrolling: 'touch',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                alignItems: 'stretch',
              }}
            >
              {pricingData[activeCategory].map((plan, index) => {
                const isActive = carouselIndex === index;
                return (
                  <motion.div
                    key={plan.name}
                    onClick={() => scrollToCard(index)}
                    animate={{
                      scale: isActive ? 1 : 0.93,
                      opacity: isActive ? 1 : 0.55,
                      borderColor: isActive
                        ? 'var(--accent-color)'
                        : 'var(--border-subtle)',
                    }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="bento-card apple-carousel-card"
                    style={{
                      flex: '0 0 min(520px, 76vw)',
                      scrollSnapAlign: 'center',
                      padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      background: 'var(--bg-surface)',
                      boxShadow: isActive
                        ? '0 24px 54px rgba(0, 0, 0, 0.24)'
                        : 'var(--card-shadow)',
                      cursor: 'pointer',
                      position: 'relative',
                    }}
                  >
                    <div>
                      {/* Top Row: Icon + Recommended Pill */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.4rem' }}>
                        <div style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '14px',
                          background: 'var(--accent-soft)',
                          color: 'var(--accent-color)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          {plan.icon}
                        </div>
                        {plan.popular && (
                          <span style={{
                            background: 'var(--accent-color)',
                            color: '#fff',
                            padding: '0.28rem 0.8rem',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            borderRadius: '999px',
                          }}>
                            Recommended
                          </span>
                        )}
                      </div>

                      {/* Title & Subtitle */}
                      <h3 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: '0.45rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                        {plan.name}
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.55 }}>
                        {plan.description}
                      </p>

                      {/* Price Block */}
                      <div style={{
                        padding: '1.1rem 1.2rem',
                        borderRadius: '16px',
                        background: 'var(--primary-color)',
                        border: '1px solid var(--border-subtle)',
                        marginBottom: '1.5rem',
                      }}>
                        <div style={{ fontSize: 'clamp(1.45rem, 3.2vw, 1.75rem)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                          {currency === 'USD' ? plan.usdRange : plan.range}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--accent-color)', fontWeight: 600, marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Clock size={13} /> One-time build · {plan.duration}
                        </div>
                      </div>

                      {/* Clean Feature List */}
                      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {plan.features.slice(0, 5).map((feature, i) => (
                          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                            <CheckCircle2 size={15} style={{ color: 'var(--accent-color)', flexShrink: 0 }} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Tags + CTA */}
                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                        {plan.samples.slice(0, 3).map((sample, i) => (
                          <span key={i} style={{
                            fontSize: '0.73rem',
                            background: 'var(--bg-muted)',
                            padding: '0.28rem 0.65rem',
                            borderRadius: '999px',
                            color: 'var(--text-secondary)',
                          }}>
                            {sample}
                          </span>
                        ))}
                      </div>

                      <Link
                        to="/contact"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.45rem',
                          width: '100%',
                          padding: '0.85rem 1.25rem',
                          borderRadius: '999px',
                          background: isActive ? 'var(--btn-solid-bg)' : 'var(--bg-muted)',
                          color: isActive ? 'var(--btn-solid-text)' : 'var(--text-primary)',
                          fontWeight: 600,
                          fontSize: '0.88rem',
                          textDecoration: 'none',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        Start with {plan.name} <ArrowRight size={15} />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Apple-style Dots + Prev/Next Controls */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '0.75rem',
            }}>
              <button
                onClick={() => scrollToCard(Math.max(0, carouselIndex - 1))}
                disabled={carouselIndex === 0}
                aria-label="Previous plan"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '999px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: carouselIndex === 0 ? 'not-allowed' : 'pointer',
                  opacity: carouselIndex === 0 ? 0.35 : 1,
                  transition: 'opacity 0.2s ease, border-color 0.2s ease',
                }}
              >
                <ChevronLeft size={18} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                {pricingData[activeCategory].map((plan, idx) => (
                  <button
                    key={plan.name}
                    onClick={() => scrollToCard(idx)}
                    aria-label={`View ${plan.name}`}
                    style={{
                      width: carouselIndex === idx ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '999px',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      background: carouselIndex === idx ? 'var(--accent-color)' : 'var(--border-strong)',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                ))}
              </div>

              <button
                onClick={() => scrollToCard(Math.min(pricingData[activeCategory].length - 1, carouselIndex + 1))}
                disabled={carouselIndex === pricingData[activeCategory].length - 1}
                aria-label="Next plan"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '999px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: carouselIndex === pricingData[activeCategory].length - 1 ? 'not-allowed' : 'pointer',
                  opacity: carouselIndex === pricingData[activeCategory].length - 1 ? 0.35 : 1,
                  transition: 'opacity 0.2s ease, border-color 0.2s ease',
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pricing Model FAQ Section */}
        <div className="grid-responsive" style={{ gap: '2rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card"
            style={{ padding: 'clamp(1.4rem, 4vw, 2.25rem)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem', color: 'var(--accent-color)' }}>
              <HelpCircle size={22} />
              <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 700 }}>Pricing FAQ</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>Is this a monthly subscription?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  No. All prices shown are for the <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>total project</span>. You pay for the completed product, not for the time spent every month.
                </div>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>Why is there a price range?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Final cost depends on <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>features and complexity</span>. A simpler app sits near the lower end, while custom dashboards and AI workflows sit higher.
                </div>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>Who owns the final codebase?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>You do.</span> Upon final payment, 100% of the intellectual property and source code is transferred to you.
                </div>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>Is fixed-price better than hourly?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Yes. Hourly billing can lead to surprise costs. Fixed quotes give you <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>100% budget certainty</span> from day one.
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card"
            style={{ padding: 'clamp(1.4rem, 4vw, 2.25rem)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem', color: 'var(--accent-color)' }}>
              <Activity size={22} />
              <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 700 }}>Milestone Process</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>When do payments happen?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Our standard approach is <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>50% upfront</span> to initiate. The remaining <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>50% is milestone-based</span>, paid as deliverables are approved.
                </div>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>What if the scope changes?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Significant feature additions result in a <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>scope revision</span> and a corresponding update to the project estimate.
                </div>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>How do we track progress?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  We provide <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>weekly syncs</span> and a private staging URL where you can test the live progress of your build.
                </div>
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>Is there post-launch support & maintenance?</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  Yes. Every project includes a <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>30-day launch bug-fix window</span>. After that, ongoing maintenance, server/dependency updates, and feature additions carry <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>separate monthly or per-task maintenance charges</span>.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Ongoing Maintenance Plans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bento-card"
          style={{
            marginTop: '2.5rem',
            padding: '2.25rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <span className="section-label" style={{ display: 'block', marginBottom: '0.35rem' }}>
                Post-Launch Care
              </span>
              <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1.3rem', fontWeight: 800 }}>
                Ongoing Maintenance Charges
              </h3>
            </div>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Optional after your initial 30-day launch window
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div style={{ padding: '1.35rem', borderRadius: '16px', background: 'var(--primary-color)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-color)', marginBottom: '0.35rem' }}>
                Basic Maintenance
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                {currency === 'USD' ? '$150 – $250 / mo' : '₹6,000 – ₹10,000 / mo'}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                Uptime monitoring, dependency & security updates, backups, and minor bug fixes.
              </p>
            </div>

            <div style={{ padding: '1.35rem', borderRadius: '16px', background: 'var(--primary-color)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-color)', marginBottom: '0.35rem' }}>
                Growth & Feature Support
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                {currency === 'USD' ? '$300 – $550 / mo' : '₹12,000 – ₹22,000 / mo'}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                Everything in Basic plus priority support, performance tuning, and ongoing UI/feature updates.
              </p>
            </div>

            <div style={{ padding: '1.35rem', borderRadius: '16px', background: 'var(--primary-color)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-color)', marginBottom: '0.35rem' }}>
                On-Demand / Per Task
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Custom Quote
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                Pay only when you need specific updates, OS/store compliance fixes, or new modules.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Clarification Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bento-card"
          style={{
            marginTop: '2.5rem',
            padding: 'clamp(1.4rem, 4vw, 2.25rem)',
            background: 'var(--bg-muted)',
          }}
        >
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'start', flexWrap: 'wrap' }}>
            <div style={{
              background: 'var(--accent-soft)',
              padding: '0.75rem',
              borderRadius: '12px',
              color: 'var(--accent-color)'
            }}>
              <ShieldCheck size={24} />
            </div>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <h4 style={{ color: 'var(--text-primary)', margin: '0 0 0.75rem 0', fontSize: '1.05rem', fontWeight: 700 }}>
                Project Clarification
              </h4>
              <p style={{
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                fontSize: '0.94rem',
                margin: 0,
              }}>
                All listed pricing represents the <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Total Project Estimate</span> for initial design, development, testing, and deployment.
                Ongoing maintenance, third-party hosting/API fees, and post-launch feature updates are <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>charged separately</span> after the 30-day launch window and are always defined clearly before starting.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .apple-carousel-track::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 768px) {
          .freelance-page {
            padding-top: 90px !important;
            padding-bottom: 60px !important;
          }
          .freelance-principles {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .freelance-principle-card {
            width: 100% !important;
          }
          .freelance-how-it-works {
            margin-bottom: 3.5rem !important;
          }
          .freelance-steps-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 0.75rem !important;
          }
          .freelance-steps-grid > div:last-child {
            grid-column: span 2;
          }
          .freelance-controls-row {
            flex-direction: column !important;
            gap: 0.75rem !important;
          }
          .freelance-tabs {
            width: 100%;
            max-width: 350px;
          }
          .freelance-tab-btn {
            flex: 1;
            justify-content: center;
            padding: 0.55rem 0.65rem !important;
            font-size: 0.76rem !important;
            gap: 0.3rem !important;
          }
          .freelance-currency-btn {
            padding: 0.5rem 0.95rem !important;
            font-size: 0.76rem !important;
          }
          .freelance-clarity-banner {
            border-radius: 14px !important;
            padding: 0.75rem 1rem !important;
            font-size: 0.8rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default FreelancePage;
