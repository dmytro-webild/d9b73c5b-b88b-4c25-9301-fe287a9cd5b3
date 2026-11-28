import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementBandProps = {
  statement?: string;
  className?: string;
};

const StatementBand = ({
  statement = "Websites that rank. Systems that follow up. Work that grows.",
  className,
}: StatementBandProps) => {
  // Split dots if present to apply magenta pink dots
  const parts = statement.split(".");

  return (
    <section
      aria-label="Statement"
      className={cn("bg-[#F7F7F9] py-16 sm:py-24 border-y border-neutral-200/60", className)}
    >
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight">
          {parts.map((part, index) => {
            const trimmed = part.trim();
            if (!trimmed) return null;
            const hasDot = index < parts.length - 1 || statement.endsWith(".");
            return (
              <span key={index} className="inline-block overflow-hidden py-1">
                <span
                  data-reveal
                  style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
                  className="reveal-word inline-block mr-3"
                >
                  {trimmed}
                  {hasDot && <span className="text-[#FF0099]">.</span>}
                </span>
              </span>
            );
          })}
        </h2>
      </div>
    </section>
  );
};

export default StatementBand;
