import React from 'react';
import { aboutData } from '../data';

const s = {
  section: { padding: '5rem 2.5rem', maxWidth: '900px', margin: '0 auto' },
  label: {
    fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--teal)',
    letterSpacing: '0.16em', marginBottom: '2rem',
    display: 'flex', alignItems: 'center', gap: '10px',
  },
  labelLine: { flex: 1, height: '0.5px', background: 'var(--border)', maxWidth: '200px', display: 'block' },
  h2: { fontFamily: 'var(--mono)', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1.25rem' },
  grid: { display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '3rem', alignItems: 'start' },
  text: { color: 'var(--muted)', fontSize: '0.97rem', lineHeight: 1.85 },
  skillsBox: {
    background: 'var(--bg2)', border: '0.5px solid var(--border)',
    borderRadius: '8px', padding: '1.25rem',
  },
  skillsTitle: {
    fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--teal)',
    letterSpacing: '0.14em', marginBottom: '1rem',
  },
  tags: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  tag: {
    fontFamily: 'var(--mono)', fontSize: '11px', padding: '4px 10px',
    background: 'var(--bg3)', color: 'var(--teal-light)',
    border: '0.5px solid var(--border)', borderRadius: '3px',
  },
};

export default function About() {
  return (
    <section style={s.section} id="about">
      <div style={s.label}>
        01 &mdash; about
        <span style={s.labelLine} />
      </div>
      <div style={s.grid}>
        <div>
          <h2 style={s.h2}>Who I am</h2>
          <div style={s.text}>
            {aboutData.paragraphs.map((p, i) => (
              <p key={i} style={i > 0 ? { marginTop: '1rem' } : {}}>{p}</p>
            ))}
          </div>
        </div>
        <div style={s.skillsBox}>
          <div style={s.skillsTitle}>tech stack</div>
          <div style={s.tags}>
            {aboutData.skills.map((skill) => (
              <span key={skill} style={s.tag}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
