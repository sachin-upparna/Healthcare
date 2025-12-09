'use server';

/**
 * @fileOverview Suggests a broad type of doctor or medical department based on symptoms mentioned in the input text.
 *
 * - suggestDoctorSpecialty - A function that handles the doctor specialty suggestion process.
 * - SuggestDoctorSpecialtyInput - The input type for the suggestDoctorSpecialty function.
 * - SuggestDoctorSpecialtyOutput - The return type for the suggestDoctorSpecialty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDoctorSpecialtyInputSchema = z.object({
  inputText: z.string().describe('The health-related text to analyze for symptoms.'),
});
export type SuggestDoctorSpecialtyInput = z.infer<typeof SuggestDoctorSpecialtyInputSchema>;

const SuggestDoctorSpecialtyOutputSchema = z.object({
  suggestedSpecialty: z
    .string()
    .describe(
      'The suggested broad type of doctor or medical department to consider visiting, based on the symptoms mentioned in the text.'
    ),
});
export type SuggestDoctorSpecialtyOutput = z.infer<typeof SuggestDoctorSpecialtyOutputSchema>;

export async function suggestDoctorSpecialty(input: SuggestDoctorSpecialtyInput): Promise<SuggestDoctorSpecialtyOutput> {
  return suggestDoctorSpecialtyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDoctorSpecialtyPrompt',
  input: {schema: SuggestDoctorSpecialtyInputSchema},
  output: {schema: SuggestDoctorSpecialtyOutputSchema},
  prompt: `Based on the following text, suggest a broad type of doctor or medical department the user should consider visiting. Do not offer any diagnosis or treatment. Only give one type of doctor.

Text: {{{inputText}}}`,
});

const suggestDoctorSpecialtyFlow = ai.defineFlow(
  {
    name: 'suggestDoctorSpecialtyFlow',
    inputSchema: SuggestDoctorSpecialtyInputSchema,
    outputSchema: SuggestDoctorSpecialtyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
