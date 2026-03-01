'use client';

import { Card, CardTitle, CardContent } from '@/components/ui/card';
import { FileText, Pill, MessageSquare, ShieldCheck, Zap, HeartPulse } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-6 sm:p-12">
      <div className="flex flex-col items-center text-center max-w-3xl mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
          <ShieldCheck className="w-4 h-4" />
          <span>AI-Powered Health Assistant</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-foreground mb-6">
          <span className="text-primary">Health</span>Parse
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          The smartest way to manage your healthcare. Get instant summaries, set medicine reminders, and find the right specialist—all in one place.
        </p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8">
        <Link href="/report-summary" className="group">
          <Card className="feature-card glass-card h-full flex flex-col p-8 cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-8 -mt-8 transition-all group-hover:scale-150" />
            <FileText className="w-14 h-14 text-primary mb-6 transition-transform group-hover:rotate-12" />
            <CardTitle className="text-2xl font-bold mb-3">Report Summary</CardTitle>
            <p className="text-muted-foreground text-base mb-6">
              Upload any medical report for a plain-English summary. No more confusing jargon.
            </p>
            <div className="mt-auto flex items-center text-primary font-semibold text-sm">
              Learn More <Zap className="ml-2 w-4 h-4" />
            </div>
          </Card>
        </Link>

        <Link href="/tablet-reminder" className="group">
          <Card className="feature-card glass-card h-full flex flex-col p-8 cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -mr-8 -mt-8 transition-all group-hover:scale-150" />
            <Pill className="w-14 h-14 text-accent mb-6 transition-transform group-hover:rotate-12" />
            <CardTitle className="text-2xl font-bold mb-3">Tablet Reminder</CardTitle>
            <p className="text-muted-foreground text-base mb-6">
              Scan prescriptions to auto-generate reminders. Never miss a dose again.
            </p>
            <div className="mt-auto flex items-center text-accent font-semibold text-sm">
              Get Started <Zap className="ml-2 w-4 h-4" />
            </div>
          </Card>
        </Link>

        <Link href="/appointment-routing" className="group">
          <Card className="feature-card glass-card h-full flex flex-col p-8 cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-8 -mt-8 transition-all group-hover:scale-150" />
            <MessageSquare className="w-14 h-14 text-primary mb-6 transition-transform group-hover:rotate-12" />
            <CardTitle className="text-2xl font-bold mb-3">Symptom Guide</CardTitle>
            <p className="text-muted-foreground text-base mb-6">
              Chat about your symptoms and we'll point you to the right medical specialist.
            </p>
            <div className="mt-auto flex items-center text-primary font-semibold text-sm">
              Start Chat <Zap className="ml-2 w-4 h-4" />
            </div>
          </Card>
        </Link>
      </div>

      <div className="mt-20 text-center text-sm text-muted-foreground/60 flex items-center gap-2">
        <HeartPulse className="w-4 h-4 text-accent" />
        <span>Your health data is analyzed locally and privately.</span>
      </div>
    </main>
  );
}