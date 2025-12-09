import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-doctor-specialty.ts';
import '@/ai/flows/parse-medication-details.ts';
import '@/ai/flows/summarize-health-reports.ts';
import '@/ai/flows/extract-text-from-image.ts';
