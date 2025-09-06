// pages/index.tsx
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Archetype = "Assassin" | "Femme Fatale" | "Vigilante" | "Cultist";
type Option = { label: string; type: Archetype };
type Question = { question: string; options: Option[] };

const QUIZ: Question[] = [
  {
    question: "Your campaign concept is rejected by the client. What do you do?",
    options: [
      { label: "Rework it in silence. Deliver something deadlier.", type: "Assassin" },
      { label: "Reframe their objections as “fears.” Turn the no into yes.", type: "Femme Fatale" },
      { label: "Call them out publicly and double down on your vision.", type: "Vigilante" },
      { label: "Declare them unworthy and build your own audience.", type: "Cultist" },
    ],
  },
  {
    question: "What drives your marketing decisions?",
    options: [
      { label: "Tactical perfection. Every detail is a kill shot.", type: "Assassin" },
      { label: "Emotional reaction. I want gasps, envy, obsession.", type: "Femme Fatale" },
      { label: "Justice. I fight for the weird, the bold, the real.", type: "Vigilante" },
      { label: "Loyalty. I’m building a following, not just a funnel.", type: "Cultist" },
    ],
  },
  {
    question: "You’re given full creative freedom. What do you create?",
    options: [
      { label: "A flawless strategy no one sees coming until it hits.", type: "Assassin" },
      { label: "A viral spectacle they’ll talk about for months.", type: "Femme Fatale" },
      { label: "A disruptive campaign that punches the status quo.", type: "Vigilante" },
      { label: "A movement disguised as a marketing message.", type: "Cultist" },
    ],
  },
  {
    question: "A rival agency mimics your work. What’s your reaction?",
    options: [
      { label: "Silently eliminate their credibility.", type: "Assassin" },
      { label: "Outshine them with flair. Then thank them for the compliment.", type: "Femme Fatale" },
      { label: "Blast them with receipts. They stole from the wrong rebel.", type: "Vigilante" },
      { label: "Laugh. The faithful know the difference.", type: "Cultist" },
    ],
  },
  {
    question: "How do you measure campaign success?",
    options: [
      { label: "Precision. Metrics. Execution.", type: "Assassin" },
      { label: "Visibility. Influence. Power.", type: "Femme Fatale" },
      { label: "Impact. Shock value. Reaction.", type: "Vigilante" },
      { label: "Devotion. Followers who would die for the brand.", type: "Cultist" },
    ],
  },
  {
    question: "Which quote resonates most?",
    options: [
      { label: "“Move in silence. Win without applause.”", type: "Assassin" },
      { label: "“They’ll never forget how you made them feel.”", type: "Femme Fatale" },
      { label: "“Burn conformity to the ground.”", type: "Vigilante" },
      { label: "“A whisper can move a million if the message is holy.”", type: "Cultist" },
    ],
  },
  {
    question: "What’s your biggest fear?",
    options: [
      { label: "Being sloppy.", type: "Assassin" },
      { label: "Being invisible.", type: "Femme Fatale" },
      { label: "Selling out.", type: "Vigilante" },
      { label: "Losing control of the narrative.", type: "Cultist" },
    ],
  },
  {
    question: "What’s your signature move?",
    options: [
      { label: "A campaign that hits like a sniper shot.", type: "Assassin" },
      { label: "A glamorized release that floods the algorithm.", type: "Femme Fatale" },
      { label: "A controversial ad with a trail of cease & desists.", type: "Vigilante" },
      { label: "A “revolutionary” product launch with members-only access.", type: "Cultist" },
    ],
  },
  {
    question: "How do you deal with a creative block?",
    options: [
      { label: "Retreat. Train. Return sharper.", type: "Assassin" },
      { label: "Change the look. Change the energy. Change the world.", type: "Femme Fatale" },
      { label: "Break something. Start with rage.", type: "Vigilante" },
      { label: "Ask what the cause needs now—and obey.", type: "Cultist" },
    ],
  },
  {
    question: "Your brand in one word?",
    options: [
      { label: "Lethal", type: "Assassin" },
      { label: "Magnetic", type: "Femme Fatale" },
      { label: "Relentless", type: "Vigilante" },
      { label: "Divine", type: "Cultist" },
    ],
  },
];

const META: Record<
  Archetype,
  { title: string; quote: string; image: string; body: string }
> = {
  Assassin: {
    title: "YOU ARE: THE ASSASSIN",
    quote: "Anonymity is power. Precision is life.",
    image: "/images/assassin.jpg",
    body:
      "You operate in the shadows. Your weapon is discipline. The world won’t know your name — only the wounds your work leaves behind.",
  },
  "Femme Fatale": {
    title: "YOU ARE: THE FEMME FATALE",
    quote: "Power isn’t crafted. It’s taken.",
    image: "/images/femme-fatale.jpg",
    body:
      "You are the architect of allure. You bend perception and make the market obey. The spotlight isn’t vanity — it’s leverage.",
  },
  Vigilante: {
    title: "YOU ARE: THE VIGILANTE",
    quote: "Permission is for the obedient.",
    image: "/images/vigilante.jpg",
    body:
      "You break patterns and burn beige to the ground. Your work is a public service announcement: ‘Conformity is cancelled.’",
  },
  Cultist: {
    title: "YOU ARE: THE CULTIST",
    quote: "The Church of Marketing Ascension awaits.",
    image: "/images/cultist.jpg",
    body:
      "You don’t build campaigns — you build believers. Your message becomes scripture. Your launches feel like conversions.",
  },
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState<Record<Archetype, number>>({
    Assassin: 0,
    "Femme Fatale": 0,
    Vigilante: 0,
    Cultist: 0,
  });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const total = QUIZ.length;
  const isDone = step >= total;

  const result: Archetype = useMemo(() => {
    const entries = Object.entries(score) as [Archetype, number][];
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] ?? "Assassin";
  }, [score]);

  const meta = META[result];

  const answer = (type: Archetype) => {
    setScore((s) => ({ ...s, [type]: s[type] + 1 }));
    setStep((n) => n + 1);
  };

  const restart = () => {
    setStep(0);
    setScore({ Assassin: 0, "Femme Fatale": 0, Vigilante: 0, Cultist: 0 });
    setEmail("");
    setSubmitted(false);
  };

  const submitEmail = () => {
    // TODO: Hook to Mailchimp/ConvertKit/API route
    console.log("Captured email:", email);
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen">
      {/* Background layer */}
      <div className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/lair.jpg"
          alt=""
          className="h-full w-full object-cover opacity-[0.18]"
        />
        {/* Vignette + accent glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="absolute inset-0 [background:radial-gradient(60%_40%_at_50%_0%,rgba(255,0,0,0.08),transparent)]" />
        {/* Scanlines */}
        <div className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(transparent,transparent_2px,rgba(255,255,255,.15)_3px,transparent_4px)]" />
      </div>

      {/* Foreground */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 text-zinc-100 bg-black/30">
        <div className="w-full max-w-3xl">
          {/* Header */}
          <div className="mb-6 text-center">
            <motion.h1
              className="font-head text-3xl md:text-5xl font-extrabold tracking-widest text-glow"
              initial={{ opacity: 0, y: 8, letterSpacing: "0.15em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.25em" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              WHICH MARKETING SUPERVILLAIN ARE YOU?
            </motion.h1>
            <motion.p
              className="mt-2 text-zinc-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Enter the lair. Face the questions. Claim your villainy.
            </motion.p>
          </div>

          {/* Progress */}
          {!isDone && (
            <div className="mb-6">
              <div className="flex justify-between text-sm text-zinc-400 mb-1">
                <span>
                  Question {step + 1} / {total}
                </span>
                <span>{Math.round((step / total) * 100)}%</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded">
                <div
                  className="h-2 bg-red-600 rounded transition-all"
                  style={{ width: `${(step / total) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Main card */}
          <div className="card p-5 md:p-8">
            <AnimatePresence mode="wait">
              {!isDone ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-xl md:text-2xl font-bold mb-5">
                    {QUIZ[step].question}
                  </h2>
                  <div className="grid gap-3">
                    {QUIZ[step].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => answer(opt.type)}
                        className="text-left px-4 py-3 rounded-lg border border-zinc-700 bg-zinc-800/70 hover:bg-zinc-700/80 transition
                                   focus:outline-none focus:ring-2 focus:ring-red-600/60 will-change-transform hover:-translate-y-0.5"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid md:grid-cols-2 gap-6 items-start">
                    <div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <motion.img
                        src={meta.image}
                        alt={result}
                        className="w-full rounded-xl border border-zinc-800"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-widest text-red-500 font-semibold">
                        Result
                      </p>
                      <motion.h2
                        className="font-head text-2xl md:text-3xl font-extrabold mt-1 tracking-widest text-glow"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.35 }}
                      >
                        {meta.title}
                      </motion.h2>
                      <p className="mt-2 italic text-zinc-300">“{meta.quote}”</p>
                      <p className="mt-4 text-zinc-200">{meta.body}</p>

                      {!submitted ? (
                        <div className="mt-6">
                          <label className="block text-sm text-zinc-400 mb-2">
                            Want your MSV Starter Kit? Enter your email:
                          </label>
                          <div className="flex gap-2">
                            <input
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@brand.com"
                              className="flex-1 px-3 py-2 rounded-lg border border-zinc-700 bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-600"
                            />
                            <button
                              onClick={submitEmail}
                              className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition font-semibold"
                            >
                              Send it
                            </button>
                          </div>
                          <p className="text-xs text-zinc-500 mt-2">
                            (We’ll send a downloadable kit tailored to your archetype.)
                          </p>
                        </div>
                      ) : (
                        <p className="mt-6 text-green-400 font-semibold">
                          Welcome to the lair. Check your inbox…
                        </p>
                      )}

                      <div className="mt-6 flex gap-2">
                        <button
                          onClick={restart}
                          className="px-4 py-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 transition"
                        >
                          Retake Quiz
                        </button>
                        <a
                          href="https://vercel.com/new"
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-lg bg-zinc-700 hover:bg-zinc-600 transition"
                        >
                          Deploy Your Lair
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-zinc-500 mt-6">
            © {new Date().getFullYear()} Marketing For Supervillains — All villainy reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
