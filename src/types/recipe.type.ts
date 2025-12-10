import { CategoryObj } from './category.type';

export interface RecipeObj {
  id: number;
  title: string;
  description: string;
  cooking_time: number;
  prep_time: number;
  category_id: number;
  category_name: string;
  category: CategoryObj;
  image_path: string;

  ingrediants: IngrediantObj[];
  steps: StepObj[];

  created_at: string;
  updated_at: string;
}

export interface IngrediantObj {
  id: number;
  recipe_id: number;
  name: string;
  unit: string;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface StepObj {
  id: number;
  recipe_id: number;
  step_number: number;
  description: string;
  created_at: string;
  updated_at: string;
}
