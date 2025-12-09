import Link from 'next/link';
import React from 'react';

const Footer = () => {
  return (
    <div className="bg-secondary w-full">
      <div className="w-full lg:w-[80%] mx-auto p-4 py-8 flex justify-between items-center">
        <div>
          Made with <i className="fas fa-heart text-red-600"></i> and{' '}
          <i className="fas fa-apple-whole text-red-500"></i>
        </div>
        <div>
          <ul className="flex gap-8">
            <li>
              <Link href="#">
                <i className="fab fa-facebook"></i>
              </Link>
            </li>
            <li>
              <Link href="#">
                <i className="fab fa-x-twitter"></i>
              </Link>
            </li>
            <li>
              <Link href="#">
                <i className="fab fa-tiktok"></i>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
