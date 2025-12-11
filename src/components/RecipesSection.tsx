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
import { Button } from './ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from './ui/empty';
import Link from 'next/link';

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

  useEffect(() => {
    (async () => {
      if (!categories) {
        const { payload, error } = await getAllCategories();

        if (error) {
          toast.error(error, {
            duration: 2000,
            position: 'top-center',
          });
        } else {
          setCategories(payload);
        }
      }

      if (!recipes) {
        const { payload, error } = await getAllRecipes();

        if (error) {
          setIsLoading(false);
          setError(error);
        } else {
          setRecipes(payload);
        }
      }
      setIsLoading(false);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const { payload, error } = await getAllRecipes(
        debouncedSearch,
        categories && categoryId !== -1
          ? categories[categoryId]?.name
          : undefined
      );

      if (error) {
        setError(error);
      } else {
        setRecipes(payload);
        console.log(payload);
      }
      setIsLoading(false);

      setIsLoading(false);
    })();
  }, [categories, debouncedSearch, categoryId]);

  if (error) {
    return (
      <section>
        <div className="p-6">
          <div className="flex items-center justify-center h-[50vh]">
            <div>
              <i className="fas fa-triangle-exclamation"></i>
            </div>
            <div>{error}</div>
          </div>
        </div>
      </section>
    );
  } else {
    return (
      <section>
        <div className="p-6">
          <div className="flex justify-between mb-4">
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
                        {i === 0 ? 'All' : category.name}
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
            <div className="flex min-h-[50vh] flex-wrap">
              {recipes && recipes.length > 0 ? (
                recipes.map((recipe) => (
                  <RecipeCard key={String(recipe.id)} recipe={recipe} />
                ))
              ) : (
                <div className="flex items-center justify-center h-full w-full">
                  <Empty>
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <i className="fas fa-carrot"></i>
                      </EmptyMedia>
                      <EmptyTitle>No Recipes Yet</EmptyTitle>
                      <EmptyDescription>
                        You haven&apos;t created any recipes yet. Get started by
                        creating your first recipe.
                      </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                      <div className="flex">
                        <Link href="/recipes/new">
                          <Button>Create Recipe</Button>
                        </Link>
                      </div>
                    </EmptyContent>
                  </Empty>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    );
  }
};

export default RecipesSection;
