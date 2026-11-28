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

const FeaturesBentoWidgets = ({ ariaLabel, tag, title, description, items, cta, className }: FeaturesBentoWidgetsProps) => {
  if (items.length === 0) return null;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 text-[#2E2E2E]", className)}>
      <div className="mx-auto flex w-[var(--container)] max-w-6xl flex-col items-center text-center mb-12 sm:mb-16">
        {tag && (
          <div
            data-reveal
            style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
            className="reveal-item mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#2E2E2E] border border-neutral-200/80 shadow-xs"
          >
            <span className="size-2 rounded-full bg-[#FF0099]"></span>
            <span>{tag}</span>
          </div>
        )}
        <h2
          data-reveal
          style={{ "--reveal-delay": "70ms" } as React.CSSProperties}
          className="reveal-item font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight max-w-2xl"
        >
          {title}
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
              {/* Distinct top strip containing pill tag on left and round pink arrow button on right */}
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

              {/* Card content body */}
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
        <div data-reveal style={{ "--reveal-delay": "200ms" } as React.CSSProperties} className="reveal-item mt-8 sm:mt-12 flex justify-center relative z-20">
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
    </section>
  );
};

export default FeaturesBentoWidgets;
