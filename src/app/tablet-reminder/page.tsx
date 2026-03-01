'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeTextForMedication } from '@/app/actions';
import type { ParseMedicationDetailsOutput } from '@/ai/flows/parse-medication-details';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UploadCloud, BellPlus, ArrowLeft, Pill, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default function TabletReminderPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ParseMedicationDetailsOutput | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setResults(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const createGoogleCalendarLink = (med: { name: string; dose: string; timing: string; }) => {
    const timing = med.timing.toLowerCase();
    const today = new Date();
    today.setSeconds(0);
    today.setMilliseconds(0);

    const eventTimes: Date[] = [];

    if (timing.includes('morning')) {
        const morningTime = new Date(today);
        morningTime.setHours(8, 0);
        eventTimes.push(morningTime);
    }
    if (timing.includes('afternoon')) {
        const afternoonTime = new Date(today);
        afternoonTime.setHours(13, 0);
        eventTimes.push(afternoonTime);
    }
    if (timing.includes('night')) {
        const nightTime = new Date(today);
        nightTime.setHours(20, 0);
        eventTimes.push(nightTime);
    }

    if (eventTimes.length === 0) {
        const defaultTime = new Date(today);
        defaultTime.setHours(9, 0);
        eventTimes.push(defaultTime);
    }

    const baseUrl = 'https://www.google.com/calendar/render?action=TEMPLATE';
    const title = encodeURIComponent(`Take: ${med.name} (${med.dose})`);
    
    const startTime = eventTimes[0];
    const endTime = new Date(startTime.getTime() + 15 * 60000);

    const toISOStringWithoutMS = (date: Date) => date.toISOString().replace(/\.\d{3}Z$/, 'Z').replace(/[-:]/g, '');
    const dates = `${toISOStringWithoutMS(startTime)}/${toISOStringWithoutMS(endTime)}`;
    
    let description = `Reminder to take ${med.name} (${med.dose}). Full timing: ${med.timing}.`;
    if(eventTimes.length > 1) {
        description += ` This event is for the first dose of the day. Please set up a recurring event for other times.`
    }

    return `${baseUrl}&text=${title}&dates=${dates}&details=${encodeURIComponent(description)}&sf=true&output=xml`;
  };

  const handleSubmit = async () => {
    if (!previewUrl) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload a prescription photo.',
      });
      return;
    }

    setIsLoading(true);
    setResults(null);

    try {
      const { result, error } = await analyzeTextForMedication(previewUrl);
      if (error) throw new Error(error);
      setResults(result || null);
    } catch (e: any) {
      toast({
        variant: 'destructive',
        title: 'Analysis Error',
        description: e.message || 'Failed to extract medication details.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center p-6 sm:p-12">
      <div className="w-full max-w-3xl mb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 mb-6 group transition-colors">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>
        <div className="flex flex-col items-center text-center">
          <div className="p-3 bg-accent/10 rounded-2xl mb-4">
            <Pill className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-foreground">
            Tablet Reminder
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl">
            Never miss a dose. Upload your prescription and we'll help you schedule your medication reminders.
          </p>
        </div>
      </div>

      <Card className="w-full max-w-3xl glass-card border-none overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Step 1: Scan Prescription</CardTitle>
          <CardDescription>
            Our AI will identify names, dosages, and schedules.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
              previewUrl ? 'border-accent bg-accent/5' : 'border-muted hover:border-accent hover:bg-muted/50'
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              disabled={isLoading}
            />
            {previewUrl ? (
              <div className="relative w-full aspect-[4/3] max-h-[300px]">
                <Image src={previewUrl} alt="Prescription preview" fill className="object-contain rounded-lg" />
              </div>
            ) : (
              <>
                <div className="p-4 bg-muted rounded-full mb-4">
                  <UploadCloud className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-lg font-medium">Click to upload prescription</p>
              </>
            )}
          </div>
        </CardContent>
        <CardFooter className="bg-muted/30 p-6">
          <Button onClick={handleSubmit} disabled={isLoading || !selectedFile} size="lg" className="w-full h-12 text-lg font-bold bg-accent hover:bg-accent/90 shadow-lg shadow-accent/20">
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : 'Extract Medicine Details'}
          </Button>
        </CardFooter>
      </Card>

      {results && !isLoading && (
        <div className="w-full max-w-3xl mt-12 animate-in fade-in duration-700">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-accent" />
            Detected Medications
          </h2>
          <div className="grid grid-cols-1 gap-6">
            {results.medications?.map((med, index) => (
              <Card key={index} className="glass-card border-none p-2 transition-all hover:scale-[1.01]">
                <CardHeader>
                  <CardTitle className="text-2xl font-black text-primary">{med.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-primary/5">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary/60 block mb-1">Dose</span>
                      <p className="font-bold text-lg">{med.dose}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-accent/5">
                      <span className="text-xs font-bold uppercase tracking-wider text-accent/60 block mb-1">Schedule</span>
                      <p className="font-bold text-lg">{med.timing}</p>
                    </div>
                  </div>
                  {med.notes && (
                    <div className="p-4 rounded-xl bg-muted/50 border border-muted">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1">Important Notes</span>
                      <p className="text-muted-foreground">{med.notes}</p>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full bg-accent hover:bg-accent/90 h-12">
                    <a href={createGoogleCalendarLink(med)} target="_blank" rel="noopener noreferrer">
                      <BellPlus className="mr-2 h-5 w-5"/> Sync to My Calendar
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}