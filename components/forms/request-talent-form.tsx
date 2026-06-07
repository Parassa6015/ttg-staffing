"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  requestTalentSchema,
  type RequestTalentInput,
} from "@/lib/validation/schemas";
import { postJson } from "@/lib/api/client";

const INDUSTRIES = [
  "Industrial",
  "Finance",
  "Retail",
  "Oil/Energy",
  "Other",
] as const;

const SERVICE_TYPES = [
  "Direct Placement",
  "Retainer Services",
  "Consultative Partnership",
] as const;

/** Employer "Request Talent" intake form. */
export function RequestTalentForm() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RequestTalentInput>({
    resolver: zodResolver(requestTalentSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      rolesNeeded: "",
    },
  });

  const industry = watch("industry");
  const serviceType = watch("serviceType");

  async function onSubmit(values: RequestTalentInput) {
    const result = await postJson("/api/employers", values);
    if (result.ok) {
      toast.success("Request received", { description: result.message });
      reset();
    } else {
      toast.error("We couldn't submit your request", {
        description: result.message,
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label="Request talent form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="companyName" label="Company name" required error={errors.companyName?.message}>
          <Input id="companyName" autoComplete="organization" aria-invalid={!!errors.companyName} {...register("companyName")} />
        </Field>
        <Field id="contactName" label="Your name" required error={errors.contactName?.message}>
          <Input id="contactName" autoComplete="name" aria-invalid={!!errors.contactName} {...register("contactName")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="email" label="Work email" required error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone?.message} hint="Optional">
          <Input id="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="industry" label="Industry" required error={errors.industry?.message}>
          <Select
            value={industry}
            onValueChange={(v) =>
              setValue("industry", v as RequestTalentInput["industry"], { shouldValidate: true })
            }
          >
            <SelectTrigger id="industry" aria-invalid={!!errors.industry}>
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {INDUSTRIES.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id="serviceType" label="Service type" required error={errors.serviceType?.message}>
          <Select
            value={serviceType}
            onValueChange={(v) =>
              setValue("serviceType", v as RequestTalentInput["serviceType"], { shouldValidate: true })
            }
          >
            <SelectTrigger id="serviceType" aria-invalid={!!errors.serviceType}>
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent>
              {SERVICE_TYPES.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field id="rolesNeeded" label="Roles you need to fill" required error={errors.rolesNeeded?.message}>
        <Textarea
          id="rolesNeeded"
          rows={4}
          placeholder="e.g., 2 Production Supervisors and a Financial Analyst, starting Q3…"
          aria-invalid={!!errors.rolesNeeded}
          {...register("rolesNeeded")}
        />
      </Field>

      <Button type="submit" variant="accent" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" /> Submitting…
          </>
        ) : (
          <>
            <Send /> Request Talent
          </>
        )}
      </Button>
    </form>
  );
}
