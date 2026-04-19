import React from 'react';
import { siteConfig } from '../data';

const s = {
  section: { padding: '5rem 2.5rem', maxWidth: '900px', margin: '0 auto' },
  label: {
    fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--teal)',
    letterSpacing: '0.16em', marginBottom: '2rem',
    display: 'flex', alignItems: 'center', gap: '10px',
  },
  labelLine: { flex: 1, height: '0.5px', background: 'var(--border)', maxWidth: '200px', display: 'block' },
  inner: {
    background: 'var(--bg2)', border: '0.5px solid var(--border)',
    borderRadius: '12px', padding: '2.5rem',
    display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
  },
  title: { fontFamily: 'var(--mono)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' },
  sub: { color: 'var(--muted)', maxWidth: '400px', marginBottom: '2rem', fontSize: '0.95rem' },
  links: { display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' },
  link: {
    fontFamily: 'var(--mono)', fontSize: '12px', letterSpacing: '0.08em',
    padding: '0.65rem 1.25rem', border: '0.5px solid var(--border)',
    borderRadius: '4px', color: 'var(--text)', textDecoration: 'none',
  },
};

const contactLinks = (cfg) => [
  { label: 'email me', href: `mailto:${cfg.email}` },
  { label: 'LinkedIn', href: cfg.linkedin },
  { label: 'GitHub', href: cfg.github },
  { label: 'Resume PDF', href: cfg.resumeUrl },
];

export default function Contact() {
  return (
    <section style={s.section} id="contact">
      <div style={s.label}>
        04 &mdash; contact
        <span style={s.labelLine} />
      </div>
      <div style={s.inner}>
        <div style={s.title}>Let's work together</div>
        <p style={s.sub}>
          I'm open to full-time roles, freelance projects, and interesting collaborations.
          Drop me a message!
        </p>
        <div style={s.links}>
          {contactLinks(siteConfig).map(({ label, href }) => (
            <a key={label} href={href} style={s.link}>{label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
