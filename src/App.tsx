import { lazy, Suspense, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Preloader } from './components/Preloader';
import { ChatWidget } from './components/ChatWidget';

const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({ default: m.GallerySection }))
);
const TestimonialsVariant = lazy(() =>
  import('./components/Testimonials').then((m) => ({ default: m.TestimonialsVariant }))
);
const Skiper39 = lazy(() =>
  import('./components/Skiper39').then((m) => ({ default: m.Skiper39 }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans overflow-x-clip select-none">
        {/* Premium cinematic preloader */}
        <Preloader />
        <ChatWidget />

        {/* Hero Section */}
        <HeroSection />

        {/* About Section */}
        <AboutSection />

        {/* Services/Skills Section */}
        <ServicesSection />

        {/* Projects Section */}
        <ProjectsSection />

        {/* Below-the-fold Lazy Sections */}
        <Suspense fallback={<div className="min-h-[50vh] bg-[#0C0C0C]" />}>
          {/* Gallery Section */}
          <GallerySection />

          {/* Testimonials Section */}
          <TestimonialsVariant />

          {/* Crowd Animation Section */}
          <Skiper39 />

          {/* Contact Section */}
          <ContactSection />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
