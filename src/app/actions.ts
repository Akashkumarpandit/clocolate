"use server";

import { enhanceChocolateDescription } from '@/ai/flows/enhance-chocolate-description';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(1, 'Product name is required.'),
  description: z.string().min(1, 'Description is required.'),
  type: z.string().min(1, 'Chocolate type is required.'),
  ingredients: z.string().min(1, 'Ingredients are required.'),
});

export type FormState = {
  message: string;
  enhancedData: {
    enhancedTitle: string;
    promotionalMessage: string;
    enhancedDescription: string;
  } | null;
  errors?: {
    name?: string[];
    description?: string[];
    type?: string[];
    ingredients?: string[];
  }
}

export async function enhanceProductDescriptionAction(
  prevState: FormState, 
  formData: FormData
): Promise<FormState> {
  
  const validatedFields = formSchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description'),
    type: formData.get('type'),
    ingredients: formData.get('ingredients'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please fill all required fields.',
      enhancedData: null,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const enhancedData = await enhanceChocolateDescription(validatedFields.data);
    return { message: 'Description enhanced successfully!', enhancedData };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred while enhancing the description.', enhancedData: null };
  }
}
