'use client';

import type { AnalysisResult } from '@/app/actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Pill, Stethoscope } from 'lucide-react';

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
      <Card className="w-full max-w-2xl mt-8">
        <CardHeader>
          <CardTitle>No Information Extracted</CardTitle>
        </CardHeader>
        <CardContent>
          <p>We couldn't find any specific information to extract from the text you provided. Please try again with a different text.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-2xl mt-8 animate-in fade-in duration-500">
      <Accordion type="multiple" defaultValue={['medications', 'summary', 'specialty'].filter(v => {
        if (v === 'medications') return hasMedications;
        if (v === 'summary') return hasSummary;
        if (v === 'specialty') return hasSpecialty;
        return false;
      })} className="w-full">
        {hasMedications && (
          <AccordionItem value="medications">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-3">
                <Pill className="h-6 w-6 text-primary" />
                Medication Details
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-4">
                {medications.map((med, index) => (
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
                  </Card>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {hasSummary && (
          <AccordionItem value="summary">
            <AccordionTrigger className="text-lg font-semibold">
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-primary" />
                Report Summary
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 text-base text-muted-foreground leading-relaxed">
              {summary}
            </AccordionContent>
          </AccordionItem>
        )}

        {hasSpecialty && (
          <AccordionItem value="specialty">
            <AccordionTrigger className="text-lg font-semibold">
               <div className="flex items-center gap-3">
                <Stethoscope className="h-6 w-6 text-primary" />
                Doctor Suggestion
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 text-base text-muted-foreground leading-relaxed">
              Based on the information provided, you might consider consulting with a <Badge className="bg-accent/80 text-accent-foreground text-base font-medium">{suggestedSpecialty}</Badge>.
            </AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </div>
  );
}
