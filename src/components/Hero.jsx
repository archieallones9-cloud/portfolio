import React from 'react';
import { siteConfig, heroData } from '../data';

const s = {
  section: {
    minHeight: '90vh', display: 'flex', flexDirection: 'column',
    justifyContent: 'center', padding: '3rem 2.5rem',
    maxWidth: '900px', margin: '0 auto', position: 'relative',
  },
  tag: {
    fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--teal)',
    letterSpacing: '0.14em', marginBottom: '1.5rem',
    display: 'flex', alignItems: 'center', gap: '10px',
    animation: 'fadeUp 0.7s ease 0.1s both',
  },
  tagLine: { width: '32px', height: '1px', background: 'var(--teal)', display: 'block' },
  h1: {
    fontFamily: 'var(--mono)', fontSize: 'clamp(2.6rem, 7vw, 5rem)',
    fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.02em',
    marginBottom: '1.25rem', animation: 'fadeUp 0.7s ease 0.2s both',
  },
  name: { color: 'var(--teal-light)' },
  sub: {
    fontSize: '1.05rem', color: 'var(--muted)', maxWidth: '480px',
    marginBottom: '2.5rem', lineHeight: 1.75,
    animation: 'fadeUp 0.7s ease 0.35s both',
  },
  btns: { display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: 'fadeUp 0.7s ease 0.5s both' },
  primary: {
    fontFamily: 'var(--mono)', fontSize: '12px', letterSpacing: '0.08em',
    padding: '0.7rem 1.5rem', background: 'var(--teal)', color: '#04342C',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 700,
  },
  outline: {
    fontFamily: 'var(--mono)', fontSize: '12px', letterSpacing: '0.08em',
    padding: '0.7rem 1.5rem', background: 'transparent', color: 'var(--teal-light)',
    border: '0.5px solid var(--teal-dim)', borderRadius: '4px', cursor: 'pointer',
  },
  grid: {
    position: 'absolute', right: '-1rem', top: '8rem',
    display: 'grid', gridTemplateColumns: 'repeat(6,20px)',
    gridTemplateRows: 'repeat(6,20px)', gap: '6px', opacity: 0.18,
  },
  dot: { width: '3px', height: '3px', background: 'var(--teal)', borderRadius: '50%', margin: '8px' },
};

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section style={s.section} id="hero">
      {/* Decorative dot grid */}
      <div style={s.grid}>
        {Array.from({ length: 36 }).map((_, i) => (
          <span key={i} style={{ display: 'block' }}><span style={s.dot} /></span>
        ))}
      </div>

      {siteConfig.available && (
        <div style={s.tag}>
          <span style={s.tagLine} />
          available for hire
        </div>
      )}

      <h1 style={s.h1}>
        {heroData.greeting}<br />
        <span style={s.name}>{siteConfig.name}.</span>
      </h1>

      <p style={s.sub}>{heroData.tagline}</p>

      <div style={s.btns}>
        <button style={s.primary} onClick={() => scrollTo('projects')}>View my work</button>
        <button style={s.outline} onClick={() => scrollTo('contact')}>Get in touch</button>
      </div>
    </section>
  );
}
