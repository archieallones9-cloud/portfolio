import React, { useState } from 'react';
import { projectsData } from '../data';

const s = {
  section: { padding: '5rem 2.5rem', maxWidth: '900px', margin: '0 auto' },
  label: {
    fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--teal)',
    letterSpacing: '0.16em', marginBottom: '2rem',
    display: 'flex', alignItems: 'center', gap: '10px',
  },
  labelLine: { flex: 1, height: '0.5px', background: 'var(--border)', maxWidth: '200px', display: 'block' },
  h2: { fontFamily: 'var(--mono)', fontSize: '1.6rem', fontWeight: 700, marginBottom: '2rem' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' },
  card: (hovered) => ({
    background: 'var(--bg2)',
    border: `0.5px solid ${hovered ? 'var(--teal-dim)' : 'var(--border)'}`,
    borderRadius: '8px', padding: '1.5rem',
    cursor: 'default', position: 'relative', overflow: 'hidden',
    transform: hovered ? 'translateY(-3px)' : 'none',
    transition: 'border-color 0.2s, transform 0.2s',
  }),
  topBar: (hovered) => ({
    position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
    background: 'linear-gradient(90deg, var(--teal-dim), var(--teal-light))',
    opacity: hovered ? 1 : 0, transition: 'opacity 0.2s',
  }),
  num: { fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--teal-dim)', letterSpacing: '0.1em', marginBottom: '0.75rem' },
  title: { fontFamily: 'var(--mono)', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' },
  desc: { fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1rem' },
  stack: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.1rem' },
  pill: {
    fontFamily: 'var(--mono)', fontSize: '10px', padding: '2px 8px',
    background: 'rgba(29,158,117,0.1)', color: 'var(--teal-light)', borderRadius: '2px',
  },
  links: { display: 'flex', gap: '1rem' },
  link: { fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--muted)', textDecoration: 'none', letterSpacing: '0.06em' },
};

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={s.card(hovered)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={s.topBar(hovered)} />
      <div style={s.num}>{project.num}</div>
      <div style={s.title}>{project.title}</div>
      <div style={s.desc}>{project.description}</div>
      <div style={s.stack}>
        {project.stack.map((t) => <span key={t} style={s.pill}>{t}</span>)}
      </div>
      <div style={s.links}>
        {project.liveUrl && <a href={project.liveUrl} style={s.link}>Live demo →</a>}
        {project.npmUrl && <a href={project.npmUrl} style={s.link}>npm →</a>}
        {project.githubUrl && <a href={project.githubUrl} style={s.link}>GitHub →</a>}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section style={s.section} id="projects">
      <div style={s.label}>
        02 &mdash; projects
        <span style={s.labelLine} />
      </div>
      <h2 style={s.h2}>Things I've built</h2>
      <div style={s.grid}>
        {projectsData.map((p) => <ProjectCard key={p.num} project={p} />)}
      </div>
    </section>
  );
}
