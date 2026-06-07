import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "TTG Staffing Solutions privacy policies.",
};

const POLICIES = [
  {
    id: "employer",
    title: "Employer Privacy Policy",
    blurb:
      "How we collect, use, and protect information shared by our employer clients.",
  },
  {
    id: "candidate",
    title: "Candidate Privacy Policy",
    blurb:
      "How we handle the personal information of job seekers and candidates.",
  },
  {
    id: "data-security",
    title: "Data & Security Privacy Policy",
    blurb:
      "Our data-handling, retention, and security practices across the platform.",
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policies"
        description="Please refer to the following links to our various privacy policies."
      />
      <section className="section">
        <div className="container max-w-3xl">
          <div className="grid gap-5">
            {POLICIES.map((policy) => (
              <Card key={policy.id} className="transition-colors hover:border-navy-300">
                <CardContent className="flex items-start gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-serif text-lg font-semibold tracking-tight">
                      {policy.title}
                    </h2>
                    <p className="mt-1 text-muted-foreground">{policy.blurb}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Questions about how we handle your data?{" "}
            <Link
              href="/contact"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Contact our team
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
