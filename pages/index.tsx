// pages/index.tsx
import { motion } from "framer-motion";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Which Marketing Supervillain Are You?</title>
      </Head>

      <div
        className="min-h-screen flex flex-col items-center justify-center bg-black bg-cover bg-center relative text-white"
        style={{ backgroundImage: "url('/lair.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <motion.h1
            className="font-head text-3xl md:text-5xl font-extrabold tracking-widest text-red-500 drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Which Marketing Supervillain Are You?
          </motion.h1>

          <motion.p
            className="mt-4 text-lg md:text-xl font-body text-gray-200 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Step into the lair. Face the test. Discover the villain you were always meant to be.
          </motion.p>

          <motion.a
            href="/quiz"
            className="inline-block mt-8 px-8 py-4 bg-red-600 hover:bg-red-700 text-lg font-semibold rounded-xl shadow-lg transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Begin the Game
          </motion.a>
        </div>
      </div>
    </>
  );
}
