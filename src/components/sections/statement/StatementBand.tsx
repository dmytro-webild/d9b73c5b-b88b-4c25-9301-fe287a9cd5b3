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

// Catmull-Rom spline interpolation for smooth floating ball trajectory
function getSplinePoint(
  points: { x: number; y: number }[],
  t: number
): { x: number; y: number } {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];
  const clampedT = Math.max(0, Math.min(1, t));

  const nSegments = points.length - 1;
  const rawIdx = clampedT * nSegments;
  let idx = Math.floor(rawIdx);
  if (idx >= nSegments) idx = nSegments - 1;

  const segmentFrac = rawIdx - idx;

  const p0 = points[Math.max(0, idx - 1)];
  const p1 = points[idx];
  const p2 = points[Math.min(points.length - 1, idx + 1)];
  const p3 = points[Math.min(points.length - 1, idx + 2)];

  const t2 = segmentFrac * segmentFrac;
  const t3 = t2 * segmentFrac;

  const x =
    0.5 *
    (2 * p1.x +
      (-p0.x + p2.x) * segmentFrac +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);

  const y =
    0.5 *
    (2 * p1.y +
      (-p0.y + p2.y) * segmentFrac +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);

  return { x, y };
}

type StatementBandProps = {
  statement?: string;
  className?: string;
};

export default function StatementBand({ className }: StatementBandProps) {
  const [isInteractive, setIsInteractive] = useState(false);
  const [revealProgress, setRevealProgress] = useState(0);
  const [ballPos, setBallPos] = useState<{ x: number; y: number } | null>(null);
  const [ballSize, setBallSize] = useState<number>(14);
  const [isBallVisible, setIsBallVisible] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const pinkDotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Check accessibility: only activate dynamic scroll animations if JS is available and reduced motion is disabled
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
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const scrollY = window.scrollY || window.pageYOffset;

      // Transition starts as section top enters lower viewport (rect.top == vh * 0.9)
      // and completes as it reaches upper section (rect.top == vh * 0.35)
      const startY = vh * 0.9;
      const endY = vh * 0.35;

      let rProgress = 0;
      if (rect.top <= startY) {
        rProgress = (startY - rect.top) / (startY - endY);
        rProgress = Math.max(0, Math.min(1, rProgress));
      }
      setRevealProgress(rProgress);

      // Hero Let's Build button starting position (center of hero button)
      let heroPos = { x: vw * 0.5, y: vh * 0.35 };
      const heroEl = document.getElementById("hero-lets-build-btn");
      if (heroEl) {
        const hRect = heroEl.getBoundingClientRect();
        heroPos = {
          x: hRect.left + hRect.width / 2,
          y: hRect.top + hRect.height / 2,
        };
      }

      // Target pink dot position at end of statement
      let pinkDotPos = { x: vw * 0.5, y: vh * 0.4 };
      let targetDotWidth = 10;
      if (pinkDotRef.current) {
        const dRect = pinkDotRef.current.getBoundingClientRect();
        pinkDotPos = {
          x: dRect.left + dRect.width / 2,
          y: dRect.top + dRect.height / 2,
        };
        if (dRect.width > 0) {
          targetDotWidth = dRect.width;
        }
      }

      // Calculate ball scroll progress t (0 at top of page to 1 at statement reveal completion)
      const sectionDocTop = scrollY + rect.top;
      const endScrollY = Math.max(1, sectionDocTop - vh * 0.35);

      let ballProgress = 0;
      if (endScrollY > 0) {
        ballProgress = Math.max(0, Math.min(1, scrollY / endScrollY));
      }

      // Viewport margin waypoints for empty space ricochet path
      const isMobile = vw < 640;
      const rightMarginX = isMobile ? vw - 24 : vw * 0.88;
      const leftMarginX = isMobile ? 24 : vw * 0.12;

      const splinePoints = [
        heroPos,
        { x: rightMarginX, y: vh * 0.3 },
        { x: leftMarginX, y: vh * 0.65 },
        { x: rightMarginX, y: vh * 0.45 },
        pinkDotPos,
      ];

      const pos = getSplinePoint(splinePoints, ballProgress);
      setBallPos(pos);

      // Interpolate ball size down to the target full stop dot size at baseline
      const startBallSize = isMobile ? 12 : 20;
      const currentBallSize = startBallSize + (targetDotWidth - startBallSize) * ballProgress;
      setBallSize(currentBallSize);

      // Visibility: ball is visible from top of page until section passes above viewport
      setIsBallVisible(scrollY >= 0 && rect.bottom > -100);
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

  // Static fallback: rendered by default (for No-JS and prefers-reduced-motion)
  if (!isInteractive) {
    return (
      <section
        aria-label="Statement"
        className={cn("bg-[#F7F7F9] py-16 sm:py-24 lg:py-28 border-y border-neutral-200/60", className)}
      >
        <div className="mx-auto max-w-5xl px-6 text-center flex flex-col items-center gap-10 sm:gap-14">
          <p className="font-[family-name:var(--font-heading)] text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2E2E2E] leading-[1.12]">
            A great website is where it starts. Sites that win work. Automations that save time. Australia-wide, same result. That's Cyan's<span className="text-[#FF0099]">.</span>
          </p>

          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-left">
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
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Statement"
      className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 lg:py-28 border-y border-neutral-200/60 z-0", className)}
    >
      {/* Free-floating ricocheting pink ball emerging from hero button */}
      {ballPos && isBallVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[5] rounded-full bg-[#FF0099] shadow-md transition-transform duration-75 ease-out"
          style={{
            left: 0,
            top: 0,
            width: `${ballSize}px`,
            height: `${ballSize}px`,
            transform: `translate3d(${ballPos.x}px, ${ballPos.y}px, 0) translate(-50%, -50%)`,
          }}
        />
      )}

      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center gap-10 sm:gap-14">
        {/* Continuous Scroll Reveal Paragraph */}
        <h2 className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight text-[#2E2E2E] text-center leading-[1.12] sm:leading-[1.1] text-2xl sm:text-4xl lg:text-5xl">
          {parsedStatement.words.map((w, wIdx) => (
            <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0">
              {w.chars.map((c) => {
                const opacity = getLetterOpacity(
                  revealProgress,
                  c.charIndex,
                  parsedStatement.totalChars
                );
                if (c.isPinkDot) {
                  return (
                    <span
                      key={c.charIndex}
                      ref={pinkDotRef}
                      className="inline-block rounded-full bg-[#FF0099] align-baseline ml-[0.06em] mb-[0.1em] pointer-events-none transition-opacity duration-75"
                      style={{
                        width: "0.22em",
                        height: "0.22em",
                        opacity: revealProgress >= 0.98 ? 1 : opacity * 0.5,
                      }}
                    />
                  );
                }
                return (
                  <span
                    key={c.charIndex}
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
    </section>
  );
}

function getLetterOpacity(progress: number, charIndex: number, totalChars: number): number {
  if (totalChars <= 1) return 1;
  const step = 1 / totalChars;
  const charStart = charIndex * step;
  const charEnd = (charIndex + 1) * step;

  if (progress <= charStart) return 0.22;
  if (progress >= charEnd) return 1.0;
  const localFrac = (progress - charStart) / step;
  return 0.22 + 0.78 * localFrac;
}
