import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import AnodizedInk from '@/components/ui/anodized-ink';

interface FloatingPhotoConfig {
  src: string;
  alt: string;
  positionClass: string;
  sizeClass: string;
  aspectClass: string;
  enterX: number;
  baseRotate: number;
  floatDuration: number;
  delay: number;
  parallaxDirection: 1 | -1;
}

const FLOATING_PHOTOS: FloatingPhotoConfig[] = [
  {
    src: '/about/about-1.png',
    alt: 'Santhosh Kumar portrait in suit',
    positionClass: 'top-5 left-3 sm:top-[6%] sm:left-[3%] lg:left-[4%]',
    sizeClass: 'w-[82px] sm:w-[130px] md:w-[165px] lg:w-[195px] xl:w-[225px]',
    aspectClass: 'aspect-square',
    enterX: -70,
    baseRotate: -5,
    floatDuration: 5.4,
    delay: 0.1,
    parallaxDirection: -1,
  },
  {
    src: '/about/about-2.png',
    alt: 'Santhosh SK 11 National Hockey Player',
    positionClass: 'top-5 right-3 sm:top-[6%] sm:right-[3%] lg:right-[4%]',
    sizeClass: 'w-[74px] sm:w-[115px] md:w-[145px] lg:w-[170px] xl:w-[195px]',
    aspectClass: 'aspect-[3/4]',
    enterX: 70,
    baseRotate: 5,
    floatDuration: 6.2,
    delay: 0.18,
    parallaxDirection: -1,
  },
  {
    src: '/about/about-3.png',
    alt: 'Santhosh studio behind the scenes',
    positionClass: 'bottom-5 left-3 sm:bottom-[6%] sm:left-[3%] lg:left-[5%]',
    sizeClass: 'w-[86px] sm:w-[135px] md:w-[170px] lg:w-[195px] xl:w-[225px]',
    aspectClass: 'aspect-[5/4]',
    enterX: -70,
    baseRotate: 4,
    floatDuration: 5.8,
    delay: 0.25,
    parallaxDirection: 1,
  },
  {
    src: '/about/about-4.png',
    alt: 'Santhosh academic rank felicitation on stage',
    positionClass: 'bottom-5 right-3 sm:bottom-[6%] sm:right-[3%] lg:right-[4%]',
    sizeClass: 'w-[90px] sm:w-[145px] md:w-[180px] lg:w-[210px] xl:w-[240px]',
    aspectClass: 'aspect-[4/3]',
    enterX: 70,
    baseRotate: -4,
    floatDuration: 6.6,
    delay: 0.32,
    parallaxDirection: 1,
  },
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const topParallaxY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const bottomParallaxY = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="min-h-[100svh] w-full relative flex flex-col justify-center items-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 md:py-24 overflow-hidden"
    >
      {/* Anodized Ink Background */}
      <div className="absolute inset-0 z-0">
        <AnodizedInk
          height="100%"
          preset="crimson"
          colors={{ deep: '#060102', ink: '#d90429', sheen: '#d7e2ea' }}
          speed={0.75}
          turbulence={0.95}
          sheen={0.8}
          glow={0.75}
          vignette={0.72}
          maxDpr={1.25}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C0C0C] via-black/35 to-[#0C0C0C]/85"
        />
      </div>

      {/* Floating PNG Photo Cards in the 4 Corner Zones (md+ desktop/tablet) */}
      {FLOATING_PHOTOS.map((photo) => {
        const parallaxY = photo.parallaxDirection === -1 ? topParallaxY : bottomParallaxY;

        return (
          <motion.div
            key={photo.src}
            style={{ y: parallaxY }}
            className={`hidden md:block absolute ${photo.positionClass} ${photo.sizeClass} z-[5] pointer-events-auto`}
          >
            <motion.div
              initial={{ opacity: 0, x: photo.enterX, scale: 0.88 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.85,
                delay: photo.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                animate={{
                  y: [-9, 9, -9],
                  x: [-3, 3, -3],
                  rotate: [photo.baseRotate - 1.8, photo.baseRotate + 1.8, photo.baseRotate - 1.8],
                }}
                transition={{
                  duration: photo.floatDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{
                  scale: 1.07,
                  rotate: 0,
                  y: -4,
                  transition: { type: 'spring', stiffness: 280, damping: 20 },
                }}
                className={`relative w-full ${photo.aspectClass} overflow-hidden rounded-[16px] sm:rounded-[22px] shadow-[0_24px_55px_rgba(0,0,0,0.75)]`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Heading */}
      <FadeIn y={40} delay={0} className="z-10 mb-8 sm:mb-12 md:mb-14 pointer-events-none">
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]">
          About me
        </h2>
      </FadeIn>

      {/* Animated Paragraph */}
      <div className="z-10 text-center max-w-[680px] xl:max-w-[760px] mb-12 sm:mb-16 md:mb-20 px-4 pointer-events-none">
        <AnimatedText
          text="I'm a full-stack developer and AI entrepreneur passionate about engineering intelligent, scalable, and high-performance digital products. As the Founder of Intasia, I architect AI-powered SaaS platforms by leveraging Agentic AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), AI automation, RESTful APIs, cloud-native architectures, and workflow orchestration with n8n. My expertise spans full-stack development, CRM systems, backend architecture, database optimization, and API integrations. I focus on building secure, scalable, and automation-first solutions that transform complex business challenges into impactful digital experiences."
          className="text-[#D7E2EA] font-medium leading-relaxed text-center text-[clamp(0.95rem,1.8vw,1.3rem)] drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* Contact Button */}
      <FadeIn y={20} delay={0.1} className="z-10 pointer-events-auto">
        <ContactButton onClick={handleScrollToContact} />
      </FadeIn>
    </section>
  );
};
