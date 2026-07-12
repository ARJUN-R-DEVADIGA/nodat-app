"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-7xl items-center justify-between px-8">

      <div className="max-w-xl">

        <motion.h1
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: .5,
          }}
          className="text-6xl font-extrabold leading-tight"
        >
          Plan Trips.
          <br />
          Split Bills.
          <br />
          Save Memories.
        </motion.h1>

        <p className="mt-6 text-lg text-gray-600">
          Organize group trips,
          split expenses automatically,
          and store every photo and video
          in one beautiful place.
        </p>

        <div className="mt-10 flex gap-5">

          <Link
            href="/register"
            className="rounded-xl bg-black px-8 py-4 text-white"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="rounded-xl border px-8 py-4"
          >
            Login
          </Link>

        </div>

      </div>

      <div className="hidden lg:block">

        <div className="h-[420px] w-[420px] rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-2xl"/>

      </div>

    </section>
  );
}