'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { analyzeText, type AnalysisResult } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { HealthResults } from '@/components/health-results';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setResults(null);

    const { result, error } = await analyzeText(inputText);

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
      <div className="flex flex-col items-center text-center max-w-2xl mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline">
          HealthParse
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Instantly analyze your health reports, prescriptions, and notes. Get clear summaries, medication details, and specialist suggestions powered by AI.
        </p>
      </div>

      <Card className="w-full max-w-2xl shadow-lg">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="font-headline">Analyze Your Health Text</CardTitle>
            <CardDescription>
              Paste your health-related text below and click analyze to get started.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="e.g., 'Take Paracetamol 500mg twice a day for fever. Patient complains of chest pain...'"
              className="min-h-[150px] text-base"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading || !inputText}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze Text'
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      {results && <HealthResults results={results} />}

    </main>
  );
}
