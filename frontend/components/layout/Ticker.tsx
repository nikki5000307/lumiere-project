const MESSAGE = [
  "100% CLEAN COCONUT-SOY WAX",
  "HAND-POURED HAPPINESS & CURIOUS SHAPES",
  "CANDY PASTEL DROPS EVERY FRIDAY AT 12PM",
  "ZERO HEADACHE, PURE DOPAMINE BURN",
];
const EMOJI = ["✨", "🌸", "🍓"];

export default function Ticker() {
  return (
    <div className="w-full bg-primary-fixed py-2 overflow-hidden border-b-0 select-none">
      <div className="flex items-center whitespace-nowrap animate-marquee">
        <div className="flex items-center gap-8 text-[11px] font-label font-bold text-on-primary-fixed tracking-wider uppercase px-4">
          {[0, 1, 2].map((copy) => (
            <span key={copy} className="contents">
              <span className="flex items-center gap-1">
                {MESSAGE.map((text, i) => (
                  <span key={text} className="contents">
                    {text}
                    {i < EMOJI.length && <span className="text-primary text-sm">{EMOJI[i]}</span>}{" "}
                  </span>
                ))}
              </span>
              {copy < 2 && <span className="opacity-40">•</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
