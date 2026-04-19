import React from 'react';
import { siteConfig } from '../data';

const styles = {
  nav: {
    position: 'sticky', top: 0, zIndex: 100,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 2.5rem', height: '56px',
    background: 'rgba(13,15,14,0.85)',
    backdropFilter: 'blur(12px)',
    borderBottom: '0.5px solid var(--border)',
  },
  logo: {
    fontFamily: 'var(--mono)', fontSize: '13px',
    color: 'var(--teal-light)', letterSpacing: '0.08em',
  },
  links: { display: 'flex', gap: '2rem' },
};

const linkStyle = {
  fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--muted)',
  textDecoration: 'none', letterSpacing: '0.06em',
  cursor: 'pointer', background: 'none', border: 'none',
};

const navItems = ['about', 'projects', 'experience', 'contact'];

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.logo}>{siteConfig.navLogo}</span>
      <div style={styles.links}>
        {navItems.map((item) => (
          <button key={item} style={linkStyle} onClick={() => scrollTo(item)}>
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}
