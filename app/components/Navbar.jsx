"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-black shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">AL Learn</h1>
      <ul className="hidden md:flex gap-6">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/case-studies">Case Studies</Link>
        </li>
        <li>
          <Link href="/webinars">Webinars</Link>
        </li>
        <li>
          <Link href="/trending">Trending</Link>
        </li>
      </ul>
      <button className="bg-purple-600 text-white px-4 py-2 rounded-md">
        Sign In
      </button>
    </nav>
  );
}
