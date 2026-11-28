import { useEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const STATEMENT_TEXT =
  "A great website is where it starts. Sites that win work. Automations that save time. Australia-wide, same result. That's Cyan's.";

const SERVICES = [
  {
    title: "Website Design",
    description: "High-converting bespoke websites built to turn visitors into enquiries.",
  },
  {
    title: "Local SEO",
    description: "Google Business Profile setup and local map pack optimisation.",
  },
  {
    title: "Missed-Call Text-Back",
    description: "Instant automated SMS sent to callers whenever you can't pick up.",
  },
  {
    title: "Automations",
    description: "Lead routing, CRM integrations, and Google review collection.",
  },
];

interface CharItem {
  char: string;
  charIndex: number;
  isPinkDot?: boolean;
}

interface WordItem {
  word: string;
  chars: CharItem[];
}

function parseStatementText(text: string) {
  let charIndexCounter = 0;
  const words: WordItem[] = [];
  const rawWords = text.split(" ");

  for (let w = 0; w < rawWords.length; w++) {
    const wordStr = rawWords[w];
    const chars: CharItem[] = [];
    for (let c = 0; c < wordStr.length; c++) {
      const isLastCharOfText = w === rawWords.length - 1 && c === wordStr.length - 1;
      chars.push({
        char: wordStr[c],
        charIndex: charIndexCounter,
        isPinkDot: isLastCharOfText && wordStr[c] === ".",
      });
      charIndexCounter++;
    }
    words.push({ word: wordStr, chars });
  }

  return {
    words,
    totalChars: charIndexCounter,
  };
}

const parsedStatement = parseStatementText(STATEMENT_TEXT);

type StatementBandProps = {
  statement?: string;
  className?: string;
};

export default function StatementBand({ className }: StatementBandProps) {
  const [isInteractive, setIsInteractive] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [ballPos, setBallPos] = useState<{ x: number; y: number } | null>(null);

  const sectionRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<Record<number, HTMLSpanElement | null>>({});

  useEffect(() => {
    // Accessibility check: only enable interactive scroll reveal if JS is present and user does not prefer reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      setIsInteractive(true);
    }
  }, []);

  useEffect(() => {
    if (!isInteractive) return;

    let rafId: number;

    const handleUpdate = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalScrollable = rect.height - viewportHeight;

      let p = 0;
      if (totalScrollable > 0) {
        p = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      }
      setScrollProgress(p);

      // Find target character for bouncing ball
      const totalChars = parsedStatement.totalChars;
      let targetCharIndex = Math.min(Math.floor(p * totalChars), totalChars - 1);
      if (targetCharIndex < 0) targetCharIndex = 0;

      const isSettledAtEnd = p >= 0.92;
      if (isSettledAtEnd) {
        targetCharIndex = totalChars - 1; // settled on the pink full stop
      }

      const charEl = letterRefs.current[targetCharIndex];
      const containerEl = pinnedRef.current;

      if (charEl && containerEl) {
        const charRect = charEl.getBoundingClientRect();
        const containerRect = containerEl.getBoundingClientRect();

        let bounceY = 0;
        if (!isSettledAtEnd) {
          const charPos = p * totalChars;
          bounceY = Math.abs(Math.sin(charPos * Math.PI)) * 12;
        }

        const ballX = charRect.left - containerRect.left + charRect.width / 2;
        const ballY = charRect.top - containerRect.top - bounceY - 6;

        setBallPos({ x: ballX, y: ballY });
      }
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleUpdate);
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    handleUpdate();

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      cancelAnimationFrame(rafId);
    };
  }, [isInteractive]);

  // Static / Fallback layout for No-JS or prefers-reduced-motion
  if (!isInteractive) {
    return (
      <section
        aria-label="Statement"
        className={cn("bg-[#F7F7F9] py-16 sm:py-24 border-y border-neutral-200/60", className)}
      >
        <div className="mx-auto max-w-5xl px-6 text-center flex flex-col items-center gap-10 sm:gap-14">
          <p className="font-[family-name:var(--font-heading)] text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2E2E2E] leading-[1.12]">
            A great website is where it starts. Sites that win work. Automations that save time. Australia-wide, same result. That's Cyan's<span className="text-[#EE3678]">.</span>
          </p>

          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-left">
            {SERVICES.map((service, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1.5 bg-white p-5 sm:p-6 rounded-2xl border border-neutral-200/80 shadow-2xs"
              >
                <h3 className="font-[family-name:var(--font-heading)] text-base sm:text-lg lg:text-xl font-bold text-[#2E2E2E]">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm lg:text-base text-[#666666] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Statement"
      className={cn("relative h-[250vh] sm:h-[300vh] bg-[#F7F7F9]", className)}
    >
      <div
        ref={pinnedRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#F7F7F9] px-4 sm:px-8 border-y border-neutral-200/60 select-none"
      >
        {/* Decorative bouncing pink ball */}
        {ballPos && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 rounded-full bg-[#EE3678] shadow-xs transition-transform duration-75 ease-out"
            style={{
              width: "0.36em",
              height: "0.36em",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              left: 0,
              top: 0,
              transform: `translate3d(${ballPos.x}px, ${ballPos.y}px, 0) translate(-50%, -100%)`,
            }}
          />
        )}

        <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-6 sm:py-10 flex flex-col items-center justify-center gap-8 sm:gap-12">
          {/* Continuous Scroll Reveal Paragraph */}
          <h2 className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight text-[#2E2E2E] text-center leading-[1.12] sm:leading-[1.1] text-2xl sm:text-4xl lg:text-5xl">
            {parsedStatement.words.map((w, wIdx) => (
              <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
                {w.chars.map((c) => {
                  const opacity = getLetterOpacity(scrollProgress, c.charIndex, parsedStatement.totalChars);
                  return (
                    <span
                      key={c.charIndex}
                      ref={(el) => {
                        letterRefs.current[c.charIndex] = el;
                      }}
                      className="inline-block transition-opacity duration-75"
                      style={{ opacity }}
                    >
                      {c.isPinkDot ? <span className="text-[#EE3678]">.</span> : c.char}
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>

          {/* Services List Directly After "That's Cyan's." */}
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
            {SERVICES.map((service, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 text-left bg-white p-4 sm:p-5 rounded-2xl border border-neutral-200/80 shadow-2xs"
              >
                <h3 className="font-[family-name:var(--font-heading)] text-base sm:text-lg font-bold text-[#2E2E2E]">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function getLetterOpacity(progress: number, charIndex: number, totalChars: number): number {
  if (totalChars <= 1) return 1;
  const step = 1 / totalChars;
  const charStart = charIndex * step;
  const charEnd = (charIndex + 1) * step;

  if (progress >= charEnd) return 1;
  if (progress <= charStart) return 0.15;
  const localFrac = (progress - charStart) / step;
  return 0.15 + 0.85 * localFrac;
}
