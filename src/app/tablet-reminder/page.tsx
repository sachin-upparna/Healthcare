'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { parseMedicationDetails, type ParseMedicationDetailsOutput } from '@/ai/flows/parse-medication-details';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UploadCloud, BellPlus, ArrowLeft } from 'lucide-react';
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

    let recurrenceRule = '';
    const eventTimes: Date[] = [];

    // Rough time slots: Morning (8am), Afternoon (1pm), Night (8pm)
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

    if (eventTimes.length === 0) { // Default if no specific time found
        const defaultTime = new Date(today);
        defaultTime.setHours(9, 0);
        eventTimes.push(defaultTime);
    }

    // Create a base URL
    const baseUrl = 'https://www.google.com/calendar/render?action=TEMPLATE';
    const title = encodeURIComponent(`Take: ${med.name} (${med.dose})`);
    
    // For simplicity, we create a link for the first time slot and let the user set up recurrence
    // More complex logic could create separate events or use RRULE
    const startTime = eventTimes[0];
    const endTime = new Date(startTime.getTime() + 15 * 60000); // 15-minute duration

    const toISOStringWithoutMS = (date: Date) => date.toISOString().replace(/\.\d{3}Z$/, 'Z').replace(/[-:]/g, '');

    const dates = `${toISOStringWithoutMS(startTime)}/${toISOStringWithoutMS(endTime)}`;
    
    let description = `Reminder to take ${med.name} (${med.dose}). Full timing: ${med.timing}.`;
    if(eventTimes.length > 1) {
        description += ` This event is for the first dose of the day. Please set up a recurring event as needed for other times.`
    }

    const details = encodeURIComponent(description);

    return `${baseUrl}&text=${title}&dates=${dates}&details=${details}&sf=true&output=xml`;
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload a prescription photo to extract details.',
      });
      return;
    }

    setIsLoading(true);
    setResults(null);

    const reader = new FileReader();
    reader.readAsDataURL(selectedFile);
    reader.onload = async () => {
      const mockText = `Simulated text from image: Prescription for Jane Smith. Medication: Metformin 500mg. Instructions: Take 1-0-1. Notes for patient: Monitor blood sugar levels.`;

      try {
        const result = await parseMedicationDetails({ inputText: mockText });
        setResults(result);
      } catch (e) {
        console.error(e);
        toast({
          variant: 'destructive',
          title: 'Analysis Error',
          description: 'Failed to extract medication details.',
        });
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = (error) => {
      console.error('Error reading file:', error);
      toast({
        variant: 'destructive',
        title: 'File Read Error',
        description: 'Could not read the selected file.',
      });
      setIsLoading(false);
    };
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center p-4 sm:p-8 md:p-12">
        <div className="w-full max-w-2xl">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </Link>
        </div>

      <div className="flex flex-col items-center text-center max-w-2xl mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline">
          Tablet Reminder
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Upload a photo of your prescription to automatically extract medication details for setting up reminders.
        </p>
      </div>

      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Upload Prescription</CardTitle>
          <CardDescription>
            We'll scan the image and pull out the medication, dosage, and timing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="border-2 border-dashed border-muted rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50 transition-colors"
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
              <div className="relative w-48 h-48">
                <Image src={previewUrl} alt="Prescription preview" layout="fill" objectFit="contain" className="rounded-md" />
              </div>
            ) : (
              <>
                <UploadCloud className="w-12 h-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Click or drag to upload</p>
              </>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSubmit} disabled={isLoading || !selectedFile} size="lg" className="w-full">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Extract Details'}
          </Button>
        </CardFooter>
      </Card>

      {results && !isLoading && (
        <div className="w-full max-w-2xl mt-8">
          <h2 className="text-2xl font-bold mb-4 text-center">Extracted Reminders</h2>
          <div className="space-y-4">
            {results.medications?.map((med, index) => (
              <Card key={index} className="bg-secondary/50">
                <CardHeader>
                  <CardTitle className="text-xl font-headline">{med.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="text-sm">Dose</Badge>
                    <p className="text-muted-foreground">{med.dose}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="text-sm">Timing</Badge>
                    <p className="text-muted-foreground">{med.timing}</p>
                  </div>
                  {med.notes && (
                    <div className="flex items-start gap-3 pt-1">
                      <Badge variant="outline" className="text-sm mt-1">Notes</Badge>
                      <p className="text-muted-foreground flex-1">{med.notes}</p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button asChild className="w-full">
                        <a href={createGoogleCalendarLink(med)} target="_blank" rel="noopener noreferrer">
                            <BellPlus className="mr-2 h-4 w-4"/> Add to Google Calendar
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
