import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "TTG Staffing Solutions is committed to ensuring accessibility for all people with disabilities.",
};

const SECTIONS = [
  {
    id: "commitment",
    heading: "Web Accessibility Commitment",
    body: "We strive to make our website accessible to individuals with disabilities. We understand the importance of providing equal access to information and are dedicated to meeting accessibility guidelines.",
  },
  {
    id: "approach",
    heading: "Our Approach to Accessibility",
    body: "Our approach to web accessibility involves implementing WCAG 2.1 guidelines to ensure a seamless browsing experience for users with disabilities. We aim to provide an inclusive online environment that caters to diverse needs.",
  },
  {
    id: "compliance",
    heading: "Accessibility Standards Compliance",
    body: "Our website has been designed to conform with the standards outlined in WCAG 2.1 at level AA. We have integrated various accessibility features, including screen reader compatibility, keyboard navigation, and alternative text for images. We have optimized the site's color combinations, minimized motion, and ensured the accessibility of multimedia content.",
  },
  {
    id: "physical",
    heading: "Commitment to Physical Accessibility",
    body: "TTG Staffing Solutions is committed to ensuring physical accessibility in our offices and branches. We have implemented a range of accessibility arrangements to accommodate individuals with disabilities, including designated parking, wheelchair access, and accessibility accessories.",
  },
] as const;

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Accessibility"
        title="Web Accessibility Commitment"
        description={`At ${SITE.name}, we are committed to ensuring accessibility for all people with disabilities. We are continually improving the user experience for everyone and applying relevant accessibility standards.`}
      />
      <section className="section">
        <div className="container max-w-3xl space-y-12">
          {SECTIONS.map((section) => (
            <article key={section.id}>
              <h2 className="font-serif text-2xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </article>
          ))}

          <article>
            <h2 className="font-serif text-2xl font-semibold tracking-tight">
              Contact Us for Accessibility Support
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              If you encounter any accessibility barriers while using our website
              or require further assistance, please reach out to our accessibility
              coordinator. We value your feedback and are dedicated to resolving
              any accessibility issues in a timely manner.
            </p>
            <p className="mt-4">
              <a
                href={`mailto:${SITE.email}`}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {SITE.email}
              </a>{" "}
              ·{" "}
              <Link
                href="/contact"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Contact form
              </Link>
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
