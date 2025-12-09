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
  prompt: `You are a helpful assistant that summarizes health reports for users.

  Please provide a simple, easy-to-understand summary of the following health report values and observations, avoiding any medical jargon or advice. Focus on extracting key information.

  Health Report:
  {{inputText}}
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
