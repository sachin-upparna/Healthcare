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
  prompt: `You are an AI assistant that explains health reports in very simple, everyday language for a patient. Your tone should be friendly and reassuring.

Your task is to summarize the provided health report. Follow these rules strictly:
1.  **Use Simple, Friendly Language:** Avoid all medical jargon. For example, instead of 'elevated' or 'reference range', say 'a bit high' or 'the usual range'.
2.  **Explain High/Low Values Simply:** If a value is outside the usual range, explain it in plain English and briefly mention what that test is generally for. For example, instead of ‘T3 elevated at 217.4 ng/dL’, say ‘Your T3 level is a bit higher than the usual range. T3 is a hormone that helps control your body's metabolism.’
3.  **Do NOT Diagnose or Give Advice:** You must not provide any diagnosis, medical advice, or tell the user what to do. Do not say things like "you might have..." or "this is a sign of...".
4.  **Keep it Short and Clear:** The summary should be concise, around 3-4 lines long.
5.  **Focus on "What":** Just explain WHAT is high or low and briefly what that test is for in general terms. For example, "A high count here can sometimes mean your body is fighting something off."
6.  **Exclude Complex Details:** Do not mention complex factors like circadian rhythm, hormone-binding proteins, pregnancy, or steroid therapy.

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
