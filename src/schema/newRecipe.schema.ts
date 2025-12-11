import { z } from 'zod';

export const recipeSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  cooking_time: z.string().min(1, 'Cooking time is required'),
  prep_time: z.string().min(1, 'Prep time is required'),
  category_name: z.string().min(1, 'Category is required'),
  unit: z.string().min(1, 'Unit is required'),
  image: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'Image is required')
    .refine((file) => file.size <= 5000000, 'Image must be less than 5MB')
    .refine(
      (file) =>
        ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(
          file.type
        ),
      'Only .jpg, .jpeg, .png and .webp formats are supported'
    ),
  ingredients: z
    .array(
      z.object({
        name: z.string().min(1, 'Ingredient name is required'),
        quantity: z.string().min(1, 'Quantity is required'),
      })
    )
    .min(1, 'At least one ingredient is required'),
  steps: z
    .array(
      z.object({
        description: z.string().min(1, 'Step description is required'),
      })
    )
    .min(1, 'At least one step is required'),
});

export type RecipeSchemaType = z.infer<typeof recipeSchema>;
