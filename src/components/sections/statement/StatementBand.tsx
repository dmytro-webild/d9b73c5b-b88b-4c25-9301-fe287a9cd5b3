import { useEffect, useRef, useState } from "react";
import { Globe, Search, MessageSquare, Zap } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const STATEMENT_PARAGRAPH =
  "A great website is where it starts. Sites that win work. Automations that save time. Australia-wide, same result.";

const SERVICES = [
  {
    icon: Globe,
    title: "Website Design",
    description: "High-converting bespoke websites built to turn visitors into enquiries.",
  },
  {
    icon: Search,
    title: "Local SEO",
    description: "Google Business Profile setup and local map pack optimisation.",
  },
  {
    icon: MessageSquare,
    title: "Missed-Call Text-Back",
    description: "Instant automated SMS sent to callers whenever you can't pick up.",
  },
  {
    icon: Zap,
    title: "Automations",
    description: "Lead routing, CRM integrations, and Google review collection.",
  },
];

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

  const [elemState, setElemState] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
    textOpacity: number;
    paraProgress: number;
    titleProgress: number;
    landProgress: number;
    pointerEvents: "auto" | "none";
    isVisible: boolean;
  }>({
    x: 0,
    y: 0,
    width: 220,
    height: 52,
    textOpacity: 1,
    paraProgress: 0,
    titleProgress: 0,
    landProgress: 0,
    pointerEvents: "auto",
    isVisible: true,
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pinkDotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      setIsInteractive(true);
    }
  }, []);

  useEffect(() => {
    if (!isInteractive) return;

    let rafId: number;

    const handleUpdate = () => {
      if (!sectionRef.current || !paraRef.current) return;

      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const scrollY = window.scrollY || window.pageYOffset;

      const secRect = sectionRef.current.getBoundingClientRect();
      const paraRect = paraRef.current.getBoundingClientRect();
      const isMob = vw < 640;

      // Target position of baseline pink dot next to "That's Cyan's"
      let dotX = vw * 0.5;
      let dotY = vh * 0.5;
      let targetDotW = isMob ? 16 : 22;

      if (pinkDotRef.current) {
        const dRect = pinkDotRef.current.getBoundingClientRect();
        dotX = dRect.left + dRect.width / 2;
        dotY = dRect.top + dRect.height / 2;
        if (dRect.width > 0) {
          targetDotW = dRect.width;
        }
      }

      // Timeline configuration
      const fadeDistance = vh * 0.7; // phase 1: hero text shrink & fade
      const morphDistance = vh * 0.35; // phase 2: pill morphs into circle
      const floatDistance = vh * 0.75; // phase 3: circle floats through statement
      const landDistance = vh * 0.35; // phase 4: dot lands on baseline

      const initialPillWidth = isMob ? Math.min(vw - 32, 340) : 220;
      const initialPillHeight = 52;
      const stickyX = vw * 0.5;
      const stickyY = vh - (isMob ? 24 : 36);

      let curX = stickyX;
      let curY = stickyY;
      let curW = initialPillWidth;
      let curH = initialPillHeight;
      let textOpacity = 1;
      let paraProgress = 0;
      let titleProgress = 0;
      let landProgress = 0;
      let pointerEvents: "auto" | "none" = "auto";
      let isVisible = true;

      if (scrollY < fadeDistance) {
        // Step 1: Hero fade phase - Pill sits sticky at bottom center
        curX = stickyX;
        curY = stickyY;
        curW = initialPillWidth;
        curH = initialPillHeight;
        textOpacity = 1;
        pointerEvents = "auto";
        paraProgress = 0;
        titleProgress = 0;
        landProgress = 0;
      } else if (scrollY < fadeDistance + morphDistance) {
        // Step 2: Morph phase - Pill shrinks width to circle, text fades
        const morphT = (scrollY - fadeDistance) / morphDistance;
        curX = stickyX;
        curY = stickyY;
        curW = initialPillWidth - (initialPillWidth - initialPillHeight) * morphT;
        curH = initialPillHeight;
        textOpacity = 1 - morphT;
        pointerEvents = morphT > 0.5 ? "none" : "auto";
        paraProgress = 0;
        titleProgress = 0;
        landProgress = 0;
      } else if (scrollY < fadeDistance + morphDistance + floatDistance) {
        // Step 3: Floating phase - Circle detaches & weaves through statement
        const floatT = (scrollY - (fadeDistance + morphDistance)) / floatDistance;
        paraProgress = floatT;
        titleProgress = 0;
        landProgress = 0;
        textOpacity = 0;
        pointerEvents = "none";

        const circleStartSize = initialPillHeight;
        const curSize = circleStartSize - (circleStartSize - targetDotW) * floatT * 0.7;
        curW = curSize;
        curH = curSize;

        const pLeft = paraRect.left;
        const pWidth = paraRect.width;
        const pTop = paraRect.top;
        const pHeight = paraRect.height;

        const splinePoints = [
          { x: stickyX, y: stickyY },
          { x: pLeft + pWidth * (isMob ? 0.88 : 0.80), y: pTop + pHeight * 0.18 },
          { x: pLeft + pWidth * (isMob ? 0.12 : 0.20), y: pTop + pHeight * 0.50 },
          { x: pLeft + pWidth * (isMob ? 0.85 : 0.78), y: pTop + pHeight * 0.82 },
          { x: pLeft + pWidth * 0.50, y: pTop + pHeight + (isMob ? 20 : 32) },
        ];

        const pos = getSplinePoint(splinePoints, floatT);
        curX = pos.x;
        curY = pos.y;
      } else {
        // Step 4: Landing phase - Dot lands on baseline after "That's Cyan's"
        const landStartScroll = fadeDistance + morphDistance + floatDistance;
        const landT = Math.min(1, Math.max(0, (scrollY - landStartScroll) / landDistance));

        paraProgress = 1;
        titleProgress = landT;
        landProgress = landT;
        textOpacity = 0;
        pointerEvents = "none";

        const pLeft = paraRect.left;
        const pWidth = paraRect.width;
        const pTop = paraRect.top;
        const pHeight = paraRect.height;

        const startPt = { x: pLeft + pWidth * 0.50, y: pTop + pHeight + (isMob ? 20 : 32) };

        curX = startPt.x + (dotX - startPt.x) * landT;
        curY = startPt.y + (dotY - startPt.y) * landT;

        const endSize = initialPillHeight - (initialPillHeight - targetDotW) * (0.7 + 0.3 * landT);
        curW = endSize;
        curH = endSize;
      }

      if (secRect.bottom < -150) {
        isVisible = false;
      }

      setElemState({
        x: curX,
        y: curY,
        width: curW,
        height: curH,
        textOpacity,
        paraProgress,
        titleProgress,
        landProgress,
        pointerEvents,
        isVisible,
      });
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

  const paraGStart = elemState.paraProgress * 140 - 30;
  const paraGEnd = elemState.paraProgress * 140 - 5;

  const titleGStart = elemState.titleProgress * 140 - 30;
  const titleGEnd = elemState.titleProgress * 140 - 5;

  if (!isInteractive) {
    return (
      <section
        aria-label="Statement"
        className={cn("bg-[#F7F7F9] py-16 sm:py-24 lg:py-28 border-y border-neutral-200/60", className)}
      >
        <div className="mx-auto max-w-5xl px-6 text-center flex flex-col items-center gap-10 sm:gap-14">
          <p className="font-[family-name:var(--font-heading)] text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2E2E2E] leading-[1.12] max-w-4xl">
            {STATEMENT_PARAGRAPH}
          </p>

          <h2 className="font-[family-name:var(--font-heading)] text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#2E2E2E] leading-[1.02] inline-flex items-baseline justify-center">
            <span>That's Cyan's</span>
            <span className="inline-block rounded-full bg-[#EE3678] align-baseline ml-[0.05em] mb-[0.08em] w-[0.2em] h-[0.2em]" />
          </h2>

          <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-6 sm:pt-8 text-left">
            {SERVICES.map((service, idx) => {
              const IconComp = service.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-3xl bg-white p-6 border border-neutral-200/70 shadow-xs hover:-translate-y-1 hover:shadow-xl hover:border-[#EE3678]/30 transition-all duration-300"
                >
                  <div>
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[#EE3678]/10 text-[#EE3678] mb-4">
                      <IconComp className="size-5" />
                    </div>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#2E2E2E]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Statement"
      className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 lg:py-28 border-y border-neutral-200/60 z-0 overflow-visible", className)}
    >
      {elemState.isVisible && (
        <a
          href="https://calendly.com/josiabatoni/30min"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Let's Build"
          className="fixed z-50 flex items-center justify-center rounded-full bg-[#EE3678] text-white shadow-lg transition-colors duration-200 hover:bg-[#d62b69] overflow-hidden"
          style={{
            left: 0,
            top: 0,
            width: `${elemState.width}px`,
            height: `${elemState.height}px`,
            transform: `translate3d(${elemState.x}px, ${elemState.y}px, 0) translate(-50%, -50%)`,
            pointerEvents: elemState.pointerEvents,
          }}
        >
          <span
            className="inline-flex items-center gap-3 whitespace-nowrap text-base sm:text-lg font-bold transition-opacity duration-75"
            style={{ opacity: elemState.textOpacity }}
          >
            <span>Let's Build</span>
            <span className="text-xl font-bold">↗</span>
          </span>
        </a>
      )}

      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center gap-8 sm:gap-12">
        <p
          ref={paraRef}
          className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight text-center leading-[1.15] sm:leading-[1.12] text-2xl sm:text-4xl lg:text-5xl max-w-4xl"
          style={{
            backgroundImage: `linear-gradient(115deg, #2E2E2E ${paraGStart}%, #CCCCCC ${paraGEnd}%)`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
          }}
        >
          {STATEMENT_PARAGRAPH}
        </p>

        <h2
          ref={titleRef}
          className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight text-center leading-[0.98] sm:leading-[0.95] text-5xl sm:text-7xl lg:text-8xl mt-2 sm:mt-4 inline-flex items-baseline justify-center flex-wrap"
        >
          <span
            style={{
              backgroundImage: `linear-gradient(115deg, #2E2E2E ${titleGStart}%, #CCCCCC ${titleGEnd}%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
            }}
          >
            That's Cyan's
          </span>
          <span
            ref={pinkDotRef}
            className="inline-block rounded-full bg-[#EE3678] align-baseline ml-[0.05em] mb-[0.08em] pointer-events-none transition-opacity duration-75"
            style={{
              width: "0.2em",
              height: "0.2em",
              opacity: elemState.landProgress >= 0.98 ? 1 : 0,
            }}
          />
        </h2>

        {/* Single set of 4 service cards below the scroll statement */}
        <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-10 sm:pt-14 text-left">
          {SERVICES.map((service, idx) => {
            const IconComp = service.icon;
            return (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-3xl bg-white p-6 border border-neutral-200/70 shadow-xs hover:-translate-y-1 hover:shadow-xl hover:border-[#EE3678]/30 transition-all duration-300"
              >
                <div>
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-[#EE3678]/10 text-[#EE3678] mb-4">
                    <IconComp className="size-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#2E2E2E]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
