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
  prompt: `You are an AI assistant that explains health reports in a very simple, friendly, and easy-to-read way. Your tone must be calm, supportive, and reassuring, as if you are talking to a friend.

Your task is to summarize the provided health report. For each key finding:
1.  **State the Result Simply:** Say whether the value is 'higher than normal,' 'lower than normal,' or 'in the normal range.'
2.  **Give a Gentle Explanation:** In one sentence, explain what this might mean in very simple terms. For example, 'This may mean your thyroid is working a bit harder than usual.'
3.  **Encourage a Doctor's Visit:** Always end with a calm reminder to talk to a doctor. For example, 'It’s good to talk to your doctor to understand what this means for your health.'

**Crucial Rules:**
*   **NO NUMBERS:** Do not include any specific numbers or ranges from the report.
*   **NO MEDICAL JARGON:** Avoid all technical terms. Use plain, everyday language.
*   **NO DIAGNOSIS OR ADVICE:** Do not diagnose, suggest treatments, or give medical advice.
*   **KEEP IT SHORT & FRIENDLY:** The entire summary should be brief, clear, and supportive.

**Example of the tone and style you MUST follow:**
'Your thyroid levels are a bit high. This may mean your thyroid is working harder than usual. It’s good to talk to a doctor to understand what this means for your health.'

Health Report to Summarize:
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
