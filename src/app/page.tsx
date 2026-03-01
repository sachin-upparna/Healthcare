'use client';

import { Card, CardTitle } from '@/components/ui/card';
import { FileText, Pill, MessageSquare, ShieldCheck, Zap, HeartPulse, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-6 sm:p-12 relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary animate-pulse" />
      
      <div className="flex flex-col items-center text-center max-w-4xl mb-20 animate-in fade-in slide-in-from-top-8 duration-1000">
        <div className="flex items-center gap-2 mb-6 px-6 py-2 rounded-full bg-white/50 backdrop-blur-sm text-primary text-sm font-bold border border-primary/20 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-accent" />
          <span>Intelligent Personal Health Companion</span>
        </div>
        
        <h1 className="text-6xl sm:text-7xl font-black tracking-tight text-foreground mb-8 leading-[1.1]">
          Understand Your <span className="text-gradient">Health</span> Better
        </h1>
        
        <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
          HealthParse uses advanced AI to simplify medical documents, manage medications, and guide you to the right care.
        </p>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
        <Link href="/report-summary" className="group">
          <Card className="feature-card glass-card h-full flex flex-col p-10 cursor-pointer relative overflow-hidden rounded-3xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-12 -mt-12 transition-all group-hover:scale-150 duration-700" />
            <div className="p-4 bg-primary/10 rounded-2xl w-fit mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
              <FileText className="w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-black mb-4">Report Summary</CardTitle>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Instantly decode complex medical reports into plain English. Focus on what matters.
            </p>
            <div className="mt-auto flex items-center text-primary font-bold text-base group-hover:gap-2 transition-all">
              Go to Summarizer <ArrowRight className="ml-2 w-5 h-5" />
            </div>
          </Card>
        </Link>

        <Link href="/tablet-reminder" className="group">
          <Card className="feature-card glass-card h-full flex flex-col p-10 cursor-pointer relative overflow-hidden rounded-3xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -mr-12 -mt-12 transition-all group-hover:scale-150 duration-700" />
            <div className="p-4 bg-accent/10 rounded-2xl w-fit mb-8 group-hover:bg-accent group-hover:text-white transition-colors duration-500">
              <Pill className="w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-black mb-4">Tablet Reminder</CardTitle>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Auto-generate medication schedules from photos. Sync directly to your calendar.
            </p>
            <div className="mt-auto flex items-center text-accent font-bold text-base group-hover:gap-2 transition-all">
              Schedule Meds <ArrowRight className="ml-2 w-5 h-5" />
            </div>
          </Card>
        </Link>

        <Link href="/appointment-routing" className="group">
          <Card className="feature-card glass-card h-full flex flex-col p-10 cursor-pointer relative overflow-hidden rounded-3xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-12 -mt-12 transition-all group-hover:scale-150 duration-700" />
            <div className="p-4 bg-primary/10 rounded-2xl w-fit mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
              <MessageSquare className="w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-black mb-4">Symptom Guide</CardTitle>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Unsure who to see? Chat with our guide to find the right medical specialist.
            </p>
            <div className="mt-auto flex items-center text-primary font-bold text-base group-hover:gap-2 transition-all">
              Start Chat <ArrowRight className="ml-2 w-5 h-5" />
            </div>
          </Card>
        </Link>
      </div>

      <footer className="mt-24 text-center">
        <div className="flex items-center justify-center gap-6 mb-8 text-muted-foreground/60">
           <div className="flex items-center gap-2"><Zap className="w-4 h-4 text-primary" /> Fast Analysis</div>
           <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-accent" /> Privacy First</div>
        </div>
        <p className="text-sm text-muted-foreground/40 italic flex items-center justify-center gap-2">
          <HeartPulse className="w-4 h-4 text-accent" />
          Securely analyzing your data for better understanding.
        </p>
      </footer>
    </main>
  );
}