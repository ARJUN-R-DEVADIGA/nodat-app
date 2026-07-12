"use client";

import Link from "next/link";
import Logo from "../common/Logo";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        <Logo />

        <div className="flex items-center gap-8">

          <Link href="/">
            Home
          </Link>

          <Link href="/login">
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-xl bg-black px-5 py-2 text-white"
          >
            Register
          </Link>

        </div>

      </div>
    </nav>
  );
}