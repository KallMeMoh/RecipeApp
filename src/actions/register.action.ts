'use server';
import { RegisterSchemaType } from '@/schema/register.schema';

export default async function signUp(fields: RegisterSchemaType) {
  try {
    const res = await fetch(`${process.env.API_BASEURL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(fields),
    });

    const payload = await res.json();

    if (!payload.status) throw new Error(payload.message);

    return {
      payload,
      error: null,
    };
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        payload: null,
        error: e.message,
      };
    } else {
      console.error('Unexpected error: ', e);
      return {
        payload: null,
        error: 'An unexpected error occurred. Please try again.',
      };
    }
  }
}
