import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ProjectCaseStudy } from '@/data/projects';

interface ProjectDetailViewProps {
  project: ProjectCaseStudy;
  allProjects: ProjectCaseStudy[];
  onSelectProject: (project: ProjectCaseStudy) => void;
}

type DetailTab = 'all' | 'flow' | 'architecture' | 'stack';

const DETAIL_TABS: { id: DetailTab; label: string }[] = [
  { id: 'all', label: 'All Details' },
  { id: 'flow', label: 'Problem & Flow' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'stack', label: 'Stack & Impact' },
];

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  allProjects,
  onSelectProject,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('all');

  useEffect(() => {
    setActiveTab('all');
  }, [project.id]);

  const showFlow = activeTab === 'all' || activeTab === 'flow';
  const showArch = activeTab === 'all' || activeTab === 'architecture';
  const showStack = activeTab === 'all' || activeTab === 'stack';

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx >= 0 ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-10 sm:py-14 space-y-8">
      {/* Cream-White Hero Overview Card */}
      <div className="rounded-[24px] sm:rounded-[28px] bg-[#FBF9F4] text-[#1A202C] border border-[#1D2433]/12 p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex h-7 items-center rounded-full px-3 text-xs font-bold font-mono text-white"
                style={{ backgroundColor: project.cardAccent }}
              >
                {project.num}
              </span>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#1D2433]/60">
                {project.category}
              </span>
            </div>

            <h3 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.95] text-[#0C0C0C]">
              {project.name}
            </h3>

            <p className="text-base sm:text-xl font-semibold text-[#1D2433]">{project.tagline}</p>

            <p className="text-sm sm:text-base leading-relaxed text-[#3F4856]">{project.summary}</p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="rounded-full border border-[#1D2433]/15 bg-[#F1EDE4] px-3.5 py-1 text-xs font-medium text-[#1D2433]">
                {project.developer}
              </span>
              {project.event && (
                <span className="rounded-full border border-[#1D2433]/15 bg-[#F1EDE4] px-3.5 py-1 text-xs font-medium text-[#1D2433]">
                  {project.event}
                </span>
              )}
              {project.recognition && (
                <span
                  className="rounded-full px-3.5 py-1 text-xs font-semibold text-white"
                  style={{ backgroundColor: project.cardAccent }}
                >
                  {project.recognition}
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#1D2433]/15 bg-zinc-100 shadow-md">
              <img src={project.image} alt={project.imageAlt} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Section Separator Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-y border-[#D7E2EA]/15 py-4">
        {DETAIL_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-widest transition-colors ${
                isActive
                  ? 'bg-[#FBF9F4] text-[#0C0C0C] font-semibold'
                  : 'border border-[#D7E2EA]/20 text-[#D7E2EA]/75 hover:border-[#D7E2EA]/50 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Problem vs Solution + Pipeline (Separate Cream-White Cards) */}
      {showFlow && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Challenge Card */}
            <div className="rounded-2xl bg-[#FBF9F4] text-[#1A202C] border border-[#1D2433]/12 p-6 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)] space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#B91C1C]">
                The Challenge
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#334155]">
                {project.problem.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B91C1C]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solution Card */}
            <div className="rounded-2xl bg-[#FBF9F4] text-[#1A202C] border border-[#1D2433]/12 p-6 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)] space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#15803D]">
                Proposed Solution
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#334155]">
                {project.solution.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* System Architecture Flow Card */}
          <div className="rounded-2xl bg-[#FBF9F4] text-[#1A202C] border border-[#1D2433]/12 p-6 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)] space-y-4">
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#1D2433]/65">
              System Architecture Flow
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {project.pipeline.map((step, i) => (
                <React.Fragment key={step}>
                  <div className="flex items-center gap-2 rounded-xl border border-[#1D2433]/12 bg-[#F1EDE4] px-3 py-2 text-xs sm:text-sm font-semibold text-[#1A202C]">
                    <span className="font-mono text-[10px] text-[#1D2433]/50">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </div>
                  {i < project.pipeline.length - 1 && (
                    <span className="text-xs font-mono text-[#1D2433]/40">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Multi-Agent / Engineering Architecture (Separate Cream-White Cards) */}
      {showArch && (
        <div className="space-y-4">
          <div className="px-1">
            <div className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/65 mb-1">
              {project.architectureHeading}
            </div>
            <p className="text-sm text-[#D7E2EA]/80">{project.architectureSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.architectureModules.map((mod) => (
              <div
                key={mod.code}
                className="rounded-2xl bg-[#FBF9F4] text-[#1A202C] border border-[#1D2433]/12 p-5 shadow-[0_14px_34px_rgba(0,0,0,0.28)]"
              >
                <span
                  className="inline-block font-mono text-[10px] font-bold uppercase tracking-widest mb-1.5"
                  style={{ color: project.cardAccent }}
                >
                  {mod.code}
                </span>
                <h4 className="text-base font-bold text-[#0C0C0C] mb-1">{mod.title}</h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#3F4856]">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>

          {project.relatedConcepts && (
            <div className="rounded-2xl bg-[#FBF9F4] text-[#1A202C] border border-dashed border-[#1D2433]/25 p-5 sm:p-6 shadow-[0_14px_34px_rgba(0,0,0,0.28)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#0C0C0C]">
                  {project.relatedConcepts.title}
                </h4>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#1D2433]/55">
                  Roadmap
                </span>
              </div>
              <p className="text-xs text-[#3F4856]">{project.relatedConcepts.note}</p>
              <div className="flex flex-wrap gap-2">
                {project.relatedConcepts.items.map((concept) => (
                  <span
                    key={concept}
                    className="rounded-full border border-[#1D2433]/15 bg-[#F1EDE4] px-3 py-1 text-xs font-medium text-[#1D2433]"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Features, Tech Stack & Contribution (Separate Cream-White Cards) */}
      {showStack && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 rounded-2xl bg-[#FBF9F4] text-[#1A202C] border border-[#1D2433]/12 p-6 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)] space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#1D2433]/65">
                Core Capabilities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.coreFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-[#1E293B]">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.cardAccent }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#FBF9F4] text-[#1A202C] border border-[#1D2433]/12 p-6 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)] space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#1D2433]/65">
                Technology Stack
              </h4>
              <div className="space-y-3.5">
                {project.stack.map((group) => (
                  <div key={group.layer} className="space-y-1.5">
                    <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D2433]/55">
                      {group.layer}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#1D2433]/12 bg-[#F1EDE4] px-2.5 py-1 text-xs font-medium text-[#1A202C]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FBF9F4] text-[#1A202C] border border-[#1D2433]/12 p-6 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.28)] space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#1D2433]/65">
                  Santhosh&apos;s Contribution
                </h4>
                <p className="text-sm leading-relaxed text-[#334155]">{project.contribution}</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#1D2433]/65">
                  Target Applications
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.applications.map((app) => (
                    <span
                      key={app}
                      className="rounded-full border border-[#1D2433]/12 bg-[#F1EDE4] px-3 py-1 text-xs font-medium text-[#1A202C]"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#1D2433]/12 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#475569]">
              <p>
                <strong className="text-[#0C0C0C] font-semibold">Value:</strong> {project.valueNote}
              </p>
              <p>
                <strong className="text-[#0C0C0C] font-semibold">Status:</strong> {project.statusNote}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Prev / Next Project Switcher */}
      <div className="flex items-center justify-between gap-4 border-t border-[#D7E2EA]/15 pt-6">
        {prevProject ? (
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F4] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#0C0C0C] transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              {prevProject.num} · {prevProject.name}
            </span>
          </button>
        ) : (
          <span />
        )}

        {nextProject ? (
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F4] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#0C0C0C] transition-transform hover:-translate-y-0.5"
          >
            <span>
              {nextProject.num} · {nextProject.name}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
};
