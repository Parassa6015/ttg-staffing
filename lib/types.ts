import type { LucideIcon } from "lucide-react";

/** A single value-pillar shown in the "How We Work" grid. */
export interface Pillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

/** A frequently-asked question / answer pair. */
export interface Faq {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

/** An industry vertical TTG serves. */
export interface Industry {
  readonly id: string;
  readonly name: string;
  readonly blurb: string;
  readonly icon: LucideIcon;
}

/** A service offering (employer or candidate facing). */
export interface Service {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

/** A core company value. */
export interface CoreValue {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

/** A mock job-board posting. */
export interface JobPosting {
  readonly id: string;
  readonly title: string;
  readonly category: JobCategory;
  readonly type: EmploymentType;
  readonly location: string;
  readonly remote: boolean;
  readonly salaryRange: string;
  readonly postedDaysAgo: number;
  readonly summary: string;
  readonly tags: readonly string[];
}

export type JobCategory =
  | "Marketing"
  | "Sales"
  | "Administrative"
  | "Finance"
  | "Industrial"
  | "Retail"
  | "Energy";

export type EmploymentType = "Full-time" | "Contract" | "Contract-to-Hire";

/** Result envelope returned by the mock transactional API routes. */
export interface ApiResult<TData = unknown> {
  readonly ok: boolean;
  readonly message: string;
  readonly transactionId?: string;
  readonly data?: TData;
  readonly errors?: Record<string, string>;
}
