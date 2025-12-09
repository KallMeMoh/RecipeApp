'use client';
import Link from 'next/link';
import React from 'react';
import { Button } from './ui/button';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  return (
    <section className="bg-secondary shadow-sm shadow-gray-300 fixed w-full">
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

        <nav className="hidden md:block">
          <ul className="flex items-center gap-4 lg:gap-16">
            <li
              className={`text-primary underline-offset-3 decoration-3 decoration-accent font-semibold ${
                pathname === '/' ? 'underline' : 'font-semibold'
              }`}
            >
              <Link href="/">Home</Link>
            </li>
            <li
              className={`text-primary underline-offset-3 decoration-3 decoration-accent font-semibold ${
                pathname === '/about' ? 'underline' : 'font-semibold'
              }`}
            >
              <Link href="/about">About</Link>
            </li>
            <li
              className={`text-primary underline-offset-3 decoration-3 decoration-accent font-semibold ${
                pathname === '/recipes' ? 'underline' : 'font-semibold'
              }`}
            >
              <Link href="/recipes">Recipes</Link>
            </li>
          </ul>
        </nav>

        <div className="flex gap-4">
          <Link href="/login">
            <Button
              className="cursor-pointer border-primary border"
              variant="secondary"
            >
              Login
            </Button>
          </Link>
          <Link href="signup">
            <Button className="cursor-pointer">Signup</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Navbar;
