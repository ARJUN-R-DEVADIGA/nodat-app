import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-32 text-center">

      <h2 className="text-5xl font-bold">
        Ready for your next adventure?
      </h2>

      <p className="mt-5 text-gray-600">
        Join Nodat today.
      </p>

      <Link
        href="/register"
       className="mt-10 inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-white shadow-lg transition hover:scale-105"
      >
        Create Account
      </Link>

    </section>
  );
}