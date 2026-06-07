import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { HOW_WE_WORK, PILLARS } from "@/lib/content";

/** Home — "How We Work": simplified-process narrative + three value pillars. */
export function HowWeWork() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow={HOW_WE_WORK.subheading}
          title={HOW_WE_WORK.heading}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <p className="text-lg leading-relaxed text-muted-foreground">
            {HOW_WE_WORK.employersCopy}
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {HOW_WE_WORK.jobSeekersCopy}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={pillar.id}
                className="group transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <CardContent className="p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
