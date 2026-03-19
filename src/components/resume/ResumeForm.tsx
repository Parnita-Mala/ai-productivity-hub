"use client";

import React from "react";
import { 
  Plus, Trash2, Sparkles, GraduationCap, Briefcase, 
  User, Award, Link as LinkIcon, Phone, Mail, MapPin, Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ResumeData } from "./types";

interface ResumeFormProps {
  data: ResumeData;
  onUpdate: (newData: ResumeData) => void;
  onEnhance: (type: string, index: number) => void;
  loading?: boolean;
}

const SectionHeader = ({ icon: Icon, title, onAdd }: { icon: any, title: string, onAdd?: () => void }) => (
  <div className="flex items-center justify-between mb-6 group/header">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-zinc-900/50 rounded-lg border border-zinc-800/50">
        <Icon className="w-4 h-4 text-zinc-400 group-hover/header:text-orange-400 transition-colors" />
      </div>
      <h3 className="text-lg font-medium text-zinc-200">{title}</h3>
    </div>
    {onAdd && (
      <button
        onClick={onAdd}
        className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors border border-transparent hover:border-zinc-700 active-cursor-magnetic"
      >
        <Plus className="w-4 h-4 text-zinc-500 hover:text-white" />
      </button>
    )}
  </div>
);

const InputField = ({ label, value, onChange, placeholder, icon: Icon, type = "text" }: any) => (
  <div className="flex flex-col gap-2">
    <label className="text-xs font-medium text-zinc-500 ml-1">{label}</label>
    <div className="relative group/input">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within/input:text-orange-400/50 transition-colors" />}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-zinc-900/40 border border-zinc-800/50 rounded-xl py-2.5 ${Icon ? 'pl-10' : 'px-4'} pr-4 text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/30 focus:bg-zinc-900/60 transition-all`}
      />
    </div>
  </div>
);

export default function ResumeForm({ data, onUpdate, onEnhance, loading }: ResumeFormProps) {
  const updatePersonalInfo = (field: string, value: string) => {
    onUpdate({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    });
  };

  const addItem = (section: 'education' | 'experience' | 'skills' | 'projects') => {
    const newItem = section === 'education' 
      ? { school: '', degree: '', dates: '' }
      : section === 'experience'
      ? { company: '', role: '', dates: '', description: '' }
      : section === 'skills'
      ? { name: '', level: 'Intermediate' }
      : { name: '', tech: '', description: '' };

    onUpdate({
      ...data,
      [section]: [...(data[section] as any[]), newItem]
    });
  };

  const removeItem = (section: 'education' | 'experience' | 'skills' | 'projects', index: number) => {
    const newList = [...(data[section] as any[])];
    newList.splice(index, 1);
    onUpdate({ ...data, [section]: newList });
  };

  const updateItem = (section: 'education' | 'experience' | 'skills' | 'projects', index: number, field: string, value: string) => {
    const newList = [...(data[section] as any[])];
    newList[index] = { ...newList[index], [field]: value };
    onUpdate({ ...data, [section]: newList });
  };

  return (
    <div className="grid gap-12 pb-24">
      {/* Personal Info */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <SectionHeader icon={User} title="Personal Sanctuary" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField 
            label="Full Name" 
            value={data.personalInfo.fullName} 
            onChange={(v: string) => updatePersonalInfo('fullName', v)}
            placeholder="e.g. Leonardo da Vinci"
            icon={User}
          />
          <InputField 
            label="Email Address" 
            value={data.personalInfo.email} 
            onChange={(v: string) => updatePersonalInfo('email', v)}
            placeholder="leo@sanctuary.dev"
            icon={Mail}
          />
          <InputField 
            label="Phone" 
            value={data.personalInfo.phone} 
            onChange={(v: string) => updatePersonalInfo('phone', v)}
            placeholder="+1 234 567 890"
            icon={Phone}
          />
          <InputField 
            label="Location" 
            value={data.personalInfo.location} 
            onChange={(v: string) => updatePersonalInfo('location', v)}
            placeholder="Florence, Italy"
            icon={MapPin}
          />
        </div>
      </section>

      {/* Experience */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
        <SectionHeader icon={Briefcase} title="Experience" onAdd={() => addItem('experience')} />
        <div className="grid gap-6">
          <AnimatePresence>
            {data.experience.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-6 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl relative group"
              >
                <button
                  onClick={() => removeItem('experience', index)}
                  className="absolute top-4 right-4 p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-500/10 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4 text-zinc-600 group-hover:text-red-400" />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <InputField 
                    label="Company" 
                    value={exp.company} 
                    onChange={(v: string) => updateItem('experience', index, 'company', v)}
                    placeholder="Company Name"
                  />
                  <InputField 
                    label="Role" 
                    value={exp.role} 
                    onChange={(v: string) => updateItem('experience', index, 'role', v)}
                    placeholder="Software Architect"
                  />
                  <InputField 
                    label="Dates" 
                    value={exp.dates} 
                    onChange={(v: string) => updateItem('experience', index, 'dates', v)}
                    placeholder="Jan 2022 - Present"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-zinc-500 ml-1">Key Responsibilities</label>
                    <button
                      onClick={() => onEnhance('experience', index)}
                      disabled={loading}
                      className="flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors disabled:opacity-50 active-cursor-magnetic"
                    >
                      {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      {loading ? 'Thinking...' : 'AI Enhance'}
                    </button>
                  </div>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateItem('experience', index, 'description', e.target.value)}
                    placeholder="Describe your achievements..."
                    rows={4}
                    className="w-full bg-zinc-900/40 border border-zinc-800/50 rounded-xl p-4 text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-orange-500/30 focus:bg-zinc-900/60 transition-all resize-none"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Education */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        <SectionHeader icon={GraduationCap} title="Education" onAdd={() => addItem('education')} />
        <div className="grid gap-4">
          {data.education.map((edu, index) => (
            <div key={index} className="p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-xl flex gap-4 items-start group">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                <InputField 
                  label="School" 
                  value={edu.school} 
                  onChange={(v: string) => updateItem('education', index, 'school', v)}
                  placeholder="University Name"
                />
                <InputField 
                  label="Degree" 
                  value={edu.degree} 
                  onChange={(v: string) => updateItem('education', index, 'degree', v)}
                  placeholder="B.S. Computer Science"
                />
                <InputField 
                  label="Dates" 
                  value={edu.dates} 
                  onChange={(v: string) => updateItem('education', index, 'dates', v)}
                  placeholder="2018 - 2022"
                />
              </div>
              <button
                onClick={() => removeItem('education', index)}
                className="mt-6 p-1.5 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/20"
              >
                <Trash2 className="w-4 h-4 text-zinc-600 group-hover:text-red-400" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
        <SectionHeader icon={Award} title="Core Fragments (Skills)" onAdd={() => addItem('skills')} />
        <div className="flex flex-wrap gap-3">
          {data.skills.map((skill, index) => (
            <div key={index} className="flex items-center gap-3 bg-zinc-900/40 border border-zinc-800/50 rounded-xl px-3 py-1.5 group ring-orange-500/20 focus-within:ring-2 transition-all">
              <input 
                value={skill.name}
                onChange={(e) => updateItem('skills', index, 'name', e.target.value)}
                placeholder="Skill"
                className="bg-transparent border-none focus:outline-none text-sm text-zinc-200 w-24"
              />
              <select
                value={skill.level}
                onChange={(e) => updateItem('skills', index, 'level', e.target.value)}
                className="bg-transparent border-none focus:outline-none text-[10px] text-zinc-500 uppercase font-bold tracking-wider cursor-pointer"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
              <button
                onClick={() => removeItem('skills', index)}
                className="hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
