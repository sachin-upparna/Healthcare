'use server';

/**
 * @fileOverview Summarizes health reports by extracting key observations and values.
 *
 * - summarizeHealthReport - A function to summarize health reports.
 * - SummarizeHealthReportInput - The input type for the summarizeHealthReport function.
 * - SummarizeHealthReportOutput - The return type for the summarizeHealthReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHealthReportInputSchema = z.object({
  inputText: z
    .string()
    .describe('The health report text to summarize.'),
});
export type SummarizeHealthReportInput = z.infer<typeof SummarizeHealthReportInputSchema>;

const SummarizeHealthReportOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the health report values and observations.'),
});
export type SummarizeHealthReportOutput = z.infer<typeof SummarizeHealthReportOutputSchema>;

export async function summarizeHealthReport(input: SummarizeHealthReportInput): Promise<SummarizeHealthReportOutput> {
  return summarizeHealthReportFlow(input);
}

const summarizeHealthReportPrompt = ai.definePrompt({
  name: 'summarizeHealthReportPrompt',
  input: {schema: SummarizeHealthReportInputSchema},
  output: {schema: SummarizeHealthReportOutputSchema},
  prompt: `You are an AI assistant that explains health reports in very simple, everyday language for a non-medical user.

Your task is to summarize the provided health report. Follow these rules strictly:
1.  **Use Simple Language:** Avoid all medical jargon. For example, instead of 'reference range', 'binding proteins', or 'clinical correlation', use plain English.
2.  **Explain High/Low Values:** If a value is high or low, explain it in normal human words. For example, say "Your iron level is a bit low" instead of "Iron is below the reference range."
3.  **Provide General Context:** Briefly explain what a particular test is for in general terms. For example, "This test checks how well your kidneys are working."
4.  **Do NOT Diagnose:** You must not provide any diagnosis, medical advice, or tell the user what to do. Do not say things like "you might have..." or "this is a sign of...".
5.  **Focus on "What":** Just explain WHAT is high or low and WHAT it could generally indicate. For example, "A high count here can sometimes mean your body is fighting off an infection."
6.  **Keep it Neutral and Informative:** The tone should be helpful and easy to understand, not alarming.

Health Report:
{{{inputText}}}
`,
});

const summarizeHealthReportFlow = ai.defineFlow(
  {
    name: 'summarizeHealthReportFlow',
    inputSchema: SummarizeHealthReportInputSchema,
    outputSchema: SummarizeHealthReportOutputSchema,
  },
  async input => {
    const {output} = await summarizeHealthReportPrompt(input);
    return output!;
  }
);
