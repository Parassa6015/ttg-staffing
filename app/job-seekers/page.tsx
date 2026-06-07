import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { CandidateForm } from "@/components/forms/candidate-form";
import { JobBoard } from "@/components/job-board/job-board";
import { CANDIDATE_INTRO, CANDIDATE_SERVICES } from "@/lib/content";

export const metadata: Metadata = {
  title: "For Job Seekers",
  description: CANDIDATE_INTRO,
};

export default function JobSeekersPage() {
  return (
    <>
      <PageHero
        eyebrow="Candidate Services"
        title="Your caddie in the job search"
        description={CANDIDATE_INTRO}
      />

      {/* Services */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="How we help"
            title="Services built to make you stand out"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {CANDIDATE_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.id} className="flex flex-col">
                  <CardContent className="flex flex-1 flex-col p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/12 text-accent">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-serif text-xl font-semibold tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Job board */}
      <section className="section bg-secondary/40">
        <div className="container">
          <SectionHeading
            eyebrow="Open Positions"
            title="Explore current opportunities"
            description="A sample of the roles we place. Filter by category or search to find your fit."
          />
          <div className="mt-10">
            <JobBoard />
          </div>
        </div>
      </section>

      {/* Multi-step consultation module */}
      <section className="section">
        <div className="container max-w-3xl">
          <SectionHeading
            eyebrow="Get Started"
            title="Submit your resume or schedule a consultation"
            description="It only takes a minute — and your first 30-minute consultation is free of charge."
            align="center"
          />
          <div className="mt-10">
            <CandidateForm />
          </div>
        </div>
      </section>
    </>
  );
}
