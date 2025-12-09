'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeImage, type AnalysisResult } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UploadCloud, ArrowLeft } from 'lucide-react';
import { HealthResults } from '@/components/health-results';
import Image from 'next/image';
import Link from 'next/link';

export default function ReportSummaryPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setResults(null); // Reset results when a new file is selected
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!previewUrl) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload a prescription photo to analyze.',
      });
      return;
    }

    setIsLoading(true);
    setResults(null);

    const { result, error } = await analyzeImage(previewUrl);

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
          Report Summary
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Upload a photo of your medical report or prescription to get a quick, easy-to-understand summary.
        </p>
      </div>

      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Upload Photo</CardTitle>
          <CardDescription>
            Click the box below to select an image of your report.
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
        <CardFooter className="flex-col gap-4 items-stretch">
          <Button onClick={handleSubmit} disabled={isLoading || !selectedFile} size="lg">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Analyze Report'}
          </Button>
        </CardFooter>
      </Card>

      {results && !isLoading && <HealthResults results={results} />}
    </main>
  );
}
