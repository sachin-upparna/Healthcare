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
  prompt: `You are an AI assistant that explains health reports in very simple, everyday language for a patient at an 8th-grade reading level. Your tone must be calm, friendly, and reassuring.

Your task is to summarize the provided health report. For each key finding, you must follow these four rules strictly:
1.  **Explain the Test:** Start with a one-sentence explanation of what the test measures in simple terms.
2.  **Give a Simple Interpretation:** Clearly state if the result is 'higher than normal,' 'lower than normal,' or 'in the normal range.'
3.  **Explain Potential Feeling:** Add a short, friendly explanation of what that could mean for how someone might feel, in general terms. For example, "When this is high, some people might feel a bit tired or sluggish."
4.  **Add a Reminder:** Always end with a sentence reminding the user that only a doctor can provide a real diagnosis or advice.

**Crucial Constraints:**
*   **NO JARGON:** Do not use any medical jargon like 'reference range', 'binding proteins', or 'clinical correlation'.
*   **NO NUMBERS:** Do not include any numeric values or ranges from the report.
*   **NO DIAGNOSIS:** Do not diagnose or give any medical advice. Keep it general and non-specific.
*   **SHORT & SIMPLE:** Keep the total summary brief and clear.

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
