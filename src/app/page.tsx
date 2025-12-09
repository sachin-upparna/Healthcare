'use client';

import { Card, CardTitle } from '@/components/ui/card';
import { FileText, Pill, MessageSquare } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="flex flex-col items-center text-center max-w-2xl mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline">
          HealthParse
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Instantly analyze your health reports, prescriptions, and notes. Get clear summaries, medication details, and specialist suggestions powered by AI.
        </p>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/report-summary" passHref>
          <Card className="text-center cursor-pointer hover:shadow-xl transition-shadow h-full flex flex-col justify-center items-center p-6">
            <FileText className="w-12 h-12 mx-auto text-primary mb-4" />
            <CardTitle className="text-xl">Report Summary</CardTitle>
            <p className="text-muted-foreground mt-2 text-sm">Upload a medical report for a quick summary.</p>
          </Card>
        </Link>
        <Link href="/tablet-reminder" passHref>
          <Card className="text-center cursor-pointer hover:shadow-xl transition-shadow h-full flex flex-col justify-center items-center p-6">
            <Pill className="w-12 h-12 mx-auto text-primary mb-4" />
            <CardTitle className="text-xl">Tablet Reminder</CardTitle>
             <p className="text-muted-foreground mt-2 text-sm">Extract prescription details to set reminders.</p>
          </Card>
        </Link>
        <Link href="/appointment-routing" passHref>
          <Card className="text-center cursor-pointer hover:shadow-xl transition-shadow h-full flex flex-col justify-center items-center p-6">
            <MessageSquare className="w-12 h-12 mx-auto text-primary mb-4" />
            <CardTitle className="text-xl">Appointment Routing</CardTitle>
             <p className="text-muted-foreground mt-2 text-sm">Chat about symptoms to find the right specialist.</p>
          </Card>
        </Link>
      </div>
    </main>
  );
}
