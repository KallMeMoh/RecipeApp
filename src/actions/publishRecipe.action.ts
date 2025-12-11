'use server';

import { authOptions } from '@/auth';
import { getServerSession } from 'next-auth';

export async function publishRecipe(formData: FormData) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) throw new Error('You must login first!');

    const ingredients = formData.get('ingredients');
    const steps = formData.get('steps');

    const apiFormData = new FormData();

    apiFormData.append('image', formData.get('image') as File);
    apiFormData.append('title', formData.get('title') as string);
    apiFormData.append('description', formData.get('description') as string);
    apiFormData.append('cooking_time', formData.get('cooking_time') as string);
    apiFormData.append('prep_time', formData.get('prep_time') as string);
    apiFormData.append(
      'category_name',
      formData.get('category_name') as string
    );
    apiFormData.append('unit', formData.get('unit') as string);

    apiFormData.append('ingredients', ingredients as string);
    apiFormData.append('steps', steps as string);

    const response = await fetch(`${process.env.API_BASEURL}/recipes`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session?.token}`,
        Accept: 'application/json',
      },
      body: apiFormData,
    });

    const payload = await response.json();

    if (payload.status == false) {
      return {
        success: false,
        error: payload.message || 'Failed to create recipe',
      };
    }

    return { success: true, payload };
  } catch (error) {
    console.error('Error creating recipe:', error);
    return { success: false, error: 'An unexpected error occurred' };
  }
}
