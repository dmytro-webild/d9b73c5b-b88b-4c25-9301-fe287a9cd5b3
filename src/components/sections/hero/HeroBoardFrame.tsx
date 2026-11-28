import { useEffect, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroBoardFrameProps = {
  tag?: string;
  title: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const HeroBoardFrame = ({
  title,
  description,
  ariaLabel,
  className,
}: HeroBoardFrameProps) => {
  const [transformState, setTransformState] = useState({ scale: 1, opacity: 1 });
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      setIsInteractive(true);
    }
  }, []);

  useEffect(() => {
    if (!isInteractive) return;

    let rafId: number;

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight;

      // Distance over which hero headline scales down & fades out
      const fadeDistance = vh * 0.7;
      const progress = Math.min(1, Math.max(0, scrollY / fadeDistance));

      const scale = 1 - 0.72 * progress; // 1.0 -> 0.28
      const opacity = 1 - progress; // 1.0 -> 0.0

      setTransformState({ scale, opacity });
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      cancelAnimationFrame(rafId);
    };
  }, [isInteractive]);

  return (
    <section
      id="home-hero-section"
      aria-label={ariaLabel ?? "Hero"}
      className={cn(
        "relative isolate bg-[#F7F7F9] text-[#2E2E2E] min-h-[140vh] sm:min-h-[150vh]",
        className
      )}
    >
      <div className="sticky top-0 flex min-h-screen w-full flex-col items-center justify-center px-4 sm:px-6 text-center overflow-hidden">
        <div
          style={
            isInteractive
              ? {
                  transform: `scale(${transformState.scale})`,
                  opacity: transformState.opacity,
                  transformOrigin: "center center",
                  willChange: "transform, opacity",
                }
              : undefined
          }
          className="flex flex-col items-center text-center max-w-5xl mx-auto"
        >
          <h1 className="font-[family-name:var(--font-heading)] text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#2E2E2E] leading-[0.98] sm:leading-[0.95] max-w-4xl text-balance">
            {title}
          </h1>

          {description && (
            <p className="mt-6 text-xl sm:text-2xl font-medium text-[#666666] max-w-2xl text-balance">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroBoardFrame;
