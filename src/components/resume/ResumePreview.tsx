"use client";

import React from "react";
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import { ResumeData } from "./types";

interface ResumePreviewProps {
  data: ResumeData;
  template: string;
}

export default function ResumePreview({ data, template }: ResumePreviewProps) {
  const { personalInfo, education, experience, skills, projects } = data;

  const renderClassic = () => (
    <div id="resume-preview" className="bg-white text-zinc-900 p-8 shadow-2xl min-h-[1100px] font-serif leading-relaxed">
      <div className="text-center border-b-2 border-zinc-900 pb-6 mb-8">
        <h1 className="text-4xl font-bold uppercase tracking-widest mb-2">{personalInfo.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
          {personalInfo.email && <span className="flex items-center gap-1"><Mail size={12}/>{personalInfo.email}</span>}
          {personalInfo.phone && <span className="flex items-center gap-1"><Phone size={12}/>{personalInfo.phone}</span>}
          {personalInfo.location && <span className="flex items-center gap-1"><MapPin size={12}/>{personalInfo.location}</span>}
        </div>
      </div>

      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold uppercase border-b border-zinc-300 mb-4 pb-1">Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} className="mb-6">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-lg">{exp.role}</h3>
                <span className="text-sm italic font-medium">{exp.dates}</span>
              </div>
              <p className="font-bold text-zinc-700 italic mb-2">{exp.company}</p>
              <p className="text-sm whitespace-pre-wrap pl-2 border-l-2 border-zinc-100">{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold uppercase border-b border-zinc-300 mb-4 pb-1">Education</h2>
          {education.map((edu, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold">{edu.school}</h3>
                <span className="text-sm italic">{edu.dates}</span>
              </div>
              <p className="text-sm italic text-zinc-600">{edu.degree}</p>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 className="text-xl font-bold uppercase border-b border-zinc-300 mb-4 pb-1">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <span key={i} className="text-sm bg-zinc-50 px-2 py-1 rounded-md border border-zinc-200">
                <strong className="font-bold">{s.name}:</strong> {s.level}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );

  const renderModern = () => (
    <div id="resume-preview" className="bg-white text-slate-800 p-10 shadow-2xl min-h-[1100px] font-sans">
      <div className="bg-slate-900 text-white -mx-10 -mt-10 p-10 mb-10">
        <h1 className="text-5xl font-extrabold mb-4 tracking-tight">{personalInfo.fullName || "Your Name"}</h1>
        <div className="grid grid-cols-2 gap-4 text-slate-300 text-sm">
          {personalInfo.email && <div className="flex items-center gap-2"><Mail size={14}/>{personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-2"><Phone size={14}/>{personalInfo.phone}</div>}
          {personalInfo.linkedin && <div className="flex items-center gap-2"><Linkedin size={14}/>{personalInfo.linkedin}</div>}
          {personalInfo.location && <div className="flex items-center gap-2"><MapPin size={14}/>{personalInfo.location}</div>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 border-l-4 border-slate-900 pl-4 mb-6">Experience</h2>
            {experience.map((exp, i) => (
              <div key={i} className="mb-8 relative border-l-2 border-slate-100 pl-6 pb-2 ml-1">
                <div className="absolute w-3 h-3 bg-slate-400 rounded-full -left-[7.5px] top-2" />
                <h3 className="font-bold text-xl text-slate-900">{exp.role}</h3>
                <div className="flex justify-between text-slate-500 font-bold text-sm mb-3 italic">
                  <span>{exp.company}</span>
                  <span>{exp.dates}</span>
                </div>
                <p className="text-[15px] leading-relaxed text-slate-700 whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </section>
        </div>

        <div className="space-y-10">
          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 border-b-2 border-slate-900 pb-2">Skills</h3>
            <div className="space-y-3">
              {skills.map((s, i) => (
                <div key={i}>
                  <p className="text-sm font-bold text-slate-900">{s.name}</p>
                  <p className="text-[11px] uppercase tracking-widest text-slate-500 font-bold">{s.level}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 border-b-2 border-slate-900 pb-2">Education</h3>
            {education.map((edu, i) => (
              <div key={i} className="mb-4">
                <p className="font-bold text-slate-900">{edu.school}</p>
                <p className="text-sm text-slate-600">{edu.degree}</p>
                <p className="text-[12px] text-slate-500 font-bold">{edu.dates}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl overflow-hidden border border-zinc-800/50 shadow-2xl scale-[0.98] origin-top transition-transform hover:scale-100">
      {template === 'modern' ? renderModern() : renderClassic()}
    </div>
  );
}
