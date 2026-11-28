import { useEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const BEAT_1 = "A great website is where it starts.";
const BEAT_2 = "Sites that win work. Automations that save time. Australia-wide, same result.";
const BEAT_3 = "That's Cyan's.";

interface CharItem {
  char: string;
  charIndex: number;
}

interface WordItem {
  word: string;
  chars: CharItem[];
}

function parseBeatText(text: string) {
  let charIndexCounter = 0;
  const words: WordItem[] = [];
  const rawWords = text.split(" ");

  for (let w = 0; w < rawWords.length; w++) {
    const wordStr = rawWords[w];
    const chars: CharItem[] = [];
    for (let c = 0; c < wordStr.length; c++) {
      chars.push({
        char: wordStr[c],
        charIndex: charIndexCounter,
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

const parsedBeat1 = parseBeatText(BEAT_1);
const parsedBeat2 = parseBeatText(BEAT_2);
const parsedBeat3 = parseBeatText(BEAT_3);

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
  const letterRefs = useRef<Record<string, HTMLSpanElement | null>>({});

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

      // Determine active beat & reveal progress
      let activeBeat = 0;
      let beatProgress = 0;

      if (p < 0.30) {
        activeBeat = 0;
        beatProgress = Math.max(0, Math.min(1, p / 0.25));
      } else if (p < 0.65) {
        activeBeat = 1;
        beatProgress = Math.max(0, Math.min(1, (p - 0.33) / 0.26));
      } else {
        activeBeat = 2;
        beatProgress = Math.max(0, Math.min(1, (p - 0.68) / 0.24));
      }

      // Find target character for ball
      let totalChars = parsedBeat1.totalChars;
      if (activeBeat === 1) totalChars = parsedBeat2.totalChars;
      if (activeBeat === 2) totalChars = parsedBeat3.totalChars;

      let targetCharIndex = Math.min(Math.floor(beatProgress * totalChars), totalChars - 1);
      if (targetCharIndex < 0) targetCharIndex = 0;

      let isSettledOnY = false;
      if (activeBeat === 2) {
        // In Beat 3 "That's Cyan's.", 'y' is character index 7 in parsedBeat3
        if (beatProgress >= 0.82) {
          targetCharIndex = 7;
          isSettledOnY = true;
        }
      }

      const key = `${activeBeat}-${targetCharIndex}`;
      const charEl = letterRefs.current[key];
      const containerEl = pinnedRef.current;

      if (charEl && containerEl) {
        const charRect = charEl.getBoundingClientRect();
        const containerRect = containerEl.getBoundingClientRect();

        let bounceY = 0;
        if (!isSettledOnY) {
          const charPos = beatProgress * totalChars;
          bounceY = Math.abs(Math.sin(charPos * Math.PI)) * 14;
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

  // Compute beat opacities & reveal progress for interactive mode
  let beat0Opacity = 0;
  let beat1Opacity = 0;
  let beat2Opacity = 0;

  if (scrollProgress < 0.25) {
    beat0Opacity = 1;
  } else if (scrollProgress < 0.30) {
    beat0Opacity = (0.30 - scrollProgress) / 0.05;
  }

  if (scrollProgress >= 0.28 && scrollProgress < 0.33) {
    beat1Opacity = (scrollProgress - 0.28) / 0.05;
  } else if (scrollProgress >= 0.33 && scrollProgress < 0.60) {
    beat1Opacity = 1;
  } else if (scrollProgress >= 0.60 && scrollProgress < 0.65) {
    beat1Opacity = (0.65 - scrollProgress) / 0.05;
  }

  if (scrollProgress >= 0.63 && scrollProgress < 0.68) {
    beat2Opacity = (scrollProgress - 0.63) / 0.05;
  } else if (scrollProgress >= 0.68) {
    beat2Opacity = 1;
  }

  const beat0Progress = Math.max(0, Math.min(1, scrollProgress / 0.25));
  const beat1Progress = Math.max(0, Math.min(1, (scrollProgress - 0.33) / 0.26));
  const beat2Progress = Math.max(0, Math.min(1, (scrollProgress - 0.68) / 0.24));

  let activeBeatIndex = 0;
  if (scrollProgress >= 0.30 && scrollProgress < 0.65) activeBeatIndex = 1;
  if (scrollProgress >= 0.65) activeBeatIndex = 2;

  // Static / Fallback layout for No-JS or prefers-reduced-motion
  if (!isInteractive) {
    return (
      <section
        aria-label="Statement"
        className={cn("bg-[#F7F7F9] py-20 sm:py-28 border-y border-neutral-200/60", className)}
      >
        <div className="mx-auto max-w-5xl px-6 text-center flex flex-col gap-10 sm:gap-14">
          <p className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-[1.08]">
            {BEAT_1}
          </p>
          <p className="font-[family-name:var(--font-heading)] text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2E2E2E] leading-[1.08]">
            {BEAT_2}
          </p>
          <p className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#2E2E2E] leading-[1.05]">
            That's Cyan's<span className="text-[#EE3678]">.</span>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Statement"
      className={cn("relative h-[300vh] sm:h-[350vh] bg-[#F7F7F9]", className)}
    >
      <div
        ref={pinnedRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#F7F7F9] px-4 sm:px-8 border-y border-neutral-200/60 select-none"
      >
        {/* Decorative bouncing pink ball */}
        {ballPos && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 rounded-full bg-[#EE3678] shadow-sm transition-transform duration-75 ease-out"
            style={{
              width: "0.36em",
              height: "0.36em",
              fontSize:
                activeBeatIndex === 2
                  ? "clamp(3.25rem, 9.5vw, 8.5rem)"
                  : activeBeatIndex === 1
                  ? "clamp(1.85rem, 5.2vw, 4.75rem)"
                  : "clamp(2.25rem, 6vw, 5.5rem)",
              left: 0,
              top: 0,
              transform: `translate3d(${ballPos.x}px, ${ballPos.y}px, 0) translate(-50%, -100%)`,
            }}
          />
        )}

        {/* 3 Beats overlapping grid container */}
        <div className="grid grid-cols-1 grid-rows-1 items-center justify-items-center w-full max-w-6xl mx-auto px-2">
          {/* BEAT 1 */}
          <div
            className="col-start-1 row-start-1 w-full text-center transition-opacity duration-300"
            style={{ opacity: beat0Opacity, pointerEvents: beat0Opacity > 0 ? "auto" : "none" }}
          >
            <h2 className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight text-[#2E2E2E] leading-[1.08] text-[clamp(2.25rem,6vw,5.5rem)]">
              {parsedBeat1.words.map((w, wIdx) => (
                <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
                  {w.chars.map((c) => {
                    const opacity = getLetterOpacity(beat0Progress, c.charIndex, parsedBeat1.totalChars);
                    return (
                      <span
                        key={c.charIndex}
                        ref={(el) => {
                          letterRefs.current[`0-${c.charIndex}`] = el;
                        }}
                        className="inline-block transition-opacity duration-75"
                        style={{ opacity }}
                      >
                        {c.char}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>
          </div>

          {/* BEAT 2 */}
          <div
            className="col-start-1 row-start-1 w-full text-center transition-opacity duration-300"
            style={{ opacity: beat1Opacity, pointerEvents: beat1Opacity > 0 ? "auto" : "none" }}
          >
            <h2 className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight text-[#2E2E2E] leading-[1.08] text-[clamp(1.85rem,5.2vw,4.75rem)]">
              {parsedBeat2.words.map((w, wIdx) => (
                <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
                  {w.chars.map((c) => {
                    const opacity = getLetterOpacity(beat1Progress, c.charIndex, parsedBeat2.totalChars);
                    return (
                      <span
                        key={c.charIndex}
                        ref={(el) => {
                          letterRefs.current[`1-${c.charIndex}`] = el;
                        }}
                        className="inline-block transition-opacity duration-75"
                        style={{ opacity }}
                      >
                        {c.char}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>
          </div>

          {/* BEAT 3 */}
          <div
            className="col-start-1 row-start-1 w-full text-center transition-opacity duration-300"
            style={{ opacity: beat2Opacity, pointerEvents: beat2Opacity > 0 ? "auto" : "none" }}
          >
            <h2 className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight text-[#2E2E2E] leading-[1.05] text-[clamp(3.25rem,9.5vw,8.5rem)]">
              {parsedBeat3.words.map((w, wIdx) => (
                <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
                  {w.chars.map((c) => {
                    const opacity = getLetterOpacity(beat2Progress, c.charIndex, parsedBeat3.totalChars);
                    return (
                      <span
                        key={c.charIndex}
                        ref={(el) => {
                          letterRefs.current[`2-${c.charIndex}`] = el;
                        }}
                        className="inline-block transition-opacity duration-75"
                        style={{ opacity }}
                      >
                        {c.char}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}

function getLetterOpacity(beatProgress: number, charIndex: number, totalChars: number): number {
  if (totalChars <= 1) return 1;
  const step = 1 / totalChars;
  const charStart = charIndex * step;
  const charEnd = (charIndex + 1) * step;

  if (beatProgress >= charEnd) return 1;
  if (beatProgress <= charStart) return 0.15;
  const localFrac = (beatProgress - charStart) / step;
  return 0.15 + 0.85 * localFrac;
}
