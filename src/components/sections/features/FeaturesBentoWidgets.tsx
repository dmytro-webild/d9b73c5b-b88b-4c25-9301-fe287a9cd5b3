import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type BentoRow = {
  label: string;
  value?: string;
};

type BentoItem = {
  tag?: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  value?: string;
  valueLabel?: string;
  rows?: BentoRow[];
  tags?: string[];
  bullets?: string[];
  cta?: { text: string; href: string };
};

type FeaturesBentoWidgetsProps = {
  ariaLabel?: string;
  tag?: string;
  title: string;
  description?: string;
  items: BentoItem[];
  secondaryItems?: BentoItem[];
  cta?: { text: string; href: string };
  className?: string;
};

const tagColors = [
  { bg: "#FFD9EF", text: "#C2187A" },
  { bg: "#E0D7FF", text: "#5B3FC4" },
  { bg: "#FFE7AD", text: "#8A5A00" },
  { bg: "#D6E2FF", text: "#2F55C9" },
  { bg: "#FFDCD0", text: "#C2462A" },
];

const renderTitleWithPinkDot = (text: string) => {
  if (text.endsWith(".")) {
    const mainText = text.slice(0, -1);
    return (
      <>
        {mainText}
        <span className="text-[#FF0099]">.</span>
      </>
    );
  }
  return text;
};

const FeaturesBentoWidgets = ({ ariaLabel, title, description, items, cta, className }: FeaturesBentoWidgetsProps) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  const scrollByCard = (direction: "prev" | "next") => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const card = container.querySelector<HTMLElement>("[data-card]");
    const cardWidth = card ? card.getBoundingClientRect().width + 24 : 400;
    container.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 text-[#2E2E2E]", className)}>
      {/* MOBILE LAYOUT (< lg) */}
      <div className="block lg:hidden">
        <div className="mx-auto flex w-[var(--container)] max-w-6xl flex-col items-center text-center mb-12 sm:mb-16">
          <h2
            data-reveal
            style={{ "--reveal-delay": "70ms" } as React.CSSProperties}
            className="reveal-item font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight max-w-2xl"
          >
            {renderTitleWithPinkDot(title)}
          </h2>
          {description && (
            <p
              data-reveal
              style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
              className="reveal-item mt-4 max-w-2xl text-lg sm:text-xl text-[#666666] font-medium leading-relaxed"
            >
              {description}
            </p>
          )}
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-5 flex flex-col gap-6 sm:gap-8 pb-16 sm:pb-24">
          {items.map((item, index) => {
            const topOffset = 80 + index * 65;
            const zIndex = index + 1;
            const tagColor = tagColors[index % tagColors.length];
            return (
              <div
                key={index}
                data-reveal
                style={{
                  position: "sticky",
                  top: `${topOffset}px`,
                  zIndex,
                  "--reveal-delay": `${index * 70}ms`,
                } as React.CSSProperties}
                className="group reveal-item relative flex flex-col justify-between rounded-[28px] bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-xl hover:-translate-y-1 hover:border-[#FF0099]/30 transition-all duration-300 overflow-hidden min-h-[220px]"
              >
                <div className="flex h-[65px] shrink-0 items-center justify-between px-6 sm:px-8 border-b border-neutral-100/80 bg-white">
                  <span
                    style={{ backgroundColor: tagColor.bg, color: tagColor.text }}
                    className="inline-block rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wide uppercase"
                  >
                    {item.tag || "Service"}
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FF0099] text-white font-extrabold text-base transition-all duration-300 shadow-xs group-hover:scale-105">
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </span>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2E2E2E] tracking-tight leading-snug">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="mt-3 text-sm sm:text-base text-[#666666] leading-relaxed font-normal">
                        {item.description}
                      </p>
                    )}

                    {item.bullets && item.bullets.length > 0 && (
                      <ul className="mt-6 flex flex-col gap-2.5">
                        {item.bullets.map((b, bi) => (
                          <li key={bi} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#2E2E2E]">
                            <span className="size-1.5 rounded-full bg-[#FF0099] shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {cta && (
          <div data-reveal style={{ "--reveal-delay": "200ms" } as React.CSSProperties} className="reveal-item flex justify-center relative z-20">
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pink-shimmer group inline-flex items-center gap-3 rounded-full bg-[#FF0099] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-[#E00087] active:scale-95"
            >
              <span>{cta.text}</span>
              <span className="text-xl font-bold transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </a>
          </div>
        )}
      </div>

      {/* DESKTOP LAYOUT (>= lg) */}
      <div className="hidden lg:block mx-auto max-w-7xl px-8 sm:px-12">
        <div className="grid grid-cols-12 gap-12 items-start">
          {/* Left Column (Sticky) */}
          <div className="col-span-5 sticky top-32 flex flex-col items-start text-left">
            <h2 className="font-[family-name:var(--font-heading)] text-5xl xl:text-7xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight">
              {renderTitleWithPinkDot(title)}
            </h2>

            {description && (
              <p className="mt-5 text-lg text-[#666666] font-medium leading-relaxed max-w-md">
                {description}
              </p>
            )}

            <a
              href={cta?.href || "https://calendly.com/josiabatoni/30min"}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pink-shimmer group mt-8 inline-flex items-center gap-3 rounded-full bg-[#FF0099] px-8 py-4 text-base font-bold text-white shadow-md transition-all duration-200 hover:bg-[#E00087] active:scale-95"
            >
              <span>{cta?.text || "Let's Build"}</span>
              <span className="text-xl font-bold transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </a>

            {/* Carousel navigation controls */}
            <div className="mt-10 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                aria-label="Previous service"
                className="flex size-12 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#2E2E2E] shadow-xs transition-all duration-200 hover:border-[#FF0099] hover:text-[#FF0099] hover:bg-neutral-50 active:scale-95 cursor-pointer"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                aria-label="Next service"
                className="flex size-12 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#2E2E2E] shadow-xs transition-all duration-200 hover:border-[#FF0099] hover:text-[#FF0099] hover:bg-neutral-50 active:scale-95 cursor-pointer"
              >
                <ArrowRight className="size-5" />
              </button>
            </div>
          </div>

          {/* Right Column (Horizontal Sliding Carousel) */}
          <div className="col-span-7 overflow-hidden">
            <div
              ref={carouselRef}
              className="flex w-full gap-6 overflow-x-auto snap-x snap-mandatory pb-8 pt-2 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((item, index) => {
                const tagColor = tagColors[index % tagColors.length];
                return (
                  <div
                    key={index}
                    data-card
                    className="group shrink-0 w-[360px] xl:w-[400px] snap-start flex flex-col justify-between rounded-3xl bg-white border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-xl hover:-translate-y-1 hover:border-[#FF0099]/30 transition-all duration-300 overflow-hidden min-h-[380px]"
                  >
                    <div className="flex h-[65px] shrink-0 items-center justify-between px-7 border-b border-neutral-100/80 bg-white">
                      <span
                        style={{ backgroundColor: tagColor.bg, color: tagColor.text }}
                        className="inline-block rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wide uppercase"
                      >
                        {item.tag || "Service"}
                      </span>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FF0099] text-white font-extrabold text-base transition-all duration-300 shadow-xs group-hover:scale-105">
                        <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                      </span>
                    </div>

                    <div className="p-7 flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#2E2E2E] tracking-tight leading-snug">
                          {item.title}
                        </h3>

                        {item.description && (
                          <p className="mt-3 text-sm sm:text-base text-[#666666] leading-relaxed font-normal">
                            {item.description}
                          </p>
                        )}

                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="mt-6 flex flex-col gap-2.5">
                            {item.bullets.map((b, bi) => (
                              <li key={bi} className="flex items-center gap-2.5 text-sm font-medium text-[#2E2E2E]">
                                <span className="size-1.5 rounded-full bg-[#FF0099] shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesBentoWidgets;
