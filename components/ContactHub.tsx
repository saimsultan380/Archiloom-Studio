"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  Clock,
  Copy,
  FileCheck2,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Paperclip,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  enquiryBudgets,
  enquiryServices,
  enquiryTimelines,
  serviceQueryMap,
  type EnquiryBudget,
  type EnquiryService,
  type EnquiryTimeline,
} from "@/data/enquiry";
import { planOptions, type PlanId } from "@/data/packages";
import { studio } from "@/data/site";
import { MapBackdrop } from "@/components/MapBackdrop";

function isPlan(value: string | null): value is PlanId {
  return Boolean(value && planOptions.some((option) => option.value === value));
}

const inputClass =
  "w-full rounded-[8px] border border-n-300 bg-white px-3.5 py-2.5 text-[14px] text-charcoal outline-none transition-colors placeholder:text-n-500 focus:border-charcoal";

const selectClass =
  "w-full rounded-[8px] border border-n-300 bg-white px-3.5 py-2.5 text-[14px] text-charcoal outline-none transition-colors focus:border-charcoal";

export function ContactHub({ embedded = false }: { embedded?: boolean }) {
  const params = useSearchParams();
  const [enquiryMode, setEnquiryMode] = useState<"design" | "outsourcing">("design");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState<EnquiryService | "">("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState<EnquiryBudget>("unsure");
  const [timeline, setTimeline] = useState<EnquiryTimeline>("flexible");
  const [referral, setReferral] = useState("");
  const [nda, setNda] = useState(false);
  const [message, setMessage] = useState("");
  const [plan, setPlan] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [delivered, setDelivered] = useState(false);

  useEffect(() => {
    const svc = params.get("service");
    const pln = params.get("plan");
    if (svc && svc in serviceQueryMap) {
      const mapped = serviceQueryMap[svc];
      setService(mapped);
      if (mapped === "cad-revit" || mapped === "outsourcing") {
        setEnquiryMode("outsourcing");
      }
    }
    if (isPlan(pln)) {
      setPlan(pln);
      if (pln === "basic" || pln === "standard" || pln === "hourly") {
        setEnquiryMode("outsourcing");
        setService((prev) => prev || "outsourcing");
      }
    }
  }, [params]);

  function selectMode(mode: "design" | "outsourcing") {
    setEnquiryMode(mode);
    if (mode === "design" && (!service || service === "outsourcing")) {
      setService("architectural-design");
    } else if (mode === "outsourcing" && (!service || service === "architectural-design")) {
      setService("outsourcing");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(studio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard error */
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid business email.");
      return;
    }
    if (!service) {
      setError("Please select a required service.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please share at least a brief description of your project.");
      return;
    }
    if (file && file.size > 8 * 1024 * 1024) {
      setError("Attachment must be 8 MB or smaller.");
      return;
    }

    setStatus("submitting");
    try {
      const payload = {
        service,
        role: enquiryMode === "outsourcing" ? "practice" : "owner",
        company: company.trim(),
        projectType: enquiryMode === "outsourcing" ? "commercial" : "mixed",
        location: location.trim().length >= 2 ? location.trim() : "International",
        area: "",
        stage: enquiryMode === "outsourcing" ? "documentation" : "concept",
        deliverables: enquiryMode === "outsourcing" ? ["documentation"] : ["concept", "visualization"],
        message: message.trim(),
        budget,
        timeline,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        plan,
        referral,
        nda,
      };

      const body = new FormData();
      body.set("payload", JSON.stringify(payload));
      if (file) body.set("file", file);

      const response = await fetch("/api/contact", { method: "POST", body });
      const data = (await response.json().catch(() => null)) as { message?: string; delivered?: boolean } | null;
      if (!response.ok) {
        setError(data?.message || "Please check your details and try again.");
        setStatus("error");
        return;
      }
      setDelivered(Boolean(data?.delivered));
      setStatus("success");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const planLabel = planOptions.find((option) => option.value === plan)?.label;

  return (
    <>
      {embedded ? null : (
        <section className="relative overflow-hidden bg-charcoal py-14 text-white md:py-20">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-75" aria-hidden />
          <MapBackdrop place="right" />
          <div className="relative mx-auto w-full max-w-[1360px] px-6">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-3 font-display text-[12px] font-semibold tracking-[0.16em] text-action uppercase">
                  Contact Us
                  <span className="h-[2px] w-10 bg-action" aria-hidden />
                </p>
                <h1 className="mt-4 font-display text-[clamp(36px,4.6vw,58px)] font-bold leading-[1.04] tracking-[-0.035em]">
                  Let&apos;s Discuss
                  <span className="mt-1 block text-action">Your Next Project.</span>
                </h1>
                <p className="mt-4 max-w-xl text-[16px] leading-[1.6] text-white/75">
                  Tell us about your architectural, interior design, or outsourcing requirements, and our team will get back to you with a clear next step. Need a tailored scope? Contact our team for a personalized package.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-white/80">
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-signal" strokeWidth={1.75} />
                    <span>
                      <strong className="block font-semibold text-white">Quick Response</strong>
                      Within 2 Hours
                    </span>
                  </span>
                  <span className="hidden h-6 w-px bg-white/15 sm:block" aria-hidden />
                  <span className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-signal" strokeWidth={1.75} />
                    <span>
                      <strong className="block font-semibold text-white">Project Proposal</strong>
                      Within 24 Hours
                    </span>
                  </span>
                  <span className="hidden h-6 w-px bg-white/15 sm:block" aria-hidden />
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-signal" strokeWidth={1.75} />
                    <span>
                      <strong className="block font-semibold text-white">NDA Available</strong>
                      Total Confidentiality
                    </span>
                  </span>
                </div>
              </div>
              <dl className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <div>
                  <dt className="font-display text-[clamp(28px,3vw,36px)] font-bold text-signal">1000+</dt>
                  <dd className="text-[13px] text-white/70">Projects</dd>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden />
                <div>
                  <dt className="font-display text-[clamp(28px,3vw,36px)] font-bold text-action">30+</dt>
                  <dd className="text-[13px] text-white/70">Countries</dd>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden />
                <div>
                  <dt className="font-display text-[clamp(28px,3vw,36px)] font-bold text-signal">4</dt>
                  <dd className="text-[13px] text-white/70">Continents</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      )}

      <section id={embedded ? "contact" : undefined} className="bg-n-100 py-14 text-charcoal md:py-20">
        <div className="mx-auto w-full max-w-[1360px] px-6">
          {embedded ? (
            <div className="mb-10 flex flex-col justify-between gap-4 border-b border-n-300 pb-8 md:flex-row md:items-end">
              <div>
                <p className="flex items-center gap-3 font-display text-[12px] font-semibold tracking-[0.16em] text-n-700 uppercase">
                  <span className="h-[2px] w-7 bg-signal" aria-hidden />
                  Contact
                </p>
                <h2 className="mt-3 font-display text-[clamp(32px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.035em] text-charcoal">
                  Let&apos;s Discuss <span className="title-accent">Your Next Project.</span>
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-[1.6] text-n-700">
                Share the site, service, or package you need — our team replies within 2 hours with a clear next step.
              </p>
            </div>
          ) : null}
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Left Column: Enquiry Type + Why Work With Archiloom */}
            <div className="space-y-5 lg:col-span-3">
              <div>
                <h2 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-charcoal">
                  Choose Your Enquiry Type
                </h2>
                <span className="mt-2 block h-[2px] w-10 bg-signal" aria-hidden />
              </div>

              <button
                type="button"
                onClick={() => selectMode("design")}
                className={`flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                  enquiryMode === "design"
                    ? "border-charcoal bg-white shadow-sm"
                    : "border-n-300 bg-white/70 hover:border-charcoal/40 hover:bg-white"
                }`}
              >
                <Building2 className="h-7 w-7 shrink-0 text-signal" strokeWidth={1.6} />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[14px] font-semibold text-charcoal">Design &amp; Development</p>
                  <p className="mt-1 text-[12px] leading-snug text-n-700">
                    Architectural and interior design from concept to detailed delivery.
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-n-500" />
              </button>

              <button
                type="button"
                onClick={() => selectMode("outsourcing")}
                className={`flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                  enquiryMode === "outsourcing"
                    ? "border-charcoal bg-white shadow-sm"
                    : "border-n-300 bg-white/70 hover:border-charcoal/40 hover:bg-white"
                }`}
              >
                <Layers className="h-7 w-7 shrink-0 text-action" strokeWidth={1.6} />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[14px] font-semibold text-charcoal">Outsourcing &amp; Production</p>
                  <p className="mt-1 text-[12px] leading-snug text-n-700">
                    Revit, drafting, documentation and visualization support.
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-n-500" />
              </button>

              <div className="rounded-xl border border-n-300 bg-white p-5">
                <h3 className="font-display text-[15px] font-semibold text-charcoal">Why Work With Archiloom?</h3>
                <ul className="mt-4 space-y-2.5 text-[13px] text-n-700">
                  {[
                    "Experienced multi-disciplinary team",
                    "International project experience",
                    "Flexible and scalable engagement",
                    "Quality, accuracy and on-time delivery",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Center Column: Project Enquiry Form */}
            <div id="quote-form" className="rounded-2xl border border-n-300 bg-white p-6 shadow-[0_12px_36px_rgba(29,29,29,0.05)] sm:p-7 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-charcoal">
                  Project Enquiry
                </h2>
                {planLabel ? (
                  <span className="rounded-full bg-signal px-3 py-1 font-display text-[11px] font-semibold tracking-[0.06em] text-charcoal uppercase">
                    {planLabel}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-[13px] text-n-700">
                Share a few details about your project or{" "}
                <a href={`mailto:${studio.email}`} className="font-semibold text-charcoal underline decoration-signal underline-offset-4">
                  contact our team for a personalized package
                </a>
                .
              </p>

              {status === "success" ? (
                <div className="mt-6 rounded-xl border border-signal bg-signal/10 p-6" role="status">
                  <p className="font-display text-xl font-semibold text-charcoal">Thank you, {name}.</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-n-700">
                    {delivered
                      ? `Your enquiry has been sent to ${studio.email}. Our team will review your brief and reply shortly.`
                      : `Your enquiry is ready for ${studio.email}. Click below to send via your email app or email us directly.`}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    {!delivered ? (
                      <a
                        href={`mailto:${studio.email}?subject=${encodeURIComponent(`New Project Enquiry — ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\nLocation: ${location}\n\n${message}`)}`}
                        className="inline-flex items-center gap-2 rounded-full bg-action px-5 py-2.5 font-display text-[12px] font-semibold text-charcoal uppercase"
                      >
                        Send via Email App <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        setName("");
                        setEmail("");
                        setCompany("");
                        setLocation("");
                        setMessage("");
                        setFile(null);
                        setStatus("idle");
                      }}
                      className="font-display text-[13px] font-semibold text-charcoal underline underline-offset-4"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
                  {/* Package selector pills */}
                  <div>
                    <span className="mb-2 block text-[11px] font-semibold tracking-[0.12em] text-n-500 uppercase">
                      Package (Optional)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {planOptions
                        .filter((opt) => opt.value !== "undecided")
                        .map((opt) => {
                          const active = plan === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setPlan(active ? "" : opt.value)}
                              className={`rounded-full border px-3 py-1 font-display text-[11px] font-semibold transition-colors ${
                                active
                                  ? "border-charcoal bg-charcoal text-white"
                                  : "border-n-300 bg-n-100 text-charcoal hover:border-charcoal"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Full Name *</span>
                      <input
                        className={inputClass}
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Business Email *</span>
                      <input
                        type="email"
                        className={inputClass}
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Company / Studio</span>
                      <input
                        className={inputClass}
                        placeholder="Studio or firm"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Service Required *</span>
                      <select
                        className={selectClass}
                        value={service}
                        onChange={(e) => setService(e.target.value as EnquiryService)}
                      >
                        <option value="">Select a service</option>
                        {enquiryServices.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Project Location</span>
                      <input
                        className={inputClass}
                        placeholder="City and country"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Approximate Budget</span>
                      <select
                        className={selectClass}
                        value={budget}
                        onChange={(e) => setBudget(e.target.value as EnquiryBudget)}
                      >
                        {enquiryBudgets.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-4">
                      <label className="block">
                        <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Expected Timeline</span>
                        <select
                          className={selectClass}
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value as EnquiryTimeline)}
                        >
                          {enquiryTimelines.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="flex cursor-pointer items-center gap-3 rounded-[8px] border border-dashed border-n-300 bg-n-100/60 px-3.5 py-3 hover:border-charcoal">
                        <Paperclip className="h-4 w-4 shrink-0 text-n-700" />
                        <div className="min-w-0">
                          <span className="block truncate text-[12px] font-medium text-charcoal">
                            {file ? file.name : "Attach Project Files (Optional)"}
                          </span>
                          <span className="block text-[11px] text-n-500">PDF, image, or ZIP (Max 8 MB)</span>
                        </div>
                        <input
                          type="file"
                          className="sr-only"
                          accept=".pdf,.png,.jpg,.jpeg,.webp,.zip"
                          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Project Details *</span>
                      <textarea
                        className={`${inputClass} h-[126px] resize-none`}
                        placeholder="Scope, drawings, software, or target deadline..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">Phone / WhatsApp (Optional)</span>
                      <input
                        className={inputClass}
                        placeholder="+1 000 000 0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-charcoal">How did you hear about us?</span>
                      <select
                        className={selectClass}
                        value={referral}
                        onChange={(e) => setReferral(e.target.value)}
                      >
                        <option value="">Select an option</option>
                        <option value="Google Search">Google Search</option>
                        <option value="LinkedIn">LinkedIn</option>
                        <option value="Instagram / Behance">Instagram / Behance</option>
                        <option value="Client Referral">Client Referral</option>
                        <option value="Other">Other</option>
                      </select>
                    </label>
                  </div>

                  <label className="flex items-start gap-2.5 text-[13px] text-n-700">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 accent-charcoal"
                      checked={nda}
                      onChange={(e) => setNda(e.target.checked)}
                    />
                    <span>This project requires an NDA — please send one before we share files.</span>
                  </label>

                  {error ? (
                    <p className="text-[13px] font-medium text-charcoal" role="alert">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="flex w-full items-center justify-center gap-2 rounded-[8px] bg-action px-6 py-3.5 font-display text-[13px] font-bold tracking-[0.06em] text-charcoal uppercase transition-opacity hover:opacity-95 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === "submitting" ? "Sending..." : "Send Project Enquiry"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Connect Directly + Enquiry Process + Global Coverage */}
            <div className="space-y-5 lg:col-span-3">
              <div>
                <h2 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-charcoal">
                  Let&apos;s Connect Directly
                </h2>
                <span className="mt-2 block h-[2px] w-10 bg-signal" aria-hidden />
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-n-300 bg-white p-4">
                <a href={`mailto:${studio.email}`} className="flex min-w-0 items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-charcoal" />
                  <div className="min-w-0">
                    <p className="font-display text-[13px] font-semibold text-charcoal">Email Us</p>
                    <p className="truncate text-[12px] text-n-700">{studio.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 rounded-md p-1.5 text-n-500 hover:bg-n-100 hover:text-charcoal"
                >
                  {copied ? <Check className="h-4 w-4 text-signal" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <a
                href={`mailto:${studio.email}?subject=${encodeURIComponent("WhatsApp / Quick Project Chat Request")}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-n-300 bg-white p-4 transition-colors hover:border-charcoal"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 shrink-0 text-signal" />
                  <div>
                    <p className="font-display text-[13px] font-semibold text-charcoal">Direct Consultation</p>
                    <p className="text-[12px] text-n-700">Quick brief or drawing review</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-n-500" />
              </a>

              <a
                href={`mailto:${studio.email}?subject=${encodeURIComponent("Schedule a Meeting — Archiloom Studio")}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-n-300 bg-white p-4 transition-colors hover:border-charcoal"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 shrink-0 text-signal" />
                  <div>
                    <p className="font-display text-[13px] font-semibold text-charcoal">Schedule a Meeting</p>
                    <p className="text-[12px] text-n-700">Book a time with our team</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-n-500" />
              </a>

              <div className="rounded-xl border border-n-300 bg-white p-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-signal" />
                  <p className="font-display text-[13px] font-semibold text-charcoal">Global Delivery Regions</p>
                </div>
                <ul className="mt-2.5 space-y-1 text-[12px] text-n-700">
                  <li><strong className="text-charcoal">North America:</strong> USA &amp; Canada</li>
                  <li><strong className="text-charcoal">Europe:</strong> UK &amp; EU</li>
                  <li><strong className="text-charcoal">Middle East:</strong> UAE &amp; KSA</li>
                  <li><strong className="text-charcoal">Asia-Pacific:</strong> Australia &amp; Asia</li>
                </ul>
              </div>

              <div className="rounded-xl border border-n-300 bg-white p-5">
                <h3 className="font-display text-[15px] font-semibold text-charcoal">Our Enquiry Process</h3>
                <span className="mt-2 block h-[2px] w-10 bg-action" aria-hidden />
                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-signal font-display text-[13px] font-bold text-charcoal">
                      1
                    </span>
                    <p className="mt-2 text-[11px] leading-tight text-n-700">Share Your Brief</p>
                  </div>
                  <div>
                    <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-action font-display text-[13px] font-bold text-charcoal">
                      2
                    </span>
                    <p className="mt-2 text-[11px] leading-tight text-n-700">We Review &amp; Discuss</p>
                  </div>
                  <div>
                    <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-signal font-display text-[13px] font-bold text-charcoal">
                      3
                    </span>
                    <p className="mt-2 text-[11px] leading-tight text-n-700">Receive a Clear Proposal</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
