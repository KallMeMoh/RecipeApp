import { RecipeObj } from '@/types/recipe.type';
import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import Link from 'next/link';
import Image from 'next/image';

const RecipeCard = ({ recipe }: { recipe: RecipeObj }) => {
  return (
    <div className="w-1/2 md:w-1/3 xl:w-1/4">
      <div className="p-2 lg:p-4">
        <Card className="gap-1 p-2">
          <Link href={`/recipes/${recipe.id}`}>
            <CardHeader className="px-2! pt-2">
              <CardTitle>
                <Image
                  src={`https://laravel-recpiesapi-production-c64b.up.railway.app/storage/${recipe.image_path}`}
                  alt="Recipe Image"
                  width={200}
                  height={200}
                  className="w-full rounded-lg"
                />
              </CardTitle>
              <CardDescription className="text-primary text-sm lg:text-lg flex flex-col">
                <span className="font-semibold text-gray-500">
                  {recipe.category_name || 'Uncategorized'}
                </span>
                <span className="font-bold">{recipe.title}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="px-2!">
              <p className="line-clamp-3 text-sm lg:text-lg">
                {recipe.description}
              </p>
            </CardContent>
            <CardFooter className="px-2!">
              <div className="flex flex-col lg:flex-row justify-between w-full">
                <span className="text-sm lg:text-lg">
                  <i className="fas fa-bowl-rice"></i>{' '}
                  {`Prep: ${recipe.prep_time} min`}
                </span>
                <span className="text-sm lg:text-lg">
                  <i className="fas fa-stopwatch text-primary"></i>{' '}
                  {`Cook: ${recipe.cooking_time} min`}
                </span>
              </div>
            </CardFooter>
          </Link>
        </Card>
      </div>
    </div>
  );
};

export default RecipeCard;
