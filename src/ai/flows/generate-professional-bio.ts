'use server';

/**
 * @fileOverview An AI agent for generating a professional-sounding summary statement for the 'About Me' section of a resume website.
 *
 * - generateProfessionalBio - A function that generates a professional bio.
 * - GenerateProfessionalBioInput - The input type for the generateProfessionalBio function.
 * - GenerateProfessionalBioOutput - The return type for the generateProfessionalBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfessionalBioInputSchema = z.object({
  resumeContent: z
    .string()
    .describe('The resume/CV content to generate the professional bio from.'),
});
export type GenerateProfessionalBioInput = z.infer<
  typeof GenerateProfessionalBioInputSchema
>;

const GenerateProfessionalBioOutputSchema = z.object({
  bio: z
    .string()
    .describe(
      'A professional-sounding summary statement for the About Me section.'
    ),
});
export type GenerateProfessionalBioOutput = z.infer<
  typeof GenerateProfessionalBioOutputSchema
>;

export async function generateProfessionalBio(
  input: GenerateProfessionalBioInput
): Promise<GenerateProfessionalBioOutput> {
  return generateProfessionalBioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProfessionalBioPrompt',
  input: {schema: GenerateProfessionalBioInputSchema},
  output: {schema: GenerateProfessionalBioOutputSchema},
  prompt: `You are a professional resume writer. Generate a professional-sounding summary statement for the About Me section of a resume website, based on the following resume content. Do not use first-person references, such as \"I\" or \"me.\"\n\nResume Content: {{{resumeContent}}}`,
});

const generateProfessionalBioFlow = ai.defineFlow(
  {
    name: 'generateProfessionalBioFlow',
    inputSchema: GenerateProfessionalBioInputSchema,
    outputSchema: GenerateProfessionalBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
