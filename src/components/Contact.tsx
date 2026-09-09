"use client";

import React, { useState } from "react";
import { personalInfo } from "@/data/portfolioData";
import { copyToClipboard } from "@/lib/utils";
import confetti from "canvas-confetti";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Code2,
  Copy,
  Check,
  Send,
  Loader2,
  Sparkles,
  AlertCircle,
  MessageSquare,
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

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/30 text-xs font-mono uppercase tracking-widest text-purple-700 dark:text-purple-300 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            <span className="text-gradient-white">LET&apos;S BUILD SOMETHING TOGETHER</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-4 max-w-2xl leading-relaxed">
            I&apos;m open to software engineering opportunities, full-stack development projects, and technically challenging products where I can contribute and grow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact Details & Verified Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0F1428]/90 border border-slate-200 dark:border-white/[0.08] backdrop-blur-xl shadow-xl shadow-slate-200/50 dark:shadow-black/30 space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                <span>Contact Channels</span>
              </h3>

              {/* Email Card */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.06] hover:border-purple-400 dark:hover:border-purple-500/40 transition-colors flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-lg bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/30 text-purple-700 dark:text-purple-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase">Email</div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-cyan-300 transition-colors truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(personalInfo.email, "email")}
                  title="Copy email to clipboard"
                  className="p-2 rounded-lg bg-slate-200/70 dark:bg-white/[0.04] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
                >
                  {copiedField === "email" ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.06] hover:border-purple-400 dark:hover:border-purple-500/40 transition-colors flex items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-cyan-100 dark:bg-cyan-950/60 border border-cyan-300 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase">Mobile</div>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-cyan-300 transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(personalInfo.phone, "phone")}
                  title="Copy phone to clipboard"
                  className="p-2 rounded-lg bg-slate-200/70 dark:bg-white/[0.04] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
                >
                  {copiedField === "phone" ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Verified Profiles */}
              <div className="pt-2">
                <div className="text-xs uppercase font-mono text-slate-500 dark:text-slate-400 tracking-wider mb-3">
                  Verified Developer Profiles:
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.06] hover:border-purple-400 dark:hover:border-purple-500/40 flex flex-col items-center justify-center gap-1.5 text-center group transition-colors shadow-sm"
                  >
                    <Github className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                    <span className="text-[11px] font-mono text-slate-800 dark:text-slate-300">GitHub</span>
                  </a>

                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.06] hover:border-cyan-400 dark:hover:border-cyan-500/40 flex flex-col items-center justify-center gap-1.5 text-center group transition-colors shadow-sm"
                  >
                    <Linkedin className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors" />
                    <span className="text-[11px] font-mono text-slate-800 dark:text-slate-300">LinkedIn</span>
                  </a>

                  <a
                    href={personalInfo.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.06] hover:border-amber-400 dark:hover:border-amber-500/40 flex flex-col items-center justify-center gap-1.5 text-center group transition-colors shadow-sm"
                  >
                    <Code2 className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors" />
                    <span className="text-[11px] font-mono text-slate-800 dark:text-slate-300">LeetCode</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0F1428]/90 border border-slate-200 dark:border-white/[0.08] backdrop-blur-xl shadow-xl shadow-slate-200/50 dark:shadow-black/30">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 font-mono">
                Fill out the form below to connect directly regarding roles or collaborations.
              </p>

              {formStatus.type && (
                <div
                  className={`p-4 rounded-xl mb-6 text-xs sm:text-sm flex items-start gap-2.5 ${
                    formStatus.type === "success"
                      ? "bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-500/40 text-emerald-900 dark:text-emerald-200"
                      : "bg-red-100 dark:bg-red-950/70 border border-red-300 dark:border-red-500/40 text-red-900 dark:text-red-200"
                  }`}
                >
                  {formStatus.type === "success" ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  )}
                  <span>{formStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">
                      Your Name <span className="text-pink-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Miller"
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#080B1A] border text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all ${
                        validationErrors.name
                          ? "border-red-500/60"
                          : "border-slate-300 dark:border-white/[0.08] focus:border-purple-500"
                      }`}
                    />
                    {validationErrors.name && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 font-mono">
                        {validationErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">
                      Email Address <span className="text-pink-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#080B1A] border text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all ${
                        validationErrors.email
                          ? "border-red-500/60"
                          : "border-slate-300 dark:border-white/[0.08] focus:border-purple-500"
                      }`}
                    />
                    {validationErrors.email && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 font-mono">
                        {validationErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">
                    Subject / Topic (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Software Engineer Opportunity / Project Inquiry"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-slate-300 dark:border-white/[0.08] focus:border-purple-500 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">
                    Message <span className="text-pink-500">*</span>
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Khalid, we came across your background in full-stack web and backend engineering..."
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#080B1A] border text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all resize-none ${
                      validationErrors.message
                        ? "border-red-500/60"
                        : "border-slate-300 dark:border-white/[0.08] focus:border-purple-500"
                    }`}
                  />
                  {validationErrors.message && (
                    <p className="text-[11px] text-red-600 dark:text-red-400 font-mono">
                      {validationErrors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white font-semibold text-xs tracking-wider uppercase shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
