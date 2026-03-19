"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Save, Download, Sparkles, Loader2, CheckCircle2, AlertCircle, Layout } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import ResumeForm from '@/components/resume/ResumeForm';
import ResumePreview from '@/components/resume/ResumePreview';
import Auth from '@/components/resume/Auth';
import { ResumeData } from '@/components/resume/types';
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function ResumeArchitect() {
  const [loading, setLoading] = useState(false);
  const [savingStatus, setSavingStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [user, setUser] = useState<any>(null);
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
  });

  const lastSaveRef = useRef<string>('');

  // Handle Auth State
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user && !resumeData.personalInfo.email) {
        setResumeData(prev => ({
          ...prev,
          personalInfo: { ...prev.personalInfo, email: session.user.email || '' }
        }));
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleUpdate = (newData: ResumeData) => {
    setResumeData(newData);
  };

  // Auto-save logic
  useEffect(() => {
    const dataString = JSON.stringify({ ...resumeData, template: selectedTemplate });
    
    // Don't save if nothing changed or email is missing
    const emailToUse = user?.email || resumeData.personalInfo.email;
    if (dataString === lastSaveRef.current || !emailToUse) return;

    const timer = setTimeout(() => {
      handleSave(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [resumeData, selectedTemplate, user]);

  const handleEnhance = async (type: string, index: number) => {
    const content = type === 'experience' ? resumeData.experience[index].description : '';
    if (!content) return;

    setLoading(true);
    try {
      const response = await fetch('/api/resume/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, type }),
      });
      const data = await response.json();
      if (data.improvedContent) {
        const newExperience = [...resumeData.experience];
        newExperience[index].description = data.improvedContent;
        setResumeData({ ...resumeData, experience: newExperience });
      }
    } catch (err) {
      console.error('Failed to enhance:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (isAuto = false) => {
    const emailToUse = user?.email || resumeData.personalInfo.email;
    if (!emailToUse) {
      if (!isAuto) alert('Please sign in or enter an email to save your progress.');
      return;
    }

    setSavingStatus('saving');
    try {
      const { error } = await supabase
        .from('resumes')
        .upsert([{ 
          content: { ...resumeData, template: selectedTemplate }, 
          user_email: emailToUse,
          user_id: user?.id || null,
          updated_at: new Date().toISOString()
        }], { onConflict: 'user_email' });
      
      if (error) throw error;
      
      setSavingStatus('saved');
      lastSaveRef.current = JSON.stringify({ ...resumeData, template: selectedTemplate });
      setTimeout(() => setSavingStatus('idle'), 3000);
    } catch (err: any) {
      console.error('Save error:', err);
      setSavingStatus('error');
    }
  };

  const handleDownload = async () => {
    setLoading(true);
    try {
      const { generatePDF } = await import('@/lib/pdf-generator');
      await generatePDF('resume-preview', resumeData.personalInfo.fullName || 'resume');
    } catch (err) {
      console.error('Download error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-black selection:bg-orange-500/30">
        {/* Background Dots */}
        <div className="fixed inset-0 pointer-events-none opacity-20" 
             style={{ backgroundImage: 'radial-gradient(circle, #ffffff10 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        {/* Toolbar */}
        <div className="sticky top-16 z-40 bg-black/40 backdrop-blur-xl border-b border-zinc-800/50">
          {/* ... existing toolbar code ... */}
          <div className="max-w-[1800px] mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  Architect Status
                </span>
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${savingStatus === 'saved' ? 'bg-emerald-500' : 'bg-orange-500/50'}`} />
                  <span className="text-xs font-medium text-zinc-100 italic">
                    {savingStatus === 'saving' ? 'Syncing...' : savingStatus === 'saved' ? 'Fragments Saved' : 'Architect Mode'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Template Selector */}
              <div className="flex p-1 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
                {['classic', 'modern'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTemplate(t)}
                    className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${
                      selectedTemplate === t ? 'bg-zinc-100 text-black' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="h-8 w-[1px] bg-zinc-800 mx-2" />
              
              <button 
                onClick={() => handleSave(false)}
                className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 active-cursor-magnetic"
              >
                <Save className="w-4 h-4" /> Save
              </button>
              <button 
                onClick={handleDownload}
                className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-semibold transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20 active-cursor-magnetic"
              >
                <Download className="w-4 h-4" /> Export PDF
              </button>
            </div>
          </div>
        </div>

        <main className="max-w-[1800px] mx-auto p-12 relative">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr,600px] 2xl:grid-cols-[1fr,850px] gap-16 items-start">
            {/* Form */}
            <div className="max-w-4xl">
              <ResumeForm data={resumeData} onUpdate={handleUpdate} onEnhance={handleEnhance} loading={loading} />
            </div>

            {/* Preview Panel */}
            <div className="sticky top-32 group/preview">
              <div className="mb-6 flex items-center justify-between px-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500/10 rounded-lg">
                    <Layout className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-200">Live Blueprint</h3>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Visual Rendering</p>
                  </div>
                </div>
                {loading && <Loader2 className="w-4 h-4 text-orange-400 animate-spin" />}
              </div>
              
              <div className="relative group p-1 bg-zinc-900/10 rounded-[2rem] border border-zinc-800/10 transition-all hover:bg-zinc-900/20 hover:border-zinc-800/30">
                <ResumePreview data={resumeData} template={selectedTemplate} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
