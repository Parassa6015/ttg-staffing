import Link from "next/link";
import { ArrowRight, Building2, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Reusable dual call-to-action band targeting Employers and Job Seekers. */
export function DualCta() {
  return (
    <section className="section">
      <div className="container">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Building2 className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-semibold tracking-tight">
              For Employers
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
              Reduce turnover and boost morale with talent that&apos;s vetted
              for skills, qualifications, and culture — typically placed within
              4 to 6 weeks.
            </p>
            <Button asChild variant="accent" className="mt-6 self-start">
              <Link href="/employers">
                Request Talent <ArrowRight />
              </Link>
            </Button>
          </div>

          <div className="flex flex-col rounded-2xl bg-brand-gradient p-8 text-white shadow-sm sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold-300">
              <UserRound className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-semibold tracking-tight">
              For Job Seekers
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-green-100">
              Stand out with a tailored resume, interview coaching, and LinkedIn
              optimization. Your free 30-minute consultation is the first swing.
            </p>
            <Button
              asChild
              className="mt-6 self-start bg-white text-navy-900 hover:bg-slate-100"
            >
              <Link href="/job-seekers">
                Explore Services <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
