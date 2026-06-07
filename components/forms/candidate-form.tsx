"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  PartyPopper,
  Send,
} from "lucide-react";
import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMultiStep } from "@/lib/hooks/use-multi-step";
import { candidateSchema, type CandidateInput } from "@/lib/validation/schemas";
import { postJson } from "@/lib/api/client";
import { cn } from "@/lib/utils";

const CANDIDATE_SERVICE_VALUES = [
  "Resume Writing",
  "Career Coaching",
  "LinkedIn / Job Board Navigation",
] as const;

type ServiceValue = (typeof CANDIDATE_SERVICE_VALUES)[number];

const STEPS = [
  { title: "About You", fields: ["fullName", "email", "phone"] },
  { title: "Your Goals", fields: ["targetRole", "services"] },
  { title: "Schedule", fields: ["consultationDate", "resumeLink", "notes"] },
] as const;

/**
 * Multi-step "Submit Resume / Schedule Consultation" module.
 * Per-step validation uses react-hook-form's `trigger`; step state is owned by
 * the `useMultiStep` hook. Submits to /api/job-seekers.
 */
export function CandidateForm() {
  const { step, isFirst, isLast, next, back, reset: resetStep } =
    useMultiStep(STEPS.length);
  const [done, setDone] = React.useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CandidateInput>({
    resolver: zodResolver(candidateSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      targetRole: "",
      services: [],
      consultationDate: "",
      resumeLink: "",
      notes: "",
    },
  });

  const services = watch("services");
  const today = new Date().toISOString().split("T")[0];

  function toggleService(value: ServiceValue) {
    const set = new Set(services);
    if (set.has(value)) set.delete(value);
    else set.add(value);
    setValue("services", Array.from(set) as CandidateInput["services"], {
      shouldValidate: true,
    });
  }

  async function handleNext() {
    const current = STEPS[step];
    if (!current) return;
    const valid = await trigger(
      current.fields as unknown as (keyof CandidateInput)[],
    );
    if (valid) next();
  }

  async function onSubmit(values: CandidateInput) {
    const result = await postJson("/api/job-seekers", values);
    if (result.ok) {
      toast.success("Consultation requested", { description: result.message });
      setDone(true);
    } else {
      toast.error("We couldn't submit your request", {
        description: result.message,
      });
    }
  }

  function startOver() {
    reset();
    resetStep();
    setDone(false);
  }

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <PartyPopper className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-serif text-2xl font-semibold">
          You&apos;re all set!
        </h3>
        <p className="mt-2 max-w-md text-muted-foreground">
          Your consultation request is in. Remember — 30-minute consultations
          are free of charge. We&apos;ll reach out to confirm your time shortly.
        </p>
        <Button onClick={startOver} variant="outline" className="mt-6">
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
      {/* Stepper */}
      <ol className="mb-8 flex items-center" aria-label="Progress">
        {STEPS.map((s, i) => {
          const state =
            i < step ? "complete" : i === step ? "current" : "upcoming";
          return (
            <li
              key={s.title}
              className={cn("flex items-center", i < STEPS.length - 1 && "flex-1")}
            >
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                    state === "complete" && "bg-accent text-accent-foreground",
                    state === "current" && "bg-primary text-primary-foreground",
                    state === "upcoming" && "bg-muted text-muted-foreground",
                  )}
                  aria-current={state === "current" ? "step" : undefined}
                >
                  {state === "complete" ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "hidden text-sm font-medium sm:block",
                    state === "upcoming"
                      ? "text-muted-foreground"
                      : "text-foreground",
                  )}
                >
                  {s.title}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span
                  className={cn(
                    "mx-3 h-px flex-1",
                    i < step ? "bg-accent" : "bg-border",
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Step 1 */}
        {step === 0 && (
          <div className="space-y-5 animate-fade-up">
            <Field id="fullName" label="Full name" required error={errors.fullName?.message}>
              <Input id="fullName" autoComplete="name" aria-invalid={!!errors.fullName} {...register("fullName")} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="email" label="Email" required error={errors.email?.message}>
                <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
              </Field>
              <Field id="phone" label="Phone" error={errors.phone?.message} hint="Optional">
                <Input id="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
              </Field>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-up">
            <Field id="targetRole" label="Target role / career" required error={errors.targetRole?.message}>
              <Input
                id="targetRole"
                placeholder="e.g., Digital Marketing Manager"
                aria-invalid={!!errors.targetRole}
                {...register("targetRole")}
              />
            </Field>
            <fieldset>
              <legend className="text-sm font-medium text-foreground">
                Which services are you interested in?
                <span className="ml-0.5 text-destructive" aria-hidden>*</span>
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {CANDIDATE_SERVICE_VALUES.map((value) => {
                  const active = services.includes(value);
                  return (
                    <button
                      type="button"
                      key={value}
                      onClick={() => toggleService(value)}
                      aria-pressed={active}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-lg border p-4 text-left text-sm font-medium transition-colors",
                        active
                          ? "border-accent bg-accent/10 text-foreground"
                          : "border-border hover:border-navy-300 hover:bg-muted",
                      )}
                    >
                      {value}
                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                          active
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-input",
                        )}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.services?.message && (
                <p role="alert" className="mt-2 text-xs font-medium text-destructive">
                  {errors.services.message}
                </p>
              )}
            </fieldset>
          </div>
        )}

        {/* Step 3 */}
        {step === 2 && (
          <div className="space-y-5 animate-fade-up">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="consultationDate" label="Preferred consultation date" required error={errors.consultationDate?.message}>
                <Input
                  id="consultationDate"
                  type="date"
                  min={today}
                  aria-invalid={!!errors.consultationDate}
                  {...register("consultationDate")}
                />
              </Field>
              <Field id="resumeLink" label="Resume link" error={errors.resumeLink?.message} hint="Optional — paste a Drive/Dropbox URL">
                <Input
                  id="resumeLink"
                  type="url"
                  placeholder="https://…"
                  aria-invalid={!!errors.resumeLink}
                  {...register("resumeLink")}
                />
              </Field>
            </div>
            <Field id="notes" label="Anything else we should know?" error={errors.notes?.message} hint="Optional">
              <Textarea id="notes" rows={4} aria-invalid={!!errors.notes} {...register("notes")} />
            </Field>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={back}
            disabled={isFirst || isSubmitting}
            className={cn(isFirst && "invisible")}
          >
            <ArrowLeft /> Back
          </Button>

          {isLast ? (
            <Button type="submit" variant="accent" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" /> Submitting…
                </>
              ) : (
                <>
                  <Send /> Submit Request
                </>
              )}
            </Button>
          ) : (
            <Button type="button" variant="accent" onClick={handleNext}>
              Continue <ArrowRight />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
