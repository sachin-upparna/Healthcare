'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeImage, type AnalysisResult } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UploadCloud, ArrowLeft, FileText, Sparkles } from 'lucide-react';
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
      setResults(null);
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
    <main className="flex min-h-screen w-full flex-col items-center p-6 sm:p-12">
      <div className="w-full max-w-3xl mb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 mb-6 group transition-colors">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>
        <div className="flex flex-col items-center text-center">
          <div className="p-3 bg-primary/10 rounded-2xl mb-4">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-foreground">
            Report Summary
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl">
            Upload your medical report and let our AI turn complex medical terms into clear, simple language.
          </p>
        </div>
      </div>

      <Card className="w-full max-w-3xl glass-card border-none overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            Step 1: Upload Report
          </CardTitle>
          <CardDescription>
            Image must be clear and all text should be visible.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
              previewUrl ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary hover:bg-muted/50'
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
                <Image src={previewUrl} alt="Report preview" fill className="object-contain rounded-lg" />
              </div>
            ) : (
              <>
                <div className="p-4 bg-muted rounded-full mb-4">
                  <UploadCloud className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-lg font-medium">Click or drag to upload image</p>
                <p className="text-sm text-muted-foreground mt-1">Supports JPG, PNG, WEBP</p>
              </>
            )}
          </div>
        </CardContent>
        <CardFooter className="bg-muted/30 p-6">
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading || !selectedFile} 
            size="lg" 
            className="w-full h-12 text-lg font-bold shadow-lg shadow-primary/20"
          >
            {isLoading ? (
              <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing Report...</>
            ) : (
              <><Sparkles className="mr-2 h-5 w-5" /> Generate Summary</>
            )}
          </Button>
        </CardFooter>
      </Card>

      {results && !isLoading && <HealthResults results={results} />}
    </main>
  );
}