import RecipesSection from '@/components/RecipesSection';
import { CategoryObj } from '@/types/category.type';
import { RecipeObj } from '@/types/recipe.type';
import React from 'react';

const RecipesPage = async () => {
  const [recipesRes, categoryRes] = await Promise.all([
    fetch(`${process.env.API_BASEURL}/recipes`, {
      headers: {
        Accept: 'application/json',
      },
    }),
    fetch(`${process.env.API_BASEURL}/categories`, {
      headers: {
        Accept: 'application/json',
      },
    }),
  ]);

  const [recipes, categories]: [RecipeObj[], CategoryObj[]] = await Promise.all(
    [recipesRes.json(), categoryRes.json()]
  );

  categories.unshift({
    id: -1,
    name: '',
    slug: '',
    created_at: '',
    updated_at: '',
  });

  return (
    <div className="pt-16 bg-secondary w-full min-h-screen">
      <div className="w-full lg:w-[80%] mx-auto p-2 md:p-4">
        <div className="flex flex-col">
          <main className="flex flex-col items-center justify-center h-[30vh] md:h-[35vh]">
            <h1 className="text-3xl md:text-6xl text-primary text-center font-bold mb-4 p-4">
              Explore our simple, healthy recipes
            </h1>
            <div className="mb-14 text-center">
              <p className="text-lg text-gray-500 max-w-150">
                Discover eight quick, whole-food recipes that fit real-life
                schedules and taste amazing. Use the search bar to find a recipe
                by name or simply scroll the list and let something delicious
                catch your eye.
              </p>
            </div>
          </main>
          <RecipesSection recipes={recipes} categories={categories} />
        </div>
      </div>
    </div>
  );
};

export default RecipesPage;
