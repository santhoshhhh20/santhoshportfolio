import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { ArrowFillButton } from '@/components/ui/arrow-fill-button';
import { ProjectDetailView } from './ProjectDetailModal';
import { AchievementsModal } from './AchievementsModal';
import { PROJECTS_DATA, type ProjectCaseStudy } from '@/data/projects';

type FilterTab = 'All' | ProjectCaseStudy['filterGroup'];

const FILTER_TABS: FilterTab[] = ['All', 'Agentic AI', 'Full Stack', 'UI/UX & Brand'];

export const ProjectsSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.filterGroup === activeFilter);

  const openProjectsView = (project?: ProjectCaseStudy) => {
    setSelectedProject(project ?? null);
    setIsOpen(true);
  };

  const closeProjectsView = () => {
    setIsOpen(false);
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedProject) {
          setSelectedProject(null);
        } else {
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, selectedProject]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [selectedProject?.id, isOpen]);

  const projectsOverlay = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="projects-overlay"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#0C0C0C] text-[#D7E2EA] select-text"
          role="dialog"
          aria-modal="true"
          aria-label="Projects"
        >
          {/* Top Navigation Bar */}
          <div className="border-b border-[#D7E2EA]/10 bg-[#0C0C0C]/95 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
              {selectedProject ? (
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-widest text-[#D7E2EA] transition-colors hover:border-[#D7E2EA]/60 hover:bg-white/10"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Projects</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={closeProjectsView}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-widest text-[#D7E2EA] transition-colors hover:border-[#D7E2EA]/60 hover:bg-white/10"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Portfolio</span>
                </button>
              )}

              {!selectedProject ? (
                <div className="flex flex-wrap items-center gap-2">
                  {FILTER_TABS.map((tab) => {
                    const isActive = activeFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveFilter(tab)}
                        className={`rounded-full px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs uppercase tracking-widest transition-colors duration-200 ${
                          isActive
                            ? 'bg-[#FFFFFF] text-[#0C0C0C] font-semibold'
                            : 'border border-[#D7E2EA]/15 text-[#D7E2EA]/75 hover:border-[#D7E2EA]/40 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={closeProjectsView}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-widest text-[#D7E2EA] transition-colors hover:border-[#D7E2EA]/60 hover:bg-white/10"
                  aria-label="Close Projects"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Scrollable Body (List of Clean White Cards ↔ Detailed Breakdown) */}
          <div ref={scrollRef} data-lenis-prevent className="flex-1 overflow-y-auto">
            {selectedProject ? (
              <ProjectDetailView
                project={selectedProject}
                allProjects={PROJECTS_DATA}
                onSelectProject={(project) => setSelectedProject(project)}
              />
            ) : (
              <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-10 sm:py-14">
                <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h2 className="hero-heading font-black uppercase text-[clamp(2.5rem,8vw,88px)] leading-none">
                      Projects
                    </h2>
                    <p className="mt-3 text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-[#D7E2EA]/60">
                      Select Explore Project on any card to view full architecture &amp; specs
                    </p>
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/45">
                    Showing {String(visibleProjects.length).padStart(2, '0')} of{' '}
                    {String(PROJECTS_DATA.length).padStart(2, '0')}
                  </span>
                </div>

                {/* White Professional Project Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {visibleProjects.map((project, idx) => {
                    const isFeatured = activeFilter === 'All' && idx === 0;

                    return (
                      <article
                        key={project.id}
                        className={`group rounded-[28px] bg-[#FBF9F4] text-[#0C0C0C] border border-[#1D2433]/12 p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-1 ${
                          isFeatured
                            ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center'
                            : 'flex flex-col justify-between gap-6'
                        }`}
                      >
                        {/* Reference Image Frame */}
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className={`relative block w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 text-left ${
                            isFeatured ? 'lg:col-span-6 lg:order-2' : ''
                          }`}
                          aria-label={`Explore ${project.name}`}
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#0C0C0C] shadow-sm">
                              <span>{project.filterGroup}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </div>
                          </div>
                        </button>

                        {/* Minimal Card Info (Deep Details Hidden Inside Explore Project) */}
                        <div
                          className={`flex flex-col justify-between gap-5 ${
                            isFeatured ? 'lg:col-span-6 lg:order-1' : 'flex-1'
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className="font-black text-2xl sm:text-3xl leading-none tabular-nums"
                                style={{ color: project.cardAccent }}
                              >
                                {project.num}
                              </span>
                              <span className="rounded-full bg-[#F1EDE4] border border-[#1D2433]/12 px-3 py-1 text-[10px] sm:text-[11px] font-mono font-medium uppercase tracking-wider text-[#1D2433]/75">
                                {project.recognition || project.event || project.status}
                              </span>
                            </div>

                            <h3
                              onClick={() => setSelectedProject(project)}
                              className="cursor-pointer font-black uppercase tracking-tight leading-[0.98] text-3xl sm:text-4xl text-[#0C0C0C] transition-colors group-hover:text-zinc-700"
                            >
                              {project.name}
                            </h3>

                            <p className="text-sm sm:text-base font-medium leading-snug text-zinc-600">
                              {project.tagline}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-zinc-100 flex items-center justify-between gap-4">
                            <ArrowFillButton
                              btnText="Explore Project"
                              href={`#${project.id}`}
                              size="sm"
                              onClick={(event) => {
                                event.preventDefault();
                                setSelectedProject(project);
                              }}
                              bgColor="#0C0C0C"
                              textColor="#FFFFFF"
                              fillBgColor={project.cardAccent}
                              fillTextColor="#FFFFFF"
                              hoverFillBgColor={project.cardAccent}
                              hoverFillTextColor="#FFFFFF"
                              arrowColor="#FFFFFF"
                              hoverArrowColor="#FFFFFF"
                            />

                            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                              {project.stack[0]?.items.slice(0, 2).join(' · ')}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 py-24 sm:py-32 relative z-10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-10 text-center flex flex-col items-center gap-8">
        <div>
          <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none">
            Projects
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-xs sm:text-sm md:text-base font-light uppercase tracking-[0.18em] text-[#D7E2EA]/65">
            05 Systems Across Agentic AI, Smart Transit, Full-Stack &amp; Brand
          </p>
        </div>

        {/* Simple Quick-Jump Project Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-3xl">
          {PROJECTS_DATA.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => openProjectsView(project)}
              className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-wider text-[#D7E2EA]/85 transition-colors hover:border-[#D7E2EA]/45 hover:bg-white/[0.08] hover:text-white"
            >
              <span className="font-mono font-bold" style={{ color: project.accent }}>
                {project.num}
              </span>
              <span className="font-semibold">{project.name}</span>
            </button>
          ))}
        </div>

        {/* Explore Projects & Achievements CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ArrowFillButton
            btnText="Explore Projects"
            href="#projects"
            onClick={(event) => {
              event.preventDefault();
              openProjectsView();
            }}
            bgColor="#B600A8"
            textColor="#FFFFFF"
            fillBgColor="#FFFFFF"
            fillTextColor="#0C0C0C"
            hoverFillBgColor="#FFFFFF"
            hoverFillTextColor="#0C0C0C"
            arrowColor="#B600A8"
            hoverArrowColor="#0C0C0C"
            className="bg-[linear-gradient(123deg,#18011F_7%,#B600A8_37%,#7621B0_72%,#BE4C00_100%)] border-white/70 shadow-[0px_6px_22px_rgba(182,0,168,0.35)]"
          />

          <ArrowFillButton
            btnText="Achievements"
            href="#achievements"
            onClick={(event) => {
              event.preventDefault();
              setIsAchievementsOpen(true);
            }}
            bgColor="#FBF9F4"
            textColor="#1D2433"
            fillBgColor="#D90429"
            fillTextColor="#FFFFFF"
            hoverFillBgColor="#D90429"
            hoverFillTextColor="#FFFFFF"
            arrowColor="#FFFFFF"
            hoverArrowColor="#FFFFFF"
            className="border-white/80 shadow-[0px_6px_22px_rgba(251,249,244,0.16)]"
          />
        </div>
      </div>

      {typeof document !== 'undefined' ? createPortal(projectsOverlay, document.body) : projectsOverlay}
      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
      />
    </section>
  );
};
