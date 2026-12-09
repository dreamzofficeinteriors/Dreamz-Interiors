import React from "react";
import { TransitionLink } from "@/components/PageTransition";
import { CaseStudy } from "@/content/projects";

interface ProjectCardProps {
  project: CaseStudy;
  index?: number;
  className?: string;
}

export default function ProjectCard({
  project,
  index,
  className = "",
}: ProjectCardProps) {
  const primaryMetric = project.metrics[0];
  const secondaryMetric = project.metrics[1];
  const codeLabel =
    typeof index === "number"
      ? `DEPLOY / 0${index + 1}`
      : project.id.replace("project-", "DEPLOY / ");

  return (
    <article
      className={`group relative flex flex-col justify-between bg-paper border border-charcoal/15 rounded-[2px] overflow-hidden hover:border-charcoal/40 hover:shadow-sm transition-all duration-300 ${className}`}
    >
      {/* Architectural Specification Header */}
      <div className="bg-charcoal text-paper p-6 sm:p-7 space-y-5 border-b border-charcoal/15">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-orange bg-orange/15 px-2.5 py-1 rounded-[2px] border border-orange/30">
            {project.categoryLabel}
          </span>
          <span className="font-mono text-[11px] tracking-widest text-silver/60 uppercase">
            {codeLabel}
          </span>
        </div>

        {primaryMetric && (
          <div className="pt-2">
            <span className="block font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-paper">
              {primaryMetric.value}
            </span>
            <span className="text-xs text-silver/80 mt-1 block">
              {primaryMetric.label}
            </span>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-charcoal/65">
            <span className="w-1.5 h-1.5 rounded-full bg-orange flex-shrink-0" />
            <span>{project.location}</span>
          </div>

          <h3 className="font-heading text-xl font-bold tracking-tight text-charcoal group-hover:text-orange transition-colors">
            <TransitionLink href={`/projects/${project.slug}`} className="focus:outline-none">
              <span className="absolute inset-0" aria-hidden="true" />
              {project.title}
            </TransitionLink>
          </h3>

          <p className="text-sm text-charcoal/75 line-clamp-3 leading-relaxed">
            {project.brief.overview}
          </p>

          {/* Deliverables Spec Tags */}
          {project.deliverables && project.deliverables.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {project.deliverables.slice(0, 4).map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-mono text-charcoal/75 bg-stone/60 border border-charcoal/10 px-2 py-0.5 rounded-[2px]"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Strip */}
        <div className="border-t border-charcoal/10 pt-4 flex items-center justify-between gap-4">
          <span className="text-xs font-mono text-charcoal/60 truncate">
            {secondaryMetric ? `${secondaryMetric.value} • ${project.clientType}` : project.clientType}
          </span>
          <span className="text-xs font-heading font-semibold uppercase tracking-wider text-charcoal group-hover:text-orange flex items-center gap-1 transition-colors flex-shrink-0">
            Case Study →
          </span>
        </div>
      </div>
    </article>
  );
}
