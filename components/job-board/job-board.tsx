"use client";

import * as React from "react";
import { Briefcase, Clock, MapPin, Search, Wifi } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { JOB_POSTINGS } from "@/lib/data/jobs";
import type { JobCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

const CATEGORIES: readonly (JobCategory | "All")[] = [
  "All",
  "Marketing",
  "Sales",
  "Administrative",
  "Finance",
  "Industrial",
  "Retail",
  "Energy",
];

/**
 * Client-side filterable job board. Filtering is derived from local state with
 * `useMemo`; the dataset is static mock data (see lib/data/jobs).
 */
export function JobBoard() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<(typeof CATEGORIES)[number]>("All");

  const jobs = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOB_POSTINGS.filter((job) => {
      const matchesCategory = category === "All" || job.category === category;
      const matchesQuery =
        q === "" ||
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, location, or skill…"
            className="pl-9"
            aria-label="Search jobs"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                category === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-navy-300 hover:text-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        Showing <span className="font-semibold text-foreground">{jobs.length}</span>{" "}
        {jobs.length === 1 ? "position" : "positions"}
      </p>

      {/* Listings */}
      <ul className="mt-4 space-y-4">
        {jobs.map((job) => (
          <li
            key={job.id}
            className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:border-navy-300 hover:shadow-md sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {job.title}
                  </h3>
                  <Badge variant="accent">{job.category}</Badge>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {job.summary}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-accent" /> {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-accent" /> {job.type}
                  </span>
                  {job.remote && (
                    <span className="inline-flex items-center gap-1.5">
                      <Wifi className="h-4 w-4 text-accent" /> Remote friendly
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-accent" /> {job.postedDaysAgo}d ago
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <Badge key={tag} variant="muted">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
                <span className="font-serif text-lg font-semibold text-gold-700">
                  {job.salaryRange}
                </span>
                <Button asChild variant="outline" size="sm">
                  <a href="/contact">Apply Now</a>
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {jobs.length === 0 && (
        <div className="mt-4 rounded-xl border border-dashed border-border bg-muted/40 p-10 text-center">
          <p className="font-medium text-foreground">No positions match your search.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different keyword or category — or reach out and we&apos;ll
            help you find the right fit.
          </p>
          <Button
            variant="ghost"
            className="mt-4"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
