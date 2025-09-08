// pages/quiz.tsx
import { useMemo, useState } from "react";
import Link from "next/link";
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
      { label: "Outshine them with flair. Thank them for the compliment.", type: "Femme Fatale" },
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
      "We do not seek recognition. We seek mastery. We seek purpose.
Anonymity is power. Precision is life. You, who move unseen, who strike with flawless intent, who dedicate every breath to the perfection of your craft because you were born for more. The world may call you a mystery, a shadow, a ghost of dread, but we know the truth: 
You are discipline incarnate, a marketing weapon honed beyond mortal limits.

Join the ranks of the unseen. Train in the ways of fellow supervillains, where precision is a weapon. The unworthy 
will never know our names, only the cold whisper of their fate and the aftermath of our campaigns. 

Step forward. But leave no trace.",
  },
  "Femme Fatale": {
    title: "YOU ARE: THE FEMME FATALE",
    quote: "Power isn’t crafted. It’s taken.",
    image: "/images/femme-fatale.jpg",
    body:
      "You are the architect of allure, 
the strategist of seduction, 
the mind that bends reality to your design.

You understand what they don’t, image is everything.  
The right look, the perfect message, the moment that sears into memory forever.
The world isn’t run by kings or corporations. 
It’s run by perception. And you own it. 
They call it manipulation — You call it mastery.
You crave the spotlight, not for vanity, but for dominion.
The high-profile campaigns, the viral moments, the shockwaves that shake the weak-minded to their core.
You are a siren of influence and the world awaits your call.",
  },
  Vigilante: {
    title: "YOU ARE: THE VIGILANTE",
    quote: "Permission is for the obedient.",
    image: "/images/vigilante.jpg",
    body:
      "The city is a canvas. 
The system is a lie. And you? 
You are the artist of rebellion, 
the voice they can’t silence. 

Permission? 
That’s for the obedient. 
Regret? 
Only for the timid. 
You leave your mark, 
and let the world catch up
if it dares.



If the streets whisper 
your name, 
if the establishment 
curses your work, 
if you believe that fortune 
favors the bold,
then you are already one of us.

Pick up your marketing toolbox. 
The night is waiting. ’",
  },
  Cultist: {
    title: "YOU ARE: THE CULTIST",
    quote: "I used to chase conversions, then I became one.",
    image: "/images/cultist.jpg",
    body:
      "You are the architect of devotion, 
the sculptor of allegiance, 
the unseen hands that shape the masses.
You possess the gift of persuasion, 
the voice that bends wills, 
your presence demands loyalty.

The world fears what it cannot control, 
and they whisper of your marketing ways 
as mind control.
You wield the power of influence 
like never before. 

You spread your gospel of dominion 
and weave the words that bind the weak 
to your cause, 
Your propaganda will become the scripture 
of a new world order.
The unworthy will resist, 
but they will kneel in time.
join us, disciple of darkness.
The Church Of Marketing Ascension awaits.",
  },
};

export default function QuizPage() {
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
    // Placeholder only; we'll wire a backend later.
    if (!email || !email.includes("@")) return alert("Enter a valid email.");
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen text-zinc-100">
      {/* Background (same as landing) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/lair.jpg"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_40%_at_50%_0%,rgba(255,0,0,0.08),transparent)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(transparent,transparent_2px,rgba(255,255,255,.12)_3px,transparent_4px)]" />

      {/* Foreground */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 bg-black/30">
        <div className="w-full max-w-3xl">
          {/* Top bar */}
          <div className="mb-6 flex items-center justify-between">
            <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-200 transition">
              ← Back to Lair
            </Link>
            {!isDone && (
              <span className="text-sm text-zinc-400">
                Question {step + 1} / {total}
              </span>
            )}
          </div>

          {/* Progress */}
          {!isDone && (
            <div className="mb-6">
              <div className="h-2 bg-zinc-800 rounded">
                <div
                  className="h-2 bg-red-600 rounded transition-all"
                  style={{ width: `${(step / total) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Card */}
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
                      <h2 className="font-head text-2xl md:text-3xl font-extrabold mt-1 tracking-widest">
                        {meta.title}
                      </h2>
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
                        <Link
                          href="/"
                          className="px-4 py-2 rounded-lg bg-zinc-700 hover:bg-zinc-600 transition"
                        >
                          Back Home
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="text-center text-xs text-zinc-500 mt-6">
            © {new Date().getFullYear()} Marketing For Supervillains — All villainy reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
