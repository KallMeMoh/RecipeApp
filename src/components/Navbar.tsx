'use client';
import Link from 'next/link';
import React from 'react';
import { Button } from './ui/button';
import logoutAction from '@/actions/logout.action';
import { signOut, useSession } from 'next-auth/react';

const Navbar = () => {
  const { data: session } = useSession();

  async function handleLogout() {
    const { payload } = await logoutAction();
    if (payload) signOut({ callbackUrl: '/' });
  }
  return (
    <section className="bg-secondary shadow-sm shadow-gray-300 fixed w-full z-9">
      <div className="w-full lg:w-[80%] mx-auto p-4 flex justify-between items-center">
        <div>
          <Link className="flex gap-2 items-center" href="/">
            <div>
              <i className="fa-solid fa-leaf text-primary text-2xl"></i>
            </div>
            <div className="font-bold text-primary text-1xl">
              Healthy Recipe App
            </div>
          </Link>
        </div>

        <div className="flex gap-4">
          {!session ? (
            <>
              <Link href="/login">
                <Button
                  className="cursor-pointer border-primary border"
                  variant="secondary"
                >
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="cursor-pointer">Signup</Button>
              </Link>
            </>
          ) : (
            <>
              <Button
                onClick={handleLogout}
                className="cursor-pointer border-primary border"
                variant="secondary"
              >
                Logout
              </Button>
              <Link href="/recipes/new">
                <Button className="cursor-pointer">
                  <i className="fas fa-plus"></i>
                  Publish
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Navbar;
