import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

type StatementBandProps = {
  statement?: string;
  className?: string;
};

const StatementBand = ({
  statement = "Websites that rank. Systems that follow up. Work that grows.",
  className,
}: StatementBandProps) => {
  const reduce = useReducedMotion();

  // Split dots if present to apply magenta pink dots
  const parts = statement.split(".");

  return (
    <section
      aria-label="Statement"
      className={cn("bg-[#F7F7F9] py-16 sm:py-24 border-y border-neutral-200/60", className)}
    >
      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
          className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight"
        >
          {parts.map((part, index) => {
            const trimmed = part.trim();
            if (!trimmed) return null;
            const hasDot = index < parts.length - 1 || statement.endsWith(".");
            return (
              <span key={index}>
                {trimmed}
                {hasDot && <span className="text-[#FF0099]">. </span>}
              </span>
            );
          })}
        </motion.h2>
      </div>
    </section>
  );
};

export default StatementBand;
