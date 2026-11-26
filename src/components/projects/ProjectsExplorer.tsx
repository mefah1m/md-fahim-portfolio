"use client";

import { useEffect, useRef, useState } from "react";

import type { Project, ProjectType } from "@/types/projects";

import { ProjectGrid } from "./ProjectGrid";

type FilterType = "all" | ProjectType;

export interface ProjectsExplorerProps {
  readonly projects: readonly Project[];
  readonly initialType: FilterType;
  readonly initialTag: string;
  readonly tags: readonly string[];
}

const TYPE_OPTIONS: readonly { value: FilterType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "personal", label: "Personal" },
  { value: "university", label: "University" },
  { value: "client", label: "Client" },
];

export function ProjectsExplorer({
  projects,
  initialType,
  initialTag,
  tags,
}: ProjectsExplorerProps): React.ReactElement {
  const [type, setType] = useState<FilterType>(initialType);
  const [tag, setTag] = useState(initialTag);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const filterButtonRef = useRef<HTMLButtonElement>(null);

  const filteredProjects = projects.filter(
    (project) =>
      (type === "all" || project.type === type) &&
      (tag === "all" || project.techTags.includes(tag)),
  );
  const activeFilterCount = Number(type !== "all") + Number(tag !== "all");
  const updateFilters = (nextType: FilterType, nextTag: string): void => {
    setType(nextType);
    setTag(nextTag);
    const params = new URLSearchParams();
    if (nextType !== "all") params.set("type", nextType);
    if (nextTag !== "all") params.set("tag", nextTag.toLowerCase().replaceAll(" ", "-"));
    window.history.pushState(null, "", params.size ? `/projects?${params}` : "/projects");
  };
  const clearFilters = (): void => updateFilters("all", "all");

  useEffect(() => {
    if (!isPanelOpen) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsPanelOpen(false);
        filterButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isPanelOpen]);

  return (
    <>
      <section id="filters" aria-labelledby="filters-title" className="border-y border-border bg-surface py-6">
        <h2 id="filters-title" className="sr-only">Filters</h2>
        <button
          ref={filterButtonRef}
          type="button"
          className="inline-flex min-h-11 items-center rounded-md border border-border-control px-4 font-mono text-label text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
          aria-expanded={isPanelOpen}
          aria-controls="project-filter-groups"
          onClick={() => setIsPanelOpen(true)}
        >
          Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
        </button>
        <div
          id="project-filter-groups"
          className={`${isPanelOpen ? "block" : "hidden"} mt-4 space-y-5 lg:mt-0 lg:block`}
        >
          <FilterGroup
            label="Type"
            options={TYPE_OPTIONS}
            value={type}
            onChange={(value) => updateFilters(value as FilterType, tag)}
          />
          <FilterGroup
            label="Technology"
            options={[
              { value: "all", label: "All" },
              ...tags.map((value) => ({ value, label: value })),
            ]}
            value={tag}
            onChange={(value) => updateFilters(type, value)}
          />
          <div className="flex items-center gap-3 lg:hidden">
            <button type="button" className="min-h-11 rounded-md border border-border-control px-4 font-mono text-label text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" onClick={() => { setIsPanelOpen(false); filterButtonRef.current?.focus(); }}>
              Done
            </button>
          </div>
        </div>
      </section>
      <section id="results" aria-labelledby="results-title" className="py-12 sm:py-16 lg:py-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="results-title" className="font-mono text-lg font-semibold text-text" aria-live="polite">
            Showing {filteredProjects.length} of {projects.length} projects
          </h2>
          {activeFilterCount > 0 && (
            <button type="button" className="min-h-11 rounded-md font-mono text-label text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
        {filteredProjects.length > 0 ? (
          <ProjectGrid projects={filteredProjects} />
        ) : (
          <EmptyState hasActiveFilters={activeFilterCount > 0} onClear={clearFilters} />
        )}
      </section>
    </>
  );
}

interface FilterGroupProps {
  readonly label: string;
  readonly options: readonly { value: string; label: string }[];
  readonly value: string;
  readonly onChange: (value: string) => void;
}

function FilterGroup({ label, options, value, onChange }: FilterGroupProps): React.ReactElement {
  return (
    <fieldset>
      <legend className="mb-2 font-mono text-label text-text">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button key={option.value} type="button" aria-pressed={value === option.value} className="min-h-11 rounded-md border border-border-control px-3 font-mono text-label text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-pressed:border-accent aria-pressed:bg-surface-2 aria-pressed:text-accent" onClick={() => onChange(option.value)}>
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function EmptyState({
  hasActiveFilters,
  onClear,
}: {
  readonly hasActiveFilters: boolean;
  readonly onClear: () => void;
}): React.ReactElement {
  return (
    <div role="status" className="rounded-lg border border-border bg-surface p-6 text-center">
      <p className="font-mono text-text">
        {hasActiveFilters ? "No projects match. Try clearing a filter." : "No projects yet."}
      </p>
      <p className="mt-2 font-mono text-small text-text-muted">
        {hasActiveFilters
          ? "grep: no matches found"
          : "New work will appear here as it is built."}
      </p>
      {hasActiveFilters && (
        <button type="button" className="mt-4 min-h-11 rounded-md border border-border-control px-4 font-mono text-label text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  );
}
