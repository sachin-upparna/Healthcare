'use server';

import { extractTextFromImage } from '@/ai/flows/extract-text-from-image';
import { parseMedicationDetails } from '@/ai/flows/parse-medication-details';
import { summarizeHealthReport } from '@/ai/flows/summarize-health-reports';
import { suggestDoctorSpecialty } from '@/ai/flows/suggest-doctor-specialty';
import type { ParseMedicationDetailsOutput } from '@/ai/flows/parse-medication-details';
import type { SummarizeHealthReportOutput } from '@/ai/flows/summarize-health-reports';
import type { SuggestDoctorSpecialtyOutput } from '@/ai/flows/suggest-doctor-specialty';

export interface AnalysisResult extends
  Partial<ParseMedicationDetailsOutput>,
  Partial<SummarizeHealthReportOutput>,
  Partial<SuggestDoctorSpecialtyOutput> {}

export async function analyzeImage(imageDataUri: string): Promise<{ result?: AnalysisResult; error?: string }> {
  if (!imageDataUri) {
    return { error: 'Please provide an image to analyze.' };
  }

  try {
    const ocrResult = await extractTextFromImage({ imageDataUri });
    const inputText = ocrResult.extractedText;
    
    if (!inputText || inputText.trim().length < 10) {
        return { error: 'Could not extract enough text from the image to analyze. Please try a clearer picture.' };
    }

    // For report summary, we call all three, but for other flows we might only call one.
    // This function is now primarily for the Report Summary flow.
    const [medicationResult, summaryResult, specialtyResult] = await Promise.allSettled([
      parseMedicationDetails({ inputText }),
      summarizeHealthReport({ inputText }),
      suggestDoctorSpecialty({ inputText }),
    ]);

    const result: AnalysisResult = {};

    if (medicationResult.status === 'fulfilled') {
      result.medications = medicationResult.value.medications;
    }
    if (summaryResult.status === 'fulfilled') {
      result.summary = summaryResult.value.summary;
    }
    if (specialtyResult.status === 'fulfilled') {
      result.suggestedSpecialty = specialtyResult.value.suggestedSpecialty;
    }
    
    if (Object.keys(result).length === 0) {
        console.error("Medication Error:", medicationResult.status === 'rejected' ? medicationResult.reason : 'N/A');
        console.error("Summary Error:", summaryResult.status === 'rejected' ? summaryResult.reason : 'N/A');
        console.error("Specialty Error:", specialtyResult.status === 'rejected' ? specialtyResult.reason : 'N/A');
        throw new Error("All AI analyses failed.");
    }

    return { result };

  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred during analysis. Please try again.' };
  }
}

export async function analyzeTextForMedication(imageDataUri: string): Promise<{ result?: ParseMedicationDetailsOutput; error?: string }> {
  if (!imageDataUri) {
    return { error: 'Please provide an image to analyze.' };
  }
  
  try {
    const ocrResult = await extractTextFromImage({ imageDataUri });
    const inputText = ocrResult.extractedText;

    if (!inputText || inputText.trim().length < 5) {
        return { error: 'Could not extract enough text from the image. Please try a clearer picture.' };
    }

    const result = await parseMedicationDetails({ inputText });
    return { result };

  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred during analysis. Please try again.' };
  }
}
