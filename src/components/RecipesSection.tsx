'use client';
import getAllRecipes from '@/actions/getAllRecipes.action';
import { RecipeObj } from '@/types/recipe.type';
import React, { useEffect, useState } from 'react';
import { useDebounce } from 'use-debounce';
import { InputGroup, InputGroupAddon, InputGroupInput } from './ui/input-group';
import { SearchIcon } from 'lucide-react';
import { CategoryObj } from '@/types/category.type';
import { toast } from 'sonner';
import getAllCategories from '@/actions/getAllCategories.action';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import RecipeCard from './RecipeCard';

const RecipesSection = ({
  recipes: SSRecipes,
  categories: SSCategories,
}: {
  recipes?: RecipeObj[];
  categories?: CategoryObj[];
}) => {
  const [query, setQuery] = useState('');
  const [debouncedSearch] = useDebounce(query, 500);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [recipes, setRecipes] = useState<RecipeObj[] | undefined>(SSRecipes);
  const [categories, setCategories] = useState<CategoryObj[] | undefined>(
    SSCategories
  );
  const [categoryId, setCategoryId] = useState(-1);
  console.log(debouncedSearch, categoryId);

  useEffect(() => {
    (async () => {
      if (!categories) {
        const { payload, error } = await getAllCategories();

        if (error) {
          toast.error(error, {
            duration: 2000,
            position: 'bottom-right',
          });
        } else {
          setCategories(payload);
        }
      }

      if (!recipes) {
        const { payload, error } = await getAllRecipes(
          debouncedSearch,
          categories && categoryId ? categories[categoryId].name : undefined
        );

        if (error) {
          setIsLoading(false);
          setError(error);
        } else {
          setRecipes(payload);
          console.log(payload);
        }
      }
      setIsLoading(false);
    })();
  }, [categories, debouncedSearch]);

  if (error) {
    return <section>hello world</section>;
  } else {
    return (
      <section>
        <div className="p-6">
          <div className="flex justify-between">
            <div className="w-1/2">
              <InputGroup>
                <InputGroupInput
                  placeholder="Search..."
                  onChange={(e) => setQuery(e.target.value)}
                />
                <InputGroupAddon>
                  <SearchIcon />
                </InputGroupAddon>
              </InputGroup>
            </div>
            <div className="w-1/5">
              <Select onValueChange={(value) => setCategoryId(Number(value))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Categories</SelectLabel>
                    {categories?.map((category, i) => (
                      <SelectItem key={`${category.id}`} value={`${i}`}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
          {isLoading ? (
            <div className="flex h-[40vh] items-center justify-center">
              <div className="loader"></div>
            </div>
          ) : (
            <div className="flex">
              {recipes ? (
                recipes.map((recipe) => (
                  <RecipeCard key={Number(recipe.id)} recipe={recipe} />
                ))
              ) : (
                <span></span>
              )}
            </div>
          )}
        </div>
      </section>
    );
  }
};

export default RecipesSection;
