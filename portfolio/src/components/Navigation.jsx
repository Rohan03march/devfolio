import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  { name: 'Experience', href: '/experience' },
  { name: 'Contact', href: '/contact' },
];

const Navigation = ({ theme = 'dark', onToggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const NavLink = ({ item, mobile = false }) => {
    const isActive = location.pathname === item.href;

    const handleClick = (e) => {
      if (item.href === '/' && location.pathname === '/') {
        e.preventDefault();
        if (window.__lenis) {
          window.__lenis.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
      if (mobile) setMobileMenuOpen(false);
    };

    return (
      <Link
        to={item.href}
        onClick={handleClick}
        style={{
          fontSize: mobile ? '1.25rem' : '0.88rem',
          fontWeight: isActive ? 700 : 500,
          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
          textDecoration: 'none',
          padding: mobile ? '0.8rem 0' : '0.45rem 0.85rem',
          borderRadius: '999px',
          transition: 'color 0.2s ease, background 0.2s ease',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        className="nav-item-link"
      >
        {item.name}
      </Link>
    );
  };

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: scrolled ? '0.7rem' : '1.15rem',
          left: 0,
          width: '100%',
          zIndex: 100,
          display: 'flex',
          justifyContent: 'center',
          padding: '0 1.25rem',
          pointerEvents: 'none',
          transition: 'top 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: scrolled ? '820px' : '1120px',
            background: scrolled ? 'var(--nav-bg-scrolled)' : 'var(--nav-bg)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '999px',
            padding: scrolled
              ? '0.35rem 0.48rem 0.35rem 1.1rem'
              : '0.52rem 0.65rem 0.52rem 1.4rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: scrolled
              ? '0 14px 36px rgba(0, 0, 0, 0.5)'
              : '0 4px 16px rgba(0, 0, 0, 0.2)',
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: 'auto',
          }}
        >
          <Link
            to="/"
            style={{
              fontSize: scrolled ? '1rem' : '1.15rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              textDecoration: 'none',
              letterSpacing: '-0.03em',
              whiteSpace: 'nowrap',
              transition: 'font-size 0.35s ease',
            }}
          >
            Rohan P<span style={{ color: 'var(--accent-color)' }}>.</span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }} className="desktop-only">
            {navItems.map((item) => (
              <NavLink key={item.name} item={item} />
            ))}
            <Link
              to="/freelance"
              style={{
                padding: '0.55rem 1.15rem',
                borderRadius: '999px',
                background: 'var(--btn-solid-bg)',
                color: 'var(--btn-solid-text)',
                fontWeight: 600,
                fontSize: '0.84rem',
                textDecoration: 'none',
                marginLeft: '0.5rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                transition: 'transform 0.2s ease, background 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--accent-color)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--btn-solid-bg)';
                e.currentTarget.style.color = 'var(--btn-solid-text)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Freelance <ArrowUpRight size={14} />
            </Link>

            {/* Desktop Light / Dark Theme Toggle */}
            <button
              onClick={(e) => onToggleTheme?.(e)}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                background: 'var(--primary-color)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                marginLeft: '0.25rem',
                transition: 'transform 0.2s ease, border-color 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-color)';
                e.currentTarget.style.color = 'var(--accent-color)';
                e.currentTarget.style.transform = 'rotate(15deg) scale(1.06)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.transform = 'rotate(0deg) scale(1)';
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Mobile Actions: Theme Toggle + Menu Button */}
          <div style={{ display: 'none', alignItems: 'center', gap: '0.45rem' }} className="mobile-actions">
            <button
              onClick={(e) => onToggleTheme?.(e)}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                background: 'var(--primary-color)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              style={{
                background: 'var(--bg-muted)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                padding: '0.55rem',
                borderRadius: '999px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99,
              background: 'rgba(12, 12, 14, 0.96)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
            }}
          >
            <div
              className="bento-card"
              style={{
                width: '100%',
                maxWidth: '360px',
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                textAlign: 'center',
              }}
            >
              {navItems.map((item) => (
                <NavLink key={item.name} item={item} mobile />
              ))}
              <Link
                to="/freelance"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  marginTop: '1rem',
                  padding: '0.9rem',
                  borderRadius: '999px',
                  background: '#f4f3ef',
                  color: '#0c0c0e',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textDecoration: 'none',
                }}
              >
                Freelance Pricing
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 820px) {
          .desktop-only { display: none !important; }
          .mobile-actions { display: inline-flex !important; }
        }
        .nav-item-link:hover {
          color: var(--text-primary) !important;
          background: rgba(255, 255, 255, 0.06);
        }
      `}</style>
    </>
  );
};

export default Navigation;
