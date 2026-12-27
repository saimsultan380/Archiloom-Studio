"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  enquiryBudgets,
  enquiryDeliverables,
  enquiryProjectTypes,
  enquiryRoles,
  enquiryServices,
  enquiryStages,
  enquiryTimelines,
  serviceQueryMap,
  type EnquiryBudget,
  type EnquiryDeliverable,
  type EnquiryProjectType,
  type EnquiryRole,
  type EnquiryService,
  type EnquiryStage,
  type EnquiryTimeline,
} from "@/data/enquiry";
import { planOptions, type PlanId } from "@/data/packages";
import { studio } from "@/data/site";
import { Button } from "@/components/Button";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

type FormState = {
  service: EnquiryService | "";
  role: EnquiryRole | "";
  company: string;
  projectType: EnquiryProjectType | "";
  location: string;
  area: string;
  stage: EnquiryStage | "";
  deliverables: EnquiryDeliverable[];
  message: string;
  budget: EnquiryBudget | "";
  timeline: EnquiryTimeline | "";
  name: string;
  email: string;
  phone: string;
  plan: string;
};

type FieldName = keyof ContactInput;

const empty: FormState = {
  service: "",
  role: "",
  company: "",
  projectType: "",
  location: "",
  area: "",
  stage: "",
  deliverables: [],
  message: "",
  budget: "",
  timeline: "",
  name: "",
  email: "",
  phone: "",
  plan: "",
};

const fieldClass =
  "w-full rounded-full border border-charcoal/15 bg-white px-4 py-3 text-[15px] text-charcoal outline-none transition-colors duration-300 placeholder:text-n-500 focus:border-charcoal";

const areaClass =
  "w-full min-h-32 resize-y rounded-[12px] border border-charcoal/15 bg-white px-4 py-3 text-[15px] leading-[1.55] text-charcoal outline-none transition-colors duration-300 placeholder:text-n-500 focus:border-charcoal";

function isPlan(value: string | null): value is PlanId {
  return Boolean(value && planOptions.some((option) => option.value === value));
}

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const params = useSearchParams();
  const [form, setForm] = useState<FormState>(empty);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [delivered, setDelivered] = useState(false);
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    const service = params.get("service");
    const plan = params.get("plan");
    const validPlan = isPlan(plan) ? plan : "";
    const isSubscription = validPlan === "basic" || validPlan === "standard" || validPlan === "hourly";
    setForm((current) => ({
      ...current,
      service:
        service && service in serviceQueryMap
          ? serviceQueryMap[service]
          : current.service || (isSubscription ? "outsourcing" : ""),
      plan: validPlan || current.plan,
      budget: current.budget || (isSubscription ? "unsure" : ""),
    }));
  }, [params]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function toggleDeliverable(id: EnquiryDeliverable) {
    setForm((current) => ({
      ...current,
      deliverables: current.deliverables.includes(id)
        ? current.deliverables.filter((item) => item !== id)
        : [...current.deliverables, id],
    }));
    setErrors((current) => ({ ...current, deliverables: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        service: fieldErrors.service?.[0],
        role: fieldErrors.role?.[0],
        projectType: fieldErrors.projectType?.[0],
        location: fieldErrors.location?.[0],
        stage: fieldErrors.stage?.[0],
        deliverables: fieldErrors.deliverables?.[0],
        message: fieldErrors.message?.[0],
        budget: fieldErrors.budget?.[0],
        timeline: fieldErrors.timeline?.[0],
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
      });
      return;
    }

    if (file && file.size > 8 * 1024 * 1024) {
      setFormError("Attachment must be 8 MB or smaller.");
      return;
    }

    setStatus("submitting");
    try {
      const body = new FormData();
      body.set("payload", JSON.stringify(parsed.data));
      if (file) body.set("file", file);
      const response = await fetch("/api/contact", { method: "POST", body });
      const data = (await response.json().catch(() => null)) as { message?: string; delivered?: boolean } | null;
      if (!response.ok) {
        setFormError(data?.message || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setDelivered(Boolean(data?.delivered));
      setStatus("success");
    } catch {
      setFormError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const planLabel = planOptions.find((option) => option.value === form.plan)?.label;

  if (status === "success") {
    const mailBody = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        form.phone ? `Phone: ${form.phone}` : "",
        form.company ? `Company: ${form.company}` : "",
        planLabel ? `Package: ${planLabel}` : "",
        `Service: ${form.service}`,
        `Location: ${form.location}`,
        `Timeline: ${form.timeline}`,
        "",
        form.message,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    const mailtoHref = `mailto:${studio.email}?subject=${encodeURIComponent(
      `New ${planLabel ? `${planLabel} ` : ""}Enquiry — ${form.name}`,
    )}&body=${mailBody}`;

    return (
      <div className="border border-n-300 bg-white p-6" role="status">
        <p className="font-display text-2xl font-semibold tracking-[-0.03em]">Thank you, {form.name}.</p>
        <p className="mt-3 max-w-xl text-[16px] leading-[1.6] text-n-700">
          {delivered
            ? `Your enquiry has been sent to our team at ${studio.email}. We will review your details and reply shortly.`
            : `Your enquiry is ready for our team at ${studio.email}. Click below to send it directly from your email app, or email us anytime for a personalized package.`}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {!delivered ? (
            <Button href={mailtoHref}>Send via Email App</Button>
          ) : null}
          <button
            type="button"
            className="text-link font-display text-sm font-semibold"
            onClick={() => {
              setForm(empty);
              setFile(null);
              setDelivered(false);
              setStatus("idle");
            }}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={`grid gap-6 ${compact ? "" : "mt-6"}`}>
      <div className="rounded-[8px] border border-charcoal/15 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-[11px] font-semibold tracking-[0.14em] text-n-700 uppercase">
            {planLabel ? "Selected Package" : "Engagement & Packages"}
          </p>
          {planLabel ? (
            <span className="rounded-full bg-signal px-3 py-1 font-display text-[11px] font-semibold tracking-[0.08em] text-charcoal uppercase">
              {planLabel}
            </span>
          ) : null}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {planOptions
            .filter((option) => option.value !== "undecided")
            .map((option) => {
              const active = form.plan === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    const isSub = option.value === "basic" || option.value === "standard" || option.value === "hourly";
                    setForm((current) => ({
                      ...current,
                      plan: active ? "" : option.value,
                      service: !active && isSub && !current.service ? "outsourcing" : current.service,
                      budget: !active && isSub && !current.budget ? "unsure" : current.budget,
                    }));
                  }}
                  className={`rounded-full border px-3 py-1 font-display text-[11px] font-semibold transition-colors ${
                    active
                      ? "border-charcoal bg-charcoal text-white"
                      : "border-charcoal/15 bg-n-100 text-charcoal hover:border-charcoal"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
        </div>
      </div>

      {/* 4-Step Carousel Stepper */}
      <div className="flex items-center justify-between gap-2 border-b border-n-300 pb-3">
        {["01 Service", "02 Project", "03 Scope & Budget", "04 Contact"].map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx as 0 | 1 | 2 | 3)}
            className={`font-display text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors ${
              step === idx ? "text-charcoal underline decoration-signal decoration-2 underline-offset-8" : "text-n-500 hover:text-charcoal"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {step === 0 ? (
        <div className="grid gap-6">
          <Section index="01" title="What service do you need?" error={errors.service}>
            <ChoiceList
              name="service"
              value={form.service}
              options={enquiryServices}
              onChange={(value) => update("service", value)}
            />
          </Section>
          <Section index="02" title="Your role" error={errors.role}>
            <ChoiceList name="role" value={form.role} options={enquiryRoles} onChange={(value) => update("role", value)} />
          </Section>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-6">
          <Section index="03" title="Project details" error={errors.projectType || errors.location || errors.stage}>
            <p className="mb-3 text-[14px] text-n-700">What type of project is it?</p>
            <ChoiceList
              name="projectType"
              value={form.projectType}
              options={enquiryProjectTypes}
              onChange={(value) => update("projectType", value)}
            />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[13px] text-n-700">Location *</span>
                <input
                  className={fieldClass}
                  name="location"
                  placeholder="City and country"
                  value={form.location}
                  aria-invalid={Boolean(errors.location)}
                  onChange={(event) => update("location", event.target.value)}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13px] text-n-700">Area (optional)</span>
                <input
                  className={fieldClass}
                  name="area"
                  placeholder="e.g. 3,000 sq ft"
                  value={form.area}
                  onChange={(event) => update("area", event.target.value)}
                />
              </label>
            </div>
            <p className="mt-4 mb-2 text-[14px] text-n-700">Project stage</p>
            <ChoiceList name="stage" value={form.stage} options={enquiryStages} onChange={(value) => update("stage", value)} />
          </Section>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-6">
          <Section index="04" title="Deliverables & brief" error={errors.deliverables || errors.message}>
            <ul className="grid gap-2 sm:grid-cols-2">
              {enquiryDeliverables.map((item) => (
                <li key={item.id}>
                  <label className="flex items-start gap-2.5 text-[14px] leading-snug">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 accent-charcoal"
                      checked={form.deliverables.includes(item.id)}
                      onChange={() => toggleDeliverable(item.id)}
                    />
                    <span>{item.label}</span>
                  </label>
                </li>
              ))}
            </ul>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[13px] text-n-700">Project detail *</span>
              <textarea
                className={areaClass}
                name="message"
                rows={3}
                placeholder="Scope, drawings, software, or target deadline..."
                value={form.message}
                aria-invalid={Boolean(errors.message)}
                onChange={(event) => update("message", event.target.value)}
              />
            </label>
          </Section>
          <Section index="05" title="Budget & timeline" error={errors.budget || errors.timeline}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[13px] text-n-700">Estimated budget (USD)</p>
                <ChoiceList name="budget" value={form.budget} options={enquiryBudgets} onChange={(value) => update("budget", value)} />
              </div>
              <div>
                <p className="mb-2 text-[13px] text-n-700">Timeline</p>
                <ChoiceList name="timeline" value={form.timeline} options={enquiryTimelines} onChange={(value) => update("timeline", value)} />
              </div>
            </div>
          </Section>
        </div>
      ) : null}

      {step === 3 ? (
        <Section index="06" title="How can we contact you?" error={errors.name || errors.email}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[13px] text-n-700">Your name *</span>
              <input
                className={fieldClass}
                name="name"
                autoComplete="name"
                placeholder="Full name"
                value={form.name}
                aria-invalid={Boolean(errors.name)}
                onChange={(event) => update("name", event.target.value)}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] text-n-700">Business email *</span>
              <input
                className={fieldClass}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={form.email}
                aria-invalid={Boolean(errors.email)}
                onChange={(event) => update("email", event.target.value)}
              />
            </label>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[13px] text-n-700">Company (optional)</span>
              <input
                className={fieldClass}
                name="company"
                placeholder="Your company name"
                value={form.company}
                onChange={(event) => update("company", event.target.value)}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] text-n-700">Phone / WhatsApp (optional)</span>
              <input
                className={fieldClass}
                name="phone"
                autoComplete="tel"
                placeholder="+1 000 000 0000"
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
              />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-[13px] text-n-700">Drawings or references (optional)</span>
            <input
              className="block w-full text-[13px] text-n-700 file:mr-4 file:rounded-full file:border-0 file:bg-charcoal file:px-4 file:py-2 file:font-display file:text-[12px] file:font-semibold file:text-white"
              type="file"
              name="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.zip,application/pdf,image/png,image/jpeg,image/webp,application/zip"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
            <span className="mt-1.5 block text-[12px] text-n-500">PDF, image, or ZIP. 8 MB maximum.</span>
          </label>
        </Section>
      ) : null}

      {formError ? (
        <p className="text-sm font-medium text-charcoal" role="alert">
          {formError}
        </p>
      ) : null}
      <div className="flex items-center justify-between gap-3 border-t border-n-300 pt-4">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1) as 0 | 1 | 2 | 3)}
          disabled={step === 0}
          className="rounded-full border border-charcoal/20 px-4 py-2 font-display text-[12px] font-semibold text-charcoal disabled:opacity-30"
        >
          ← Back
        </button>
        {step < 3 ? (
          <Button type="button" onClick={() => setStep((s) => Math.min(3, s + 1) as 0 | 1 | 2 | 3)}>
            Next Step →
          </Button>
        ) : (
          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send Project Enquiry"}
          </Button>
        )}
      </div>
    </form>
  );
}

function Section({
  index,
  title,
  error,
  children,
}: {
  index: string;
  title: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="border-t border-n-300 pt-6">
      <legend className="font-display text-[18px] font-semibold tracking-[-0.02em]">
        <span className="mr-2 text-n-500">{index}</span>
        {title}
      </legend>
      <div className="mt-4">{children}</div>
      {error ? <p className="mt-3 text-[13px] font-medium text-charcoal">{error}</p> : null}
    </fieldset>
  );
}

function ChoiceList<T extends string>({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: T | "";
  options: readonly { id: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <ul className="grid gap-2">
      {options.map((option) => (
        <li key={option.id}>
          <label className="flex items-start gap-3 text-[15px] leading-snug">
            <input
              type="radio"
              name={name}
              className="mt-1 h-4 w-4 accent-charcoal"
              checked={value === option.id}
              onChange={() => onChange(option.id)}
            />
            <span>{option.label}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
