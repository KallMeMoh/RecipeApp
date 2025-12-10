'use server';

export default async function getAllRecipes(query?: string, category?: string) {
  try {
    let endpoint = `${process.env.API_BASEURL}/recipes`;
    if (query && category) {
      endpoint += `?title=${query}&category=${category}`;
    } else if (query) {
      endpoint += `?title=${query}`;
    } else if (category) {
      endpoint += `?category=${category}`;
    }
    const recipeRes = await fetch(endpoint, {
      headers: {
        Accept: 'application/json',
      },
    });

    if (!recipeRes.ok) throw new Error('Server unreachable');

    const payload = await recipeRes.json();
    console.log(payload);
    return {
      payload,
      error: null,
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        payload: null,
        error: error.message,
      };
    } else {
      return {
        payload: null,
        error: 'Internal server error',
      };
    }
  }
}
