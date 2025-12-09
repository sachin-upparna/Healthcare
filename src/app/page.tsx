'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeText, type AnalysisResult } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, FileText, Pill, Stethoscope, UploadCloud } from 'lucide-react';
import { HealthResults } from '@/components/health-results';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type Option = 'Report Summary' | 'Tablet Reminder' | 'Appointment Routing';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [activeOption, setActiveOption] = useState<Option | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOptionClick = (option: Option) => {
    if (!selectedFile) {
        toast({
            variant: 'destructive',
            title: 'No file selected',
            description: 'Please upload a prescription photo to continue.',
        });
        return;
    }
    setActiveOption(option);
    handleSubmit(option, selectedFile);
  };
  
  const handleSubmit = async (option: Option, file: File) => {
    setIsLoading(true);
    setResults(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
        const base64Image = reader.result as string;

        // This is a placeholder for where you would convert image to text.
        // For this example, we'll simulate it with a mock text based on the option.
        const mockText = `This is a mock analysis for ${option} from an uploaded image.`;

        const { result, error } = await analyzeText(mockText);

        if (error) {
          toast({
            variant: 'destructive',
            title: 'Analysis Error',
            description: error,
          });
        }

        if (result) {
          setResults(result);
        }

        setIsLoading(false);
        setActiveOption(null);
    };
    reader.onerror = (error) => {
        console.error('Error reading file:', error);
        toast({
            variant: 'destructive',
            title: 'File Read Error',
            description: 'Could not read the selected file.',
        });
        setIsLoading(false);
        setActiveOption(null);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="flex flex-col items-center text-center max-w-2xl mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline">
          HealthParse
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Instantly analyze your health reports, prescriptions, and notes. Get clear summaries, medication details, and specialist suggestions powered by AI.
        </p>
      </div>

      <Card className="w-full max-w-2xl shadow-lg mb-8">
        <CardHeader>
            <CardTitle className="font-headline">Upload Prescription Photo</CardTitle>
            <CardDescription>
                Click the button below to upload an image of your prescription.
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
      </Card>

      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card 
            className={cn("text-center cursor-pointer hover:shadow-xl transition-shadow", {'ring-2 ring-primary': activeOption === 'Report Summary'})}
            onClick={() => handleOptionClick('Report Summary')}
        >
            <CardHeader>
                <FileText className="w-10 h-10 mx-auto text-primary" />
            </CardHeader>
            <CardContent>
                <CardTitle className="text-lg">Report Summary</CardTitle>
            </CardContent>
             <CardFooter>
                 {isLoading && activeOption === 'Report Summary' ? <Loader2 className="h-5 w-5 mx-auto animate-spin" /> : null}
            </CardFooter>
        </Card>
        <Card 
            className={cn("text-center cursor-pointer hover:shadow-xl transition-shadow", {'ring-2 ring-primary': activeOption === 'Tablet Reminder'})}
            onClick={() => handleOptionClick('Tablet Reminder')}
        >
            <CardHeader>
                <Pill className="w-10 h-10 mx-auto text-primary" />
            </CardHeader>
            <CardContent>
                <CardTitle className="text-lg">Tablet Reminder</CardTitle>
            </CardContent>
            <CardFooter>
                 {isLoading && activeOption === 'Tablet Reminder' ? <Loader2 className="h-5 w-5 mx-auto animate-spin" /> : null}
            </CardFooter>
        </Card>
        <Card 
            className={cn("text-center cursor-pointer hover:shadow-xl transition-shadow", {'ring-2 ring-primary': activeOption === 'Appointment Routing'})}
            onClick={() => handleOptionClick('Appointment Routing')}
        >
            <CardHeader>
                <Stethoscope className="w-10 h-10 mx-auto text-primary" />
            </CardHeader>
            <CardContent>
                <CardTitle className="text-lg">Appointment Routing</CardTitle>
            </CardContent>
            <CardFooter>
                 {isLoading && activeOption === 'Appointment Routing' ? <Loader2 className="h-5 w-5 mx-auto animate-spin" /> : null}
            </CardFooter>
        </Card>
      </div>
      
      {results && !isLoading && <HealthResults results={results} />}

    </main>
  );
}
