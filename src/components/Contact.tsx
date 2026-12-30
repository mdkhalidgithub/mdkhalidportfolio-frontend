"use client";

import React, { useState } from "react";
import { personalInfo } from "@/data/portfolioData";
import { copyToClipboard } from "@/lib/utils";
import { Reveal, RevealText } from "@/components/Motion";
import confetti from "canvas-confetti";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Loader2,
  AlertCircle,
} from "lucide-react";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleCopy = async (text: string, field: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Please enter your name (minimum 2 characters)";
    }
    if (!formData.email.trim()) {
      errors.email = "Please provide your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Please provide a valid email address";
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      errors.message = "Message must be at least 5 characters";
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus({ type: null, message: "" });

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      // Send to Backend API
      const backendUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://mdkhalidportfolio-backend.vercel.app";

      const res = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setFormStatus({
          type: "success",
          message: data.message || "Thank you! Your message was sent successfully.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
        setValidationErrors({});

        // Trigger confetti celebration
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.7 },
            colors: ["#8b5cf6", "#06b6d4", "#ec4899", "#3b82f6"],
          });
        } catch {
          // ignore if canvas is unavailable
        }
      } else {
        setFormStatus({
          type: "error",
          message:
            data.message ||
            (data.errors && data.errors[0]?.message) ||
            "Failed to send message. Please reach out directly via email at mdkhalid8527@gmail.com.",
        });
      }
    } catch {
      setFormStatus({
        type: "error",
        message:
          "Unable to connect to the backend server. Please send an email directly to mdkhalid8527@gmail.com.",
      });
    } finally {
      setLoading(false);
    }
  };

  const channels = [
    {
      id: "email",
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      Icon: Mail,
    },
    {
      id: "phone",
      label: "Mobile",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      Icon: Phone,
    },
  ];

  const profiles = [
    { label: "GitHub", href: personalInfo.github },
    { label: "LinkedIn", href: personalInfo.linkedin },
    { label: "LeetCode", href: personalInfo.leetcode },
  ];

  const labelClass = "mb-2 block text-base font-medium";
  const errorClass = "mt-1.5 text-sm text-red-600 dark:text-red-400";

  return (
    <section id="contact">
      {/* Blue call-to-action band */}
      <div className="relative overflow-hidden bg-brand-600 py-16 text-white lg:py-20">
        <div
          aria-hidden="true"
          className="animate-drift pointer-events-none absolute -inset-x-1/4 -inset-y-1/2 bg-[repeating-linear-gradient(90deg,transparent_0_120px,rgba(255,255,255,0.05)_120px_240px)]"
        />
        <div className="container-page relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <RevealText
              text="Let's build something together"
              className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.15]"
            />
            <Reveal as="p" delay={0.15} className="mt-5 max-w-2xl text-lg leading-relaxed">
              I&apos;m open to software engineering opportunities, full-stack development projects, and technically challenging products where I can contribute and grow.
            </Reveal>
          </div>
          <Reveal delay={0.25} className="shrink-0 self-start lg:self-center">
            <a href={`mailto:${personalInfo.email}`} className="btn-white">
              <Mail className="h-4 w-4" />
              <span>Email me</span>
            </a>
          </Reveal>
        </div>
      </div>

      <div className="py-20 dark:bg-ink-deep lg:py-28">
        <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Get in touch</p>
            <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Contact details</h3>

            <ul className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-ink-line dark:border-ink-line">
              {channels.map(({ id, label, value, href, Icon }) => (
                <li key={id} className="group/card flex items-center gap-4 py-5">
                  <span className="icon-badge">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">{label}</p>
                    <a
                      href={href}
                      className="block break-words text-lg font-semibold hover:text-brand-600 dark:hover:text-brand-400"
                    >
                      {value}
                    </a>
                  </div>
                  <button
                    onClick={() => handleCopy(value, id)}
                    title={`Copy ${label.toLowerCase()}`}
                    aria-label={`Copy ${label.toLowerCase()}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-neutral-600 transition-colors hover:bg-mist hover:text-brand-600 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    {copiedField === id ? (
                      <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-5 w-5" />
                    )}
                  </button>
                </li>
              ))}
              <li className="group/card flex items-center gap-4 py-5">
                <span className="icon-badge">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Location</p>
                  <p className="text-lg font-semibold">{personalInfo.location}</p>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
              {profiles.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-base font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
                >
                  {label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <h3 className="text-2xl font-semibold tracking-tight">Send a direct message</h3>
            <p className="mb-8 mt-2 text-base text-neutral-600 dark:text-neutral-400">
              Fill out the form below to connect directly regarding roles or collaborations.
            </p>

            {formStatus.type && (
              <div
                role={formStatus.type === "error" ? "alert" : "status"}
                className={`animate-dialog-in mb-6 flex items-start gap-3 rounded-xl p-4 text-base ${
                  formStatus.type === "success"
                    ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
                    : "bg-red-50 text-red-900 dark:bg-red-950/60 dark:text-red-200"
                }`}
              >
                {formStatus.type === "success" ? (
                  <Check className="mt-0.5 h-5 w-5 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                )}
                <span>{formStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Your name (required)
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Miller"
                    aria-invalid={!!validationErrors.name}
                    className={`field ${validationErrors.name ? "!border-red-500" : ""}`}
                  />
                  {validationErrors.name && <p className={errorClass}>{validationErrors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email (required)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@company.com"
                    aria-invalid={!!validationErrors.email}
                    className={`field ${validationErrors.email ? "!border-red-500" : ""}`}
                  />
                  {validationErrors.email && <p className={errorClass}>{validationErrors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Software Engineer Opportunity / Project Inquiry"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message (required)
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hello Khalid, we came across your background in full-stack web and backend engineering..."
                  aria-invalid={!!validationErrors.message}
                  className={`field resize-none ${validationErrors.message ? "!border-red-500" : ""}`}
                />
                {validationErrors.message && <p className={errorClass}>{validationErrors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
