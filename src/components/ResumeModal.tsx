"use client";

import React from "react";
import { personalInfo, experiences, projects, education, skillCategories, achievements } from "@/data/portfolioData";
import { X, FileDown, ExternalLink, Printer, CheckCircle2, Building2, MapPin, Calendar, Award } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0A0E1E] border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-950/50 flex flex-col overflow-hidden text-slate-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#080B1A] border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 p-0.5 flex items-center justify-center">
              <span className="font-mono text-xs font-bold text-white">&lt;CV&gt;</span>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Curriculum Vitae — {personalInfo.name}</h3>
              <p className="text-xs text-purple-300 font-mono">Software Engineer | Full Stack Developer</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              title="Print CV"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 hover:text-white transition-colors"
            >
              <Printer className="w-4 h-4" />
            </button>

            <a
              href="/resume.pdf"
              download="Md_Khalid_Software_Engineer_CV.pdf"
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-purple-600/30"
            >
              <FileDown className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={onClose}
              aria-label="Close CV Modal"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body - CV Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-xs sm:text-sm leading-relaxed">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pb-6 border-b border-white/[0.08] text-center sm:text-left">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-purple-500/40 shadow-lg shadow-purple-950/40 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/profile.jpg"
                alt="Md Khalid"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {personalInfo.name}
              </h1>
              <p className="text-purple-300 font-medium">
                Software Engineer | Full Stack Developer
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-x-3 gap-y-1 text-slate-400 font-mono text-xs pt-0.5">
                <span>Email: {personalInfo.email}</span>
                <span>•</span>
                <span>Mobile: {personalInfo.phone}</span>
                <span>•</span>
                <span>LinkedIn: {personalInfo.linkedin}</span>
                <span>•</span>
                <span>GitHub: {personalInfo.github}</span>
                <span>•</span>
                <span>LeetCode: {personalInfo.leetcode}</span>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-300 font-mono border-b border-cyan-500/20 pb-1">
              Education
            </h4>
            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-1">
              <div>
                <div className="font-bold text-white text-sm">{education.institution}</div>
                <div className="text-purple-300">{education.degree} - {education.major}</div>
              </div>
              <div className="text-right text-slate-400 font-mono text-xs">
                <div>{education.location}</div>
                <div>{education.duration} — <span className="text-amber-400 font-semibold">GPA: {education.gpa}</span></div>
              </div>
            </div>
          </div>

          {/* Skills Summary */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-300 font-mono border-b border-cyan-500/20 pb-1">
              Skills Summary
            </h4>
            <div className="space-y-1.5 text-slate-300">
              <div>
                <strong className="text-white">Languages:</strong> Java, JavaScript, SQL, Python (Basic)
              </div>
              <div>
                <strong className="text-white">Web Dev:</strong> React.js, Node.js, Express.js, MongoDB, Next.js
              </div>
              <div>
                <strong className="text-white">Tools:</strong> Git/GitHub, GitLab, Postman, Docker, Antigravity-AI, Cursor-AI
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-300 font-mono border-b border-cyan-500/20 pb-1">
              Experience
            </h4>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-1">
                    <div>
                      <span className="font-bold text-white text-sm">{exp.company}</span>
                      <span className="text-slate-400"> — </span>
                      <span className="text-purple-300 font-medium">{exp.role}</span>
                      {exp.project && (
                        <div className="text-xs text-slate-400 mt-0.5">
                          Project: <span className="text-slate-200">{exp.project}</span>
                        </div>
                      )}
                    </div>
                    <div className="text-right text-slate-400 font-mono text-xs">
                      <div>{exp.location}</div>
                      <div>{exp.duration}</div>
                    </div>
                  </div>

                  <ul className="list-disc pl-5 space-y-1 text-slate-300">
                    {exp.description.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-300 font-mono border-b border-cyan-500/20 pb-1">
              Projects
            </h4>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-sm">{proj.title} ({proj.technologies.join(", ")})</span>
                    <span className="text-xs font-mono text-cyan-400">LiveLink Available</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-slate-300">
                    {proj.features.map((feat, fIdx) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Extracurricular Activities */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-300 font-mono border-b border-cyan-500/20 pb-1">
              Extracurricular Activities
            </h4>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong>Competitive Programming:</strong> Solved 180+ algorithmic challenges on LeetCode and Codeforces.
              </li>
              <li>
                <strong>SRM Builds 6.0 Hackathon:</strong> The Verge Technical Fest representing MMEC.
              </li>
              <li>
                <strong>Hackvision Vault 2K25 Hackathon:</strong> Demonstrating teamwork and problem-solving skills.
              </li>
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#080B1A] border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
          <span>Source: Verified CV for Md Khalid</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
