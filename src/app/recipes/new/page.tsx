'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, ChevronUp, ChevronDown, Plus } from 'lucide-react';
import { recipeSchema, RecipeSchemaType } from '@/schema/newRecipe.schema';
import { publishRecipe } from '@/actions/publishRecipe.action';
import { toast } from 'sonner';

export default function RecipeForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '' }]);
  const [steps, setSteps] = useState([{ description: '' }]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<RecipeSchemaType>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      ingredients: [{ name: '', quantity: '' }],
      steps: [{ description: '' }],
    },
  });

  useEffect(() => {
    setValue('ingredients', ingredients, { shouldValidate: true });
  }, [ingredients, setValue]);

  useEffect(() => {
    setValue('steps', steps, { shouldValidate: true });
  }, [steps, setValue]);

  const addIngredient = () => {
    setIngredients([...ingredients, { name: '', quantity: '' }]);
  };

  const removeIngredient = (index: number) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  const updateIngredient = (
    index: number,
    field: 'name' | 'quantity',
    value: string
  ) => {
    const newIngredients = [...ingredients];
    newIngredients[index][field] = value;
    setIngredients(newIngredients);
  };

  const moveIngredient = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= ingredients.length) return;
    const newIngredients = [...ingredients];
    [newIngredients[index], newIngredients[newIndex]] = [
      newIngredients[newIndex],
      newIngredients[index],
    ];
    setIngredients(newIngredients);
  };

  const addStep = () => {
    setSteps([...steps, { description: '' }]);
  };

  const removeStep = (index: number) => {
    if (steps.length > 1) {
      setSteps(steps.filter((_, i) => i !== index));
    }
  };

  const updateStep = (index: number, value: string) => {
    const newSteps = [...steps];
    newSteps[index].description = value;
    setSteps(newSteps);
  };

  const moveStep = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= steps.length) return;
    const newSteps = [...steps];
    [newSteps[index], newSteps[newIndex]] = [
      newSteps[newIndex],
      newSteps[index],
    ];
    setSteps(newSteps);
  };

  const onSubmit = async (data: RecipeSchemaType) => {
    console.log('submitting');
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('image', data.image);
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('cooking_time', data.cooking_time);
      formData.append('prep_time', data.prep_time);
      formData.append('category_name', data.category_name);
      formData.append('unit', data.unit);

      const ingredientsWithFormat = data.ingredients.map((ing) => ({
        name: ing.name,
        quantity: ing.quantity,
      }));

      const stepsWithNumber = data.steps.map((step, index) => ({
        description: step.description,
        step_number: index + 1,
      }));

      formData.append('ingredients', JSON.stringify(ingredientsWithFormat));
      formData.append('steps', JSON.stringify(stepsWithNumber));

      const result = await publishRecipe(formData);
      console.log('hi');

      if (result.success) {
        toast.success('Recipe created successfully!', {
          position: 'top-center',
          duration: 2000,
        });
      } else {
        toast.error(`Error: ${result.error}`, {
          position: 'top-center',
          duration: 2000,
        });
      }
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('An error occurred', {
        position: 'top-center',
        duration: 2000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-16 bg-secondary w-full min-h-screen flex items-center justify-center">
      <div className="p-10 bg-white rounded-xl shadow-md">
        <h1 className="font-bold text-center text-3xl mb-8">Publish Recipe</h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-3xl mx-auto p-6 space-y-4"
        >
          <div className="space-y-4 grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-2 gap-x-6">
            <div className="space-y-4 lg:row-span-2">
              <h2 className="text-2xl font-bold">Recipe Information</h2>

              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <Input {...register('title')} placeholder="Recipe title" />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <Input
                  {...register('description')}
                  placeholder="Recipe description"
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Cooking Time
                  </label>
                  <Input
                    {...register('cooking_time')}
                    placeholder="e.g., 30"
                    type="number"
                  />
                  {errors.cooking_time && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.cooking_time.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Prep Time
                  </label>
                  <Input
                    {...register('prep_time')}
                    placeholder="e.g., 15"
                    type="number"
                  />
                  {errors.prep_time && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.prep_time.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Category
                  </label>
                  <Input
                    {...register('category_name')}
                    placeholder="e.g., Breakfast"
                  />
                  {errors.category_name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.category_name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Unit</label>
                  <Input {...register('unit')} placeholder="e.g., grams" />
                  {errors.unit && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.unit.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Recipe Image
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setValue('image', file);
                  }}
                />
                {errors.image && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.image.message}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-4 overflow-y-auto min-h-0">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Ingredients</h2>
                <Button type="button" onClick={addIngredient} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Ingredient
                </Button>
              </div>

              <div className="space-y-2">
                {ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="flex-1 grid grid-cols-2 gap-2">
                      <div>
                        <Input
                          value={ingredient.name}
                          onChange={(e) =>
                            updateIngredient(index, 'name', e.target.value)
                          }
                          placeholder="Ingredient name"
                        />
                      </div>
                      <div>
                        <Input
                          value={ingredient.quantity}
                          onChange={(e) =>
                            updateIngredient(index, 'quantity', e.target.value)
                          }
                          placeholder="Quantity"
                        />
                      </div>
                    </div>

                    <div className="flex gap-1">
                      <Button
                        type="button"
                        onClick={() => moveIngredient(index, 'up')}
                        disabled={index === 0}
                        size="icon"
                        variant="outline"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        onClick={() => moveIngredient(index, 'down')}
                        disabled={index === ingredients.length - 1}
                        size="icon"
                        variant="outline"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        onClick={() => removeIngredient(index)}
                        disabled={ingredients.length === 1}
                        size="icon"
                        variant="destructive"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              {errors.ingredients && (
                <p className="text-red-500 text-sm">
                  {errors.ingredients.message}
                </p>
              )}
            </div>

            <div className="space-y-4 overflow-y-auto min-h-0">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Steps</h2>
                <Button type="button" onClick={addStep} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Step
                </Button>
              </div>

              <div className="space-y-2">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="hrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>

                    <Input
                      value={step.description}
                      onChange={(e) => updateStep(index, e.target.value)}
                      placeholder={`Step ${index + 1}`}
                      className="flex-1"
                    />

                    <div className="flex gap-1">
                      <Button
                        type="button"
                        onClick={() => moveStep(index, 'up')}
                        disabled={index === 0}
                        size="icon"
                        variant="outline"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        onClick={() => moveStep(index, 'down')}
                        disabled={index === steps.length - 1}
                        size="icon"
                        variant="outline"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        onClick={() => removeStep(index)}
                        disabled={steps.length === 1}
                        size="icon"
                        variant="destructive"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              {errors.steps && (
                <p className="text-red-500 text-sm">{errors.steps.message}</p>
              )}
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
            size="lg"
          >
            {isSubmitting ? 'Creating Recipe...' : 'Create Recipe'}
          </Button>
        </form>
      </div>
    </main>
  );
}
