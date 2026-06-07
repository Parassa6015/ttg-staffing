import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ABOUT, CORE_VALUES, INDUSTRIES } from "@/lib/content";
import { BLUR_DATA_URL, IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT.mission,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About TTG"
        title="Like a good caddie — with you every step of the way"
        description={ABOUT.mission}
      />

      {/* Mission + narrative */}
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>{ABOUT.employersCopy}</p>
            <p>{ABOUT.jobSeekersCopy}</p>
            <p className="font-serif text-xl font-medium italic text-foreground">
              {ABOUT.caddieCopy}
            </p>
            <Button asChild variant="accent">
              <Link href="/contact">
                Start a conversation <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-lg">
              <Image
                src={IMAGES.aboutGolf}
                alt="A golfer and caddie walking a fairway together"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core values / philosophy */}
      <section className="section bg-secondary/40">
        <div className="container">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Recruitment standards built for results"
            description="We bring the rigor of Fortune 500 hiring to every business we serve."
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {CORE_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.id}>
                  <CardContent className="flex gap-5 p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold tracking-tight">
                        {value.title}
                      </h3>
                      <p className="mt-2 leading-relaxed text-muted-foreground">
                        {value.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry expertise grid */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Industry Expertise"
            title="Verticals we know inside and out"
            description="Years of staffing and recruiting experience across the industries that move your business."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <Card
                  key={industry.id}
                  className="group transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/12 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-serif text-lg font-semibold tracking-tight">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {industry.blurb}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
