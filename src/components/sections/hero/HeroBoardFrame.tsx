import { Globe, Search, MessageSquare, Zap } from "lucide-react";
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
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  ariaLabel,
  className,
}: HeroBoardFrameProps) => {

  return (
    <section
      aria-label={ariaLabel ?? "Hero"}
      className={cn(
        "relative isolate overflow-hidden bg-[#F7F7F9] pb-16 pt-28 sm:pt-36 lg:pt-40 text-[#2E2E2E]",
        className
      )}
    >
      <div className="relative mx-auto flex w-[var(--container)] max-w-5xl flex-col items-center text-center">
        {tag && (
          <div
            data-reveal
            style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
            className="reveal-item mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#2E2E2E] border border-neutral-200/80 shadow-xs"
          >
            <span className="size-2 rounded-full bg-[#FF0099]"></span>
            <span>{tag}</span>
          </div>
        )}

        <h1 className="font-[family-name:var(--font-heading)] text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#2E2E2E] leading-[1.02] max-w-4xl text-balance">
          {title.split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden py-0.5">
              <span
                data-reveal
                style={{ "--reveal-delay": `${100 + i * 60}ms` } as React.CSSProperties}
                className="reveal-word inline-block mr-[0.25em]"
              >
                {word}
              </span>
            </span>
          ))}
        </h1>

        {description && (
          <p
            data-reveal
            style={{ "--reveal-delay": "520ms" } as React.CSSProperties}
            className="reveal-item mt-6 text-xl sm:text-2xl font-medium text-[#666666] max-w-2xl text-balance"
          >
            {description}
          </p>
        )}

        {primaryButton && (
          <div
            data-reveal
            style={{ "--reveal-delay": "620ms" } as React.CSSProperties}
            className="reveal-item mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href={primaryButton.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pink-shimmer group inline-flex items-center gap-3 rounded-full bg-[#FF0099] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-[#E00087] active:scale-95"
            >
              <span>{primaryButton.text}</span>
              <span className="text-xl font-bold transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </a>
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-neutral-200/80 px-7 py-4 text-base font-semibold text-[#2E2E2E] shadow-xs transition-all duration-200 hover:border-neutral-300 hover:bg-neutral-50 hover:-translate-y-0.5"
              >
                <span>{secondaryButton.text}</span>
              </a>
            )}
          </div>
        )}
      </div>

      {/* Feature Pills / Cards Row */}
      <div className="relative mx-auto mt-16 sm:mt-20 w-[var(--container)] max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            data-reveal
            style={{ "--reveal-delay": "720ms" } as React.CSSProperties}
            className="reveal-item flex flex-col justify-between rounded-3xl bg-white p-6 border border-neutral-200/70 shadow-xs hover:-translate-y-1 hover:shadow-xl hover:border-[#FF0099]/30 transition-all duration-300"
          >
            <div>
              <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FF0099]/10 text-[#FF0099] mb-4">
                <Globe className="size-5" />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#2E2E2E]">Website Design</h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">High-converting bespoke websites built to turn visitors into enquiries.</p>
            </div>
          </div>

          <div
            data-reveal
            style={{ "--reveal-delay": "790ms" } as React.CSSProperties}
            className="reveal-item flex flex-col justify-between rounded-3xl bg-white p-6 border border-neutral-200/70 shadow-xs hover:-translate-y-1 hover:shadow-xl hover:border-[#FF0099]/30 transition-all duration-300"
          >
            <div>
              <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FF0099]/10 text-[#FF0099] mb-4">
                <Search className="size-5" />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#2E2E2E]">Local SEO</h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">Google Business Profile setup and local map pack optimisation.</p>
            </div>
          </div>

          <div
            data-reveal
            style={{ "--reveal-delay": "860ms" } as React.CSSProperties}
            className="reveal-item flex flex-col justify-between rounded-3xl bg-white p-6 border border-neutral-200/70 shadow-xs hover:-translate-y-1 hover:shadow-xl hover:border-[#FF0099]/30 transition-all duration-300"
          >
            <div>
              <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FF0099]/10 text-[#FF0099] mb-4">
                <MessageSquare className="size-5" />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#2E2E2E]">Missed-Call Text-Back</h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">Instant automated SMS sent to callers whenever you can't pick up.</p>
            </div>
          </div>

          <div
            data-reveal
            style={{ "--reveal-delay": "930ms" } as React.CSSProperties}
            className="reveal-item flex flex-col justify-between rounded-3xl bg-white p-6 border border-neutral-200/70 shadow-xs hover:-translate-y-1 hover:shadow-xl hover:border-[#FF0099]/30 transition-all duration-300"
          >
            <div>
              <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FF0099]/10 text-[#FF0099] mb-4">
                <Zap className="size-5" />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#2E2E2E]">Automations</h3>
              <p className="mt-2 text-sm text-[#666666] leading-relaxed">Lead routing, CRM integrations, and Google review collection.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBoardFrame;
