import React from 'react';
import { FadeIn } from './FadeIn';
import { PhantomGallery } from '@/components/ui/cue-phantom-infinite-gallery';
import AnodizedInk from '@/components/ui/anodized-ink';

export const GallerySection: React.FC = () => {
  return (
    <section
      id="gallery"
      className="bg-[#0C0C0C] text-[#D7E2EA] pt-16 sm:pt-24 pb-10 sm:pb-12 border-t border-[#D7E2EA]/10 relative z-10 overflow-hidden"
    >
      {/* Anodized Ink Background */}
      <div className="absolute inset-0 z-0">
        <AnodizedInk
          height="100%"
          preset="crimson"
          colors={{ deep: '#060102', ink: '#d90429', sheen: '#d7e2ea' }}
          speed={0.7}
          turbulence={0.9}
          sheen={0.75}
          glow={0.7}
          vignette={0.75}
          maxDpr={1.25}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C0C0C] via-black/30 to-[#0C0C0C]"
        />
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-10 mb-8 sm:mb-10 text-center relative z-10 pointer-events-none">
        <FadeIn y={30} delay={0}>
          <h2 className="hero-heading font-black uppercase text-center text-[clamp(2.5rem,9vw,110px)] leading-none">
            Moments
          </h2>
          <p className="hidden md:block mx-auto mt-3 max-w-lg text-center text-xs sm:text-sm text-[#D7E2EA]/75 uppercase tracking-widest drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            Drag, throw, or click any frame to explore hackathons, builds &amp; milestones
          </p>
          <p className="md:hidden mx-auto mt-2.5 max-w-xs text-center text-[11px] text-[#D7E2EA]/75 uppercase tracking-widest">
            Swipe or tap any moment to explore
          </p>
        </FadeIn>
      </div>

      <div className="w-full md:border-y border-[#D7E2EA]/10 relative z-10">
        <PhantomGallery className="bg-transparent" />
      </div>
    </section>
  );
};
