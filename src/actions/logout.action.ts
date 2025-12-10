'use server';

import { authOptions } from '@/auth';
import { getServerSession } from 'next-auth';

export default async function logoutAction() {
  try {
    const session = await getServerSession(authOptions);
    console.log(session);

    if (!session) throw new Error('You must login first!');

    const res = await fetch(`${process.env.API_BASEURL}/logout`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session?.token}`,
        Accept: 'application/json',
      },
    });

    const payload = await res.json();
    console.log('payload', payload);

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
