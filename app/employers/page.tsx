import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { RequestTalentForm } from "@/components/forms/request-talent-form";
import {
  EMPLOYER_INTRO,
  EMPLOYER_SERVICES,
  PLACEMENT_LIFECYCLE,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "For Employers",
  description: EMPLOYER_INTRO,
};

const VETTING_POINTS = [
  "Skills, qualifications, and work-culture alignment",
  "Data-driven market research and screening",
  "Quality guarantee that reduces turnover",
] as const;

export default function EmployersPage() {
  return (
    <>
      <PageHero
        eyebrow="Employer Services"
        title="Tailored, comprehensive workforce solutions"
        description={EMPLOYER_INTRO}
      />

      {/* Services */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What we offer"
            title="A diverse range of staffing services"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {EMPLOYER_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.id} className="flex flex-col">
                  <CardContent className="flex flex-1 flex-col p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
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

      {/* Vetting + placement lifecycle */}
      <section className="section bg-secondary/40">
        <div className="container grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our Vetting Process"
              title="Every placement, meticulously vetted"
              description="We don't just find candidates who can do the job — we find the ones who are right for it."
            />
            <ul className="mt-8 space-y-4">
              {VETTING_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading
              eyebrow="The 4–6 Week Lifecycle"
              title="From request to right-fit placement"
            />
            <ol className="mt-8 space-y-6">
              {PLACEMENT_LIFECYCLE.map((stage) => (
                <li key={stage.id} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-lg font-semibold text-primary-foreground">
                    {stage.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold tracking-tight">
                      {stage.title}
                    </h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">
                      {stage.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Request Talent form */}
      <section className="section">
        <div className="container max-w-3xl">
          <SectionHeading
            eyebrow="Request Talent"
            title="Tell us who you're looking for"
            description="Share your needs and a TTG recruiter will reach out within one business day."
            align="center"
          />
          <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <RequestTalentForm />
          </div>
        </div>
      </section>
    </>
  );
}
