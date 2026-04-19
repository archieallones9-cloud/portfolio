import React from 'react';
import { experienceData } from '../data';

const s = {
  section: { padding: '5rem 2.5rem', maxWidth: '900px', margin: '0 auto' },
  label: {
    fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--teal)',
    letterSpacing: '0.16em', marginBottom: '2rem',
    display: 'flex', alignItems: 'center', gap: '10px',
  },
  labelLine: { flex: 1, height: '0.5px', background: 'var(--border)', maxWidth: '200px', display: 'block' },
  h2: { fontFamily: 'var(--mono)', fontSize: '1.6rem', fontWeight: 700, marginBottom: '2rem' },
  item: {
    display: 'grid', gridTemplateColumns: '140px 1fr', gap: '2rem',
    padding: '1.75rem 0', borderBottom: '0.5px solid var(--border)',
  },
  year: { fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--muted)', paddingTop: '3px' },
  role: { fontFamily: 'var(--mono)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.2rem' },
  company: { fontSize: '0.85rem', color: 'var(--teal-light)', marginBottom: '0.6rem' },
  desc: { fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.7 },
};

export default function Experience() {
  return (
    <section style={s.section} id="experience">
      <div style={s.label}>
        03 &mdash; experience
        <span style={s.labelLine} />
      </div>
      <h2 style={s.h2}>Where I've worked</h2>
      <div style={{ borderTop: '0.5px solid var(--border)' }}>
        {experienceData.map((exp, i) => (
          <div key={i} style={s.item}>
            <div style={s.year}>{exp.period}</div>
            <div>
              <div style={s.role}>{exp.role}</div>
              <div style={s.company}>{exp.company}</div>
              <div style={s.desc}>{exp.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
