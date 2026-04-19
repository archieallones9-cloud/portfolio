import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { siteConfig } from './data';

const footerStyle = {
  textAlign: 'center', padding: '2rem',
  fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--muted)',
  borderTop: '0.5px solid var(--border)', letterSpacing: '0.06em',
};

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer style={footerStyle}>{siteConfig.footerText}</footer>
    </>
  );
}
