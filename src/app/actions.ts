'use server';

import { generateProfessionalBio } from '@/ai/flows/generate-professional-bio';
import { z } from 'zod';

const schema = z.object({
  resumeContent: z.string().min(50, { message: 'Please provide at least 50 characters of resume content.' }),
});

type FormState = {
  bio?: string;
  error?: string;
  fieldErrors?: {
    resumeContent?: string[];
  }
};

export async function generateBioAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    resumeContent: formData.get('resumeContent'),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateProfessionalBio({ resumeContent: validatedFields.data.resumeContent });
    return { bio: result.bio };
  } catch (error) {
    console.error(error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
