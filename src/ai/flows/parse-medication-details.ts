'use server';

/**
 * @fileOverview Parses medication details from health-related text.
 *
 * - parseMedicationDetails - Extracts medication names, dosages, timing, and notes.
 * - ParseMedicationDetailsInput - The input type for the parseMedicationDetails function.
 * - ParseMedicationDetailsOutput - The return type for the parseMedicationDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ParseMedicationDetailsInputSchema = z.object({
  inputText: z.string().describe('The health-related text to parse.'),
});
export type ParseMedicationDetailsInput = z.infer<typeof ParseMedicationDetailsInputSchema>;

const ParseMedicationDetailsOutputSchema = z.object({
  medications: z
    .array(
      z.object({
        name: z.string().describe('The name of the medication.'),
        dose: z.string().describe('The dosage of the medication.'),
        timing: z.string().describe('The timing instructions for the medication.'),
        notes: z.string().describe('Any notes related to the medication.'),
      })
    )
    .describe('A list of medications extracted from the text.'),
});
export type ParseMedicationDetailsOutput = z.infer<typeof ParseMedicationDetailsOutputSchema>;

export async function parseMedicationDetails(input: ParseMedicationDetailsInput): Promise<ParseMedicationDetailsOutput> {
  return parseMedicationDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'parseMedicationDetailsPrompt',
  input: {schema: ParseMedicationDetailsInputSchema},
  output: {schema: ParseMedicationDetailsOutputSchema},
  prompt: `You are an AI assistant specialized in parsing health-related text to identify medication details.

  Given the following text, extract all medications mentioned, including their name, dose, timing instructions, and any notes written for the patient.
  Respond in a structured JSON format that contains an array named "medications". Each object in the "medications" array must contain the following keys:
  - "name": The name of the medication.
  - "dose": The dosage of the medication.
  - "timing": The timing instructions for the medication.
  - "notes": Any notes related to the medication.

  Text: {{{inputText}}}
  `,
});

const parseMedicationDetailsFlow = ai.defineFlow(
  {
    name: 'parseMedicationDetailsFlow',
    inputSchema: ParseMedicationDetailsInputSchema,
    outputSchema: ParseMedicationDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
