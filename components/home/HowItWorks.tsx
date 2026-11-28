const STEPS = [
  ["Pick a night", "See who is playing and which tables are still open."],
  [
    "Choose your spot",
    "Rotate the venue in 3D, even sit at a table and look at the stage.",
  ],
  [
    "Pre-order & schedule",
    "Add food and drinks and set the exact time each one is served.",
  ],
  ["Show up", "Your table, your orders and your timeline are waiting."],
] as const;

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-20 border-t border-white/10 px-5 py-20 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-5xl md:text-6xl">HOW IT WORKS</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="border-t border-acid pt-4">
              <span className="font-display text-3xl text-acid">0{i + 1}</span>
              <h3 className="mt-3 text-lg">{title}</h3>
              <p className="mt-2 text-sm text-white/50">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
