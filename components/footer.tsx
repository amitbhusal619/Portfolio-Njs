'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear: number = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-cyan-500/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-center md:text-left">
            <p className="mb-2">
              (c) {currentYear} <span className="text-cyan-400 font-semibold">Amit Bhusal</span>. All rights reserved.
            </p>
            <p className="text-sm">Built with Next.js, React & Tailwind CSS</p>
          </div>

          <div className="flex gap-6">
            <Link
              href="/"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
            >
              About
            </Link>
            <Link
              href="/projects"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
            >
              Projects
            </Link>
            <Link
              href="/contact"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            Designed & Developed with love by Amit Bhusal
          </p>
        </div>
      </div>
    </footer>
  );
}
