'use server';

export default async function getAllCategories() {
  try {
    const recipeRes = await fetch(`${process.env.API_BASEURL}/categories`, {
      headers: {
        Accept: 'application/json',
      },
    });

    const payload = await recipeRes.json();
    console.log(payload);

    if (!payload.success) throw new Error(payload.message);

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
