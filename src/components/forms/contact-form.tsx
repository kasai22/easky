"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  budgetOptions,
  contactMethodOptions,
  enquirySchema,
  serviceOptions,
  sourceOptions,
  timelineOptions,
  type Enquiry,
  type EnquiryInput,
} from "@/lib/validations";

type ServerState = { kind: "idle" } | { kind: "error"; message: string } | { kind: "rate-limited"; message: string };

const fieldOrder: Array<keyof EnquiryInput> = ["fullName", "email", "company", "phone", "website", "service", "budget", "timeline", "description", "contactMethod", "source", "consent"];

const fieldLabels: Partial<Record<keyof EnquiryInput, string>> = {
  fullName: "Full name",
  email: "Work email",
  phone: "Phone number",
  website: "Website",
  service: "Required service",
  description: "Project description",
  consent: "Privacy consent",
};

export function ContactForm() {
  const router = useRouter();
  const [server, setServer] = useState<ServerState>({ kind: "idle" });
  const [navigating, setNavigating] = useState(false);
  const [summary, setSummary] = useState<Array<{ name: keyof EnquiryInput; message: string }>>([]);
  const started = useRef(false);
  const submitting = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    setFocus,
    control,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      website: "",
      budget: "",
      timeline: "",
      description: "",
      contactMethod: "email",
      source: "",
      consent: false,
      companyWebsite: "",
    },
  });

  // Preselect the service when arriving from a service page (?service=web-design).
  useEffect(() => {
    setValue("startedAt", Date.now());
    const param = new URLSearchParams(window.location.search).get("service");
    if (param && serviceOptions.some((o) => o.value === param)) {
      setValue("service", param as Enquiry["service"]);
    }
  }, [setValue]);

  const descriptionLength = useWatch({ control, name: "description" })?.length ?? 0;

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("contact_form_start", { service_context: new URLSearchParams(window.location.search).get("service") ?? "none" });
  };

  const onInvalid = (formErrors: FieldErrors<EnquiryInput>) => {
    const list = fieldOrder
      .filter((name) => formErrors[name]?.message)
      .map((name) => ({ name, message: String(formErrors[name]?.message) }));
    setSummary(list);
    list.forEach((e) => track("contact_form_error", { field_name: e.name, error_type: "validation" }));
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const onSubmit = async (data: Enquiry) => {
    if (submitting.current) return;
    submitting.current = true;
    setSummary([]);
    setServer({ kind: "idle" });
    track("contact_form_submit", { service_type: data.service, timeline_bucket: data.timeline || "none" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await response.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string>; message?: string };

      if (response.ok && body.ok) {
        track("contact_form_success", { service_type: data.service });
        setNavigating(true);
        router.push("/thank-you");
        return; // keep the button disabled while navigating
      }

      if (response.status === 400 && body.errors) {
        const entries = Object.entries(body.errors) as Array<[keyof EnquiryInput, string]>;
        entries.forEach(([name, message]) => setError(name, { type: "server", message }));
        setSummary(entries.map(([name, message]) => ({ name, message })));
        entries.forEach(([name]) => track("contact_form_error", { field_name: name, error_type: "server_validation" }));
        requestAnimationFrame(() => summaryRef.current?.focus());
      } else if (response.status === 429) {
        setServer({ kind: "rate-limited", message: body.message ?? "Too many enquiries were sent from this connection. Please wait a few minutes and try again." });
        track("contact_form_error", { error_type: "rate_limited" });
      } else {
        setServer({ kind: "error", message: body.message ?? "Your enquiry could not be sent right now. Nothing has been lost — please try again in a moment." });
        track("contact_form_error", { error_type: `server_${response.status}` });
      }
    } catch {
      setServer({ kind: "error", message: "We couldn't reach the server. Please check your connection and try again." });
      track("contact_form_error", { error_type: "network" });
    }
    submitting.current = false;
  };

  const busy = isSubmitting || navigating;

  return (
    <form onSubmit={(event) => handleSubmit(onSubmit, onInvalid)(event)} onFocus={onStart} noValidate aria-describedby="form-intro" className="relative">
      <p id="form-intro" className="mb-8 text-sm text-muted">
        Fields marked <span aria-hidden="true" className="text-accent">*</span>
        <span className="sr-only">with an asterisk</span> are required. Everything else is optional.
      </p>

      {summary.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-8 rounded-xl border border-danger/30 bg-danger/5 p-5 text-sm">
          <p className="flex items-center gap-2 font-semibold text-danger">
            <AlertCircle aria-hidden="true" className="size-4" />
            Please check {summary.length === 1 ? "one field" : `${summary.length} fields`} before sending
          </p>
          <ul className="mt-3 space-y-1.5">
            {summary.map((e) => (
              <li key={e.name}>
                <button type="button" onClick={() => setFocus(e.name)} className="text-left text-ink underline underline-offset-2 hover:text-danger">
                  {fieldLabels[e.name] ?? e.name}: {e.message}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <fieldset disabled={busy} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <legend className="sr-only">Your details</legend>
        <Field id="fullName" label="Full name" required error={errors.fullName?.message}>
          <input {...register("fullName")} id="fullName" autoComplete="name" className={inputClass(errors.fullName)} {...a11y("fullName", errors.fullName?.message)} />
        </Field>
        <Field id="email" label="Work email" required error={errors.email?.message}>
          <input {...register("email")} id="email" type="email" inputMode="email" autoComplete="email" className={inputClass(errors.email)} {...a11y("email", errors.email?.message)} />
        </Field>
        <Field id="company" label="Business / company name" hint="Leave blank if you're an individual founder." error={errors.company?.message}>
          <input {...register("company")} id="company" autoComplete="organization" className={inputClass(errors.company)} {...a11y("company", errors.company?.message, true)} />
        </Field>
        <Field id="phone" label="Phone number" hint="Optional. Include the country code if outside India." error={errors.phone?.message}>
          <input {...register("phone")} id="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass(errors.phone)} {...a11y("phone", errors.phone?.message, true)} />
        </Field>
        <Field id="website" label="Current website" hint="Optional — leave blank for a new business." error={errors.website?.message} className="sm:col-span-2">
          <input {...register("website")} id="website" type="text" inputMode="url" autoComplete="url" placeholder="example.com" className={inputClass(errors.website)} {...a11y("website", errors.website?.message, true)} />
        </Field>

        <Field id="service" label="Required service" required error={errors.service?.message}>
          <select {...register("service")} id="service" defaultValue="" className={inputClass(errors.service, true)} {...a11y("service", errors.service?.message)}>
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Project budget" hint="Optional — helps us suggest the right scope." error={errors.budget?.message}>
          <select {...register("budget")} id="budget" className={inputClass(errors.budget, true)} {...a11y("budget", undefined, true)}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="timeline" label="Expected timeline" error={errors.timeline?.message}>
          <select {...register("timeline")} id="timeline" className={inputClass(errors.timeline, true)}>
            <option value="">Not decided</option>
            {timelineOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="contactMethod" label="Preferred contact method" error={errors.contactMethod?.message}>
          <select {...register("contactMethod")} id="contactMethod" className={inputClass(errors.contactMethod, true)}>
            {contactMethodOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="description"
          label="What do you want the website to achieve?"
          required
          hint="Your business, who the site is for, what visitors should do, and anything you already have."
          error={errors.description?.message}
          className="sm:col-span-2"
          meta={<span className={cn("font-mono text-xs", descriptionLength > 4000 ? "text-danger" : "text-muted")}>{descriptionLength} / 4000</span>}
        >
          <textarea {...register("description")} id="description" rows={6} className={cn(inputClass(errors.description), "h-auto min-h-40 resize-y py-3")} {...a11y("description", errors.description?.message, true)} />
        </Field>

        <Field id="source" label="How did you hear about us?" error={errors.source?.message}>
          <select {...register("source")} id="source" className={inputClass(errors.source, true)}>
            <option value="">Select (optional)</option>
            {sourceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>

        {/* Honeypot: hidden from people and assistive tech. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="companyWebsite">Leave this field empty</label>
          <input {...register("companyWebsite")} id="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              {...register("consent")}
              id="consent"
              type="checkbox"
              className="mt-1 size-5 shrink-0 cursor-pointer rounded border-line-strong accent-accent"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <label htmlFor="consent" className="cursor-pointer text-[0.95rem] leading-relaxed text-ink-soft">
              I agree that {siteConfig.name} may use these details to respond to my enquiry, as described in the{" "}
              <a href="/privacy" target="_blank" rel="noopener" className="font-medium text-accent underline underline-offset-2">
                privacy policy
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              . <span aria-hidden="true" className="text-accent">*</span>
            </label>
          </div>
          {errors.consent?.message && (
            <p id="consent-error" className="mt-2 flex items-center gap-1.5 text-sm text-danger">
              <AlertCircle aria-hidden="true" className="size-4" />
              {errors.consent.message}
            </p>
          )}
        </div>
      </fieldset>

      {server.kind !== "idle" && (
        <div role="alert" className="mt-8 rounded-xl border border-danger/30 bg-danger/5 p-5 text-sm">
          <p className="flex items-start gap-2 font-medium text-danger">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {server.message}
          </p>
          {siteConfig.email && (
            <p className="mt-2 pl-6 text-ink-soft">
              You can also email us directly at{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-medium text-accent underline underline-offset-2">
                {siteConfig.email}
              </a>
              .
            </p>
          )}
        </div>
      )}

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={busy}
          aria-disabled={busy}
          className="group/btn inline-flex h-13 items-center justify-center gap-2 rounded-full bg-accent px-8 font-medium text-white shadow-[0_8px_24px_-12px_rgb(21_94_239/0.7)] transition-colors hover:bg-accent-deep disabled:cursor-progress disabled:opacity-80"
        >
          {busy ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Sending enquiry…
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/btn:translate-x-1" />
            </>
          )}
        </button>
        <p className="text-sm text-muted" aria-live="polite">
          {busy ? "Submitting — please don't close this page." : "We reply personally to every genuine enquiry."}
        </p>
      </div>
    </form>
  );
}

function inputClass(error: unknown, select = false) {
  return cn(
    "peer h-12 w-full rounded-lg border bg-white px-4 text-[0.98rem] text-ink transition-[border-color,box-shadow] duration-200 outline-none placeholder:text-muted/60",
    "focus:border-accent focus:shadow-[0_0_0_4px_rgb(21_94_239/0.14)] focus-visible:outline-none disabled:bg-canvas",
    error ? "border-danger/60 focus:border-danger focus:shadow-[0_0_0_4px_rgb(196_50_10/0.12)]" : "border-line-strong hover:border-ink/30",
    select && "cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23667085%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10",
  );
}

function a11y(id: string, error?: string, hasHint = false) {
  const describedBy = [hasHint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ");
  return {
    "aria-invalid": error ? (true as const) : undefined,
    "aria-describedby": describedBy || undefined,
  };
}

function Field({
  id,
  label,
  required = false,
  hint,
  error,
  className,
  meta,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[0.92rem] font-medium text-ink">
          {label}
          {required && (
            <>
              <span aria-hidden="true" className="ml-0.5 text-accent">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </>
          )}
        </label>
        {meta}
      </div>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.82rem] text-muted">
          {hint}
        </p>
      )}
      {hint && error && (
        <p id={`${id}-hint`} className="sr-only">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-danger">
          <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
