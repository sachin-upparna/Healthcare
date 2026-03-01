'use client';

import type { AnalysisResult } from '@/app/actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Pill, Stethoscope, AlertCircle, CheckCircle2 } from 'lucide-react';

interface HealthResultsProps {
  results: AnalysisResult;
}

export function HealthResults({ results }: HealthResultsProps) {
  const { medications, summary, suggestedSpecialty } = results;

  const hasMedications = medications && medications.length > 0;
  const hasSummary = summary && summary.trim() !== '' && summary.trim().toLowerCase() !== 'n/a';
  const hasSpecialty = suggestedSpecialty && suggestedSpecialty.trim() !== '' && suggestedSpecialty.trim().toLowerCase() !== 'n/a';
  const hasResults = hasMedications || hasSummary || hasSpecialty;

  if (!hasResults) {
    return (
      <Card className="w-full max-w-3xl mt-12 glass-card border-none rounded-3xl overflow-hidden">
        <CardHeader className="text-center p-12">
          <AlertCircle className="w-12 h-12 text-accent mx-auto mb-4" />
          <CardTitle className="text-2xl font-black">No Details Found</CardTitle>
          <p className="text-muted-foreground mt-2">We couldn't extract specific health data. Please ensure the photo is clear and contains medical text.</p>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-3xl mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-primary rounded-lg">
          <CheckCircle2 className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-black tracking-tight">Analysis Complete</h2>
      </div>

      <Accordion type="multiple" defaultValue={['summary', 'medications', 'specialty']} className="w-full space-y-4">
        {hasSummary && (
          <AccordionItem value="summary" className="glass-card border-none rounded-2xl px-6 mb-4">
            <AccordionTrigger className="text-xl font-bold py-6 hover:no-underline">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                Plain-English Summary
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-8 pt-2">
              <div className="text-lg text-muted-foreground leading-relaxed bg-white/40 p-6 rounded-2xl border border-white/50">
                {summary}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {hasMedications && (
          <AccordionItem value="medications" className="glass-card border-none rounded-2xl px-6 mb-4">
            <AccordionTrigger className="text-xl font-bold py-6 hover:no-underline">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Pill className="h-6 w-6 text-accent" />
                </div>
                Medications Found
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-8 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {medications.map((med, index) => (
                  <Card key={index} className="bg-white/50 border-white/50 border shadow-sm rounded-2xl overflow-hidden">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-2xl font-black text-primary">{med.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between gap-2 p-3 bg-primary/5 rounded-xl">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary/60">Dose</span>
                        <span className="font-bold text-primary">{med.dose}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 p-3 bg-accent/5 rounded-xl">
                        <span className="text-xs font-bold uppercase tracking-widest text-accent/60">Timing</span>
                        <span className="font-bold text-accent">{med.timing}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {hasSpecialty && (
          <AccordionItem value="specialty" className="glass-card border-none rounded-2xl px-6">
            <AccordionTrigger className="text-xl font-bold py-6 hover:no-underline">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <Stethoscope className="h-6 w-6 text-primary" />
                </div>
                Suggested Specialist
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-8 pt-2">
              <div className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-white/50 text-center">
                <p className="text-muted-foreground mb-4 font-medium">For your reported symptoms, consider visiting a:</p>
                <Badge className="px-8 py-3 bg-primary text-white text-2xl font-black rounded-2xl shadow-xl shadow-primary/20">
                  {suggestedSpecialty}
                </Badge>
              </div>
            </AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  );
}