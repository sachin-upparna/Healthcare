'use server';

/**
 * @fileOverview Extracts text from an image using a multimodal AI model.
 *
 * - extractTextFromImage - A function that handles the image-to-text extraction process.
 * - ExtractTextFromImageInput - The input type for the extractTextFromImage function.
 * - ExtractTextFromImageOutput - The return type for the extractTextFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractTextFromImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractTextFromImageInput = z.infer<typeof ExtractTextFromImageInputSchema>;

const ExtractTextFromImageOutputSchema = z.object({
  extractedText: z.string().describe('The text extracted from the image.'),
});
export type ExtractTextFromImageOutput = z.infer<typeof ExtractTextFromImageOutputSchema>;


export async function extractTextFromImage(input: ExtractTextFromImageInput): Promise<ExtractTextFromImageOutput> {
    return extractTextFromImageFlow(input);
}

const prompt = ai.definePrompt({
    name: 'extractTextFromImagePrompt',
    input: { schema: ExtractTextFromImageInputSchema },
    output: { schema: ExtractTextFromImageOutputSchema },
    prompt: `You are an AI assistant with Optical Character Recognition (OCR) capabilities. Your task is to accurately extract all text from the given image.

    Analyze the image provided and transcribe all visible text content into the 'extractedText' field.

    Image: {{media url=imageDataUri}}
    `,
});


const extractTextFromImageFlow = ai.defineFlow(
  {
    name: 'extractTextFromImageFlow',
    inputSchema: ExtractTextFromImageInputSchema,
    outputSchema: ExtractTextFromImageOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
