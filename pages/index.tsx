// pages/index.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Background Lair Image */}
      <Image
        src="/lair.jpg" // replace with your lair image in /public
        alt="Supervillain Lair"
        fill
        className="object-cover opacity-30"
        priority
      />

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">
        <h1 className="font-head text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg">
          Welcome to the Marketing Supervillains Game
        </h1>
        <p className="font-body text-lg md:text-2xl max-w-3xl mb-8 drop-shadow-md">
          Step into the lair. Embrace your inner villain.  
          This is where differentiation meets domination.
        </p>

        {/* Call to Action */}
       <a href="/quiz" className="px-6 py-3 bg-red-600 hover:bg-red-700 text-lg font-semibold rounded-xl shadow-lg transition">
  Begin the Game
</a>

      </div>
    </main>
  );
}
