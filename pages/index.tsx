// pages/index.tsx
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Which Marketing Supervillain Are You?</title>
        <meta name="description" content="Step into the lair. Face the test. Discover the villain you were meant to be." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Background */}
      <div
        className="min-h-screen flex flex-col items-center justify-center bg-black bg-cover bg-center relative text-white"
        style={{ backgroundImage: "url('/lair.jpg')" }}
      >
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Foreground content */}
        <div className="relative z-10 text-center px-6">
          <h1 className="font-head text-3xl md:text-5xl font-extrabold tracking-widest text-red-500 drop-shadow-lg">
            Which Marketing Supervillain Are You?
          </h1>

          <p className="mt-4 text-lg md:text-xl font-body text-gray-200 max-w-2xl mx-auto">
            Step into the lair. Face the test. Discover the villain you were always meant to be.
          </p>

          <a
            href="/quiz"
            className="inline-block mt-8 px-8 py-4 bg-red-600 hover:bg-red-700 text-lg font-semibold rounded-xl shadow-lg transition"
          >
            Begin the Game
          </a>
        </div>
      </div>
    </>
  );
}
