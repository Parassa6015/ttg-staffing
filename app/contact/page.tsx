import type { Metadata } from "next";
import { Clock, Mail, MessageSquare } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have a question about our services? Reach out and we'll get back to you as soon as possible.",
};

const TOUCHPOINTS = [
  {
    id: "email",
    icon: Mail,
    label: "Email us",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    id: "consultation",
    icon: Clock,
    label: "Free consultation",
    value: "30 minutes, no charge",
  },
  {
    id: "response",
    icon: MessageSquare,
    label: "Response time",
    value: "Within one business day",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's start a conversation"
        description="If you have a question about our services, please fill out the request form below and we will get back to you as soon as possible!"
      />

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Touchpoints */}
          <aside className="lg:col-span-4">
            <h2 className="font-serif text-2xl font-semibold tracking-tight">
              Office touchpoints
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Prefer to reach out directly? Here&apos;s how to get in touch with
              the TTG team.
            </p>
            <ul className="mt-8 space-y-5">
              {TOUCHPOINTS.map((point) => {
                const Icon = point.icon;
                const content = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {point.label}
                      </p>
                      <p className="font-medium text-foreground">
                        {point.value}
                      </p>
                    </div>
                  </>
                );
                return (
                  <li key={point.id}>
                    {"href" in point && point.href ? (
                      <a
                        href={point.href}
                        className="flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-muted"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-2">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Form */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
