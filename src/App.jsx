import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

import Hero from './components/Hero';
import EditorialGallery from './components/EditorialGallery';
import Reasons from './components/Reasons';
import Letter from './components/Letter';
import Surprise from './components/Surprise';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-pearl text-charcoal font-sans selection:bg-rose-gold selection:text-white overflow-hidden">
      <Hero />
      <EditorialGallery />
      <Reasons />
      <Letter />
      <Surprise />
    </div>
  );
}