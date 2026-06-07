import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/content";
import { BLUR_DATA_URL, IMAGES } from "@/lib/images";

/** Home hero — high-impact tagline, dual CTAs, and a professional image. */
export function Hero() {
  return (
    <section className="bg-brand-gradient text-white">
      <div className="container grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-gold-300">
            Staffing &amp; Recruiting, done right
          </span>
          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {SITE.tagline}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-green-100">
            {SITE.subTagline}. We apply Fortune 500 hiring standards to find
            people who aren&apos;t just able to do the job — they&apos;re right
            for it.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link href="/employers">
                <Building2 /> I&apos;m Hiring
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-white text-navy-900 hover:bg-slate-100"
            >
              <Link href="/job-seekers">
                <UserRound /> I&apos;m Job Seeking
              </Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-green-200">
            Free 30-minute consultations.{" "}
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-medium text-white underline-offset-4 hover:underline"
            >
              Get started <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </p>
        </div>

        <div className="relative animate-fade-up">
          <div className="absolute -inset-3 rounded-3xl bg-gold-400/15 blur-2xl" aria-hidden />
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <Image
              src={IMAGES.heroMeeting}
              alt="Two professionals reviewing candidate materials together at a desk"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
