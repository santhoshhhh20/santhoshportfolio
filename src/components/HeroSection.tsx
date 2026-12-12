import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';

const NAV_LINKS = [
  { label: 'About', targetId: 'about' },
  { label: 'Skills', targetId: 'services' },
  { label: 'Projects', targetId: 'projects' },
  { label: 'Contact', targetId: 'contact' },
];

export const HeroSection: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-[100svh] h-[100svh] w-full relative flex flex-col justify-between overflow-hidden bg-[#0C0C0C]">
      {/* Navbar */}
      <FadeIn y={-20} delay={0} className="w-full z-20">
        <nav className="flex justify-between items-center px-5 sm:px-6 md:px-10 pt-5 sm:pt-6 md:pt-8 w-full">
          {NAV_LINKS.map((item) => (
            <button
              key={item.targetId}
              type="button"
              onClick={() => handleScrollTo(item.targetId)}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.4rem] cursor-pointer hover:opacity-70 transition-opacity duration-200"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <div className="flex-grow flex flex-col justify-center items-center px-4 sm:px-6 md:px-10 z-0">
        <div className="overflow-hidden w-full text-center">
          <FadeIn y={40} delay={0.15}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none w-full text-[11.5vw] sm:text-[13vw] md:text-[14vw] lg:text-[15vw] mt-4 md:-mt-5">
              Hi, i&apos;m santhosh
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5 sm:gap-4 px-5 sm:px-6 md:px-10 pb-6 sm:pb-8 md:pb-10 w-full z-20">
        <FadeIn y={20} delay={0.35}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[260px] sm:max-w-[230px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.8rem, 1.4vw, 1.5rem)' }}
          >
            a founder &amp; developer driven by crafting striking and intelligent solutions
          </p>
        </FadeIn>

        <FadeIn y={20} delay={0.5}>
          <ContactButton onClick={() => handleScrollTo('contact')} />
        </FadeIn>
      </div>
    </section>
  );
};
