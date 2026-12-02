"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { BorderBeam } from "@/components/magicui/border-beam";
import { projects, type Project } from "@/lib/data";
import { EASE, viewportConfig } from "@/lib/motion";

// ─── Flow Diagram Component ──────────────────────────────────────────────────

interface FlowDiagramProps {
  project: Project;
  animate: boolean;
}

function FlowDiagram({ project, animate }: FlowDiagramProps) {
  return (
    <div
      className="w-full my-1.5 py-1 overflow-x-auto no-scrollbar scroll-smooth"
      aria-label="Workflow pipeline architecture"
    >
      <div className="flex items-center gap-2 min-w-max pb-1">
        {project.flowNodes.map((label, i) => (
          <div key={i} className="flex items-center gap-2">
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={animate ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.35, delay: i * 0.08, ease: EASE }}
              className="relative flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(9,9,11,0.75)] backdrop-blur-md shadow-sm transition-all duration-200 hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] shrink-0" />
              <span className="font-mono text-xs font-semibold text-[#FAFAFA] tracking-wide whitespace-nowrap">
                {label}
              </span>
            </motion.div>

            {i < project.flowNodes.length - 1 && (
              <div className="flex items-center justify-center text-[#22D3EE]/70 shrink-0 px-0.5">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Project Card ────────────────────────────────────────────────────────────

interface ProjectCardProps {
  project: Project;
  index: number;
  isLead?: boolean;
}

function ProjectCard({ project, index, isLead = false }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos(null);
  }, []);

  return (
    <motion.article
      ref={ref}
      data-project-card=""
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportConfig}
      transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.32), ease: EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative flex flex-col bg-[#111114] rounded-[20px] border border-[rgba(255,255,255,0.08)] p-6 md:p-8 overflow-hidden group transition-all duration-300 hover:border-white/20 hover:-translate-y-1 ${
        isLead ? "lg:col-span-2" : "lg:col-span-1"
      }`}
    >
      {/* Border beam on the lead featured project */}
      {isLead && (
        <BorderBeam
          size={120}
          duration={12}
          colorFrom="#8B5CF6"
          colorTo="#22D3EE"
          borderWidth={1.5}
        />
      )}

      {/* Cursor-tracking radial spotlight */}
      {mousePos && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.14), transparent 75%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Subtle top inner gradient highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Top row: Number + Featured badge + Live link */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-2xl md:text-3xl font-bold text-[rgba(255,255,255,0.12)] leading-none select-none"
              aria-hidden="true"
            >
              {project.number}
            </span>
            {project.featured && (
              <span
                className="inline-flex w-fit text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full"
                style={{
                  background:
                    "linear-gradient(#111114, #111114) padding-box, linear-gradient(90deg, #8B5CF6, #22D3EE) border-box",
                  border: "1px solid transparent",
                  color: "#8B5CF6",
                }}
                aria-label="Featured project"
              >
                Featured
              </span>
            )}
          </div>

          {project.linkUrl && (
            <a
              href={project.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 font-mono text-xs text-[#22D3EE] hover:text-[#FAFAFA] transition-colors border border-white/10 bg-white/[0.03] hover:border-[#22D3EE]/40 hover:bg-[#22D3EE]/10 px-3 py-1.5 rounded-full"
              aria-label={`Visit ${project.linkLabel}`}
            >
              <span>{project.linkLabel}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-[#FAFAFA] leading-tight mb-2 font-space-grotesk">
          {project.title}
        </h3>

        {/* Summary */}
        <p className="text-sm md:text-[15px] text-[#A1A1AA] leading-relaxed mb-4 max-w-3xl">
          {project.summary}
        </p>

        {/* Architecture pipeline */}
        <div className="mb-4">
          <FlowDiagram project={project} animate={isInView} />
        </div>

        {/* Bullets */}
        <ul
          className={`space-y-2 mb-6 flex-1 ${
            isLead ? "grid grid-cols-1 md:grid-cols-3 gap-4 space-y-0" : ""
          }`}
          role="list"
        >
          {project.bullets.map((bullet, bi) => (
            <motion.li
              key={bi}
              initial={{ opacity: 0, x: -8 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
              transition={{ duration: 0.4, delay: 0.15 + bi * 0.06, ease: EASE }}
              className={`flex gap-2.5 text-sm text-[#A1A1AA] leading-relaxed ${
                isLead
                  ? "rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
                  : ""
              }`}
            >
              <span
                className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#8B5CF6]"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </motion.li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto pt-2" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <Chip key={tag} label={tag} />
          ))}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Projects Section ──────────────────────────────────────────────────────────

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowX = useTransform(scrollYProgress, [0, 1], ["25%", "75%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["15%", "80%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.08, 0.22, 0.08]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative z-10 w-full overflow-x-clip overflow-y-visible py-20 md:py-32 border-t border-[rgba(255,255,255,0.08)] bg-[#09090B]"
    >
      {/* Scroll-linked ambient background gradient */}
      {!prefersReduced && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            className="absolute w-[650px] max-w-[90vw] h-[650px] rounded-full"
            style={{
              left: glowX,
              top: glowY,
              x: "-50%",
              y: "-50%",
              opacity: glowOpacity,
              background:
                "radial-gradient(circle, #8B5CF6 0%, rgba(34,211,238,0.35) 45%, transparent 70%)",
              filter: "blur(130px)",
            }}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-4 mb-12 md:mb-16"
        >
          <SectionHeading
            label="04 / Projects"
            title="Selected Work"
            id="projects-heading"
          />
          <span className="font-mono text-xs text-[#A1A1AA] border border-white/10 bg-[#111114] px-3 py-1.5 rounded-full">
            {String(projects.length).padStart(2, "0")} Key Projects
          </span>
        </motion.div>

        {/* Bento Showcase Grid: Lead card full-width + 2x2 grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isLead={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
