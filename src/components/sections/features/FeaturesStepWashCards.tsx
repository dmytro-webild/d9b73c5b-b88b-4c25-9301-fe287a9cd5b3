import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Step = {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
};

type FeaturesStepWashCardsProps = {
  ariaLabel?: string;
  tag?: string;
  title: string;
  description?: string;
  items: Step[];
  cta?: { text: string; href: string };
  className?: string;
};

const FeaturesStepWashCards = ({ ariaLabel, title, description, items, cta, className }: FeaturesStepWashCardsProps) => {
  const steps = items;

  if (steps.length === 0) return null;

  const renderStepCards = () => (
    <div className="flex flex-col gap-4 sm:gap-6">
      {steps.map((item, index) => {
        const num = String(index + 1).padStart(2, "0");
        return (
          <div
            key={index}
            data-reveal
            style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
            className="group reveal-item flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl bg-white p-6 sm:p-8 border border-neutral-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-[#FF0099]/40 hover:bg-neutral-50/50 transition-all duration-300"
          >
            <div className="flex items-start md:items-center gap-6">
              <span className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-black text-[#FF0099] shrink-0">
                {num}
              </span>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-bold text-[#2E2E2E] tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-[#666666] leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center justify-end md:self-center">
              <span className="flex size-11 items-center justify-center rounded-full bg-neutral-100 text-[#FF0099] text-xl font-bold group-hover:bg-[#FF0099] group-hover:text-white transition-all duration-300">
                <span className="transition-transform duration-200 group-hover:translate-x-1.5">→</span>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderCtaButton = () => (
    cta ? (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-pink-shimmer group inline-flex items-center gap-3 rounded-full bg-[#FF0099] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-[#E00087] active:scale-95"
      >
        <span>{cta.text}</span>
        <span className="text-xl font-bold transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
      </a>
    ) : null
  );

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 text-[#2E2E2E]", className)}>
      {/* MOBILE LAYOUT (< lg) */}
      <div className="block lg:hidden">
        <div className="mx-auto flex w-[var(--container)] max-w-5xl flex-col items-center text-center mb-12 sm:mb-16">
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

        <div className="mx-auto flex w-[var(--container)] max-w-5xl flex-col gap-4 sm:gap-6">
          {renderStepCards()}
        </div>

        {cta && (
          <div data-reveal style={{ "--reveal-delay": "200ms" } as React.CSSProperties} className="reveal-item mt-12 sm:mt-16 flex justify-center">
            {renderCtaButton()}
          </div>
        )}
      </div>

      {/* DESKTOP LAYOUT (>= lg) */}
      <div className="hidden lg:block mx-auto max-w-7xl px-8 sm:px-12">
        <div className="grid grid-cols-12 gap-12 items-start">
          {/* Left Column (Sticky) */}
          <div className="col-span-5 sticky top-32 flex flex-col items-start text-left">
            <h2 className="font-[family-name:var(--font-heading)] text-5xl xl:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight">
              {title}
            </h2>
            {description && (
              <p className="mt-5 text-lg text-[#666666] font-medium leading-relaxed max-w-md">
                {description}
              </p>
            )}
            {cta && (
              <div className="mt-8">
                {renderCtaButton()}
              </div>
            )}
          </div>

          {/* Right Column (Stacked Step Cards) */}
          <div className="col-span-7">
            {renderStepCards()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesStepWashCards;
