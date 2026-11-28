import { motion, useReducedMotion } from "motion/react";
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

const reveal = { type: "spring", bounce: 0.2, duration: 1 } as const;

const FeaturesStepWashCards = ({ ariaLabel, tag, title, description, items, cta, className }: FeaturesStepWashCardsProps) => {
  const reduceMotion = useReducedMotion();
  const steps = items;

  if (steps.length === 0) return null;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 text-[#2E2E2E]", className)}>
      <div className="mx-auto flex w-[var(--container)] max-w-5xl flex-col items-center text-center mb-12 sm:mb-16">
        {tag && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={reveal}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#2E2E2E] border border-neutral-200/80 shadow-xs"
          >
            <span className="size-2 rounded-full bg-[#FF0099]"></span>
            <span>{tag}</span>
          </motion.div>
        )}
        <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight max-w-2xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-lg sm:text-xl text-[#666666] font-medium leading-relaxed">
            {description}
          </p>
        )}
      </div>

      <div className="mx-auto flex w-[var(--container)] max-w-5xl flex-col gap-4 sm:gap-6">
        {steps.map((item, index) => {
          const num = String(index + 1).padStart(2, "0");
          return (
            <motion.div
              key={index}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...reveal, delay: index * 0.1 }}
              className="group flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl bg-white p-6 sm:p-8 border border-neutral-200/80 shadow-xs hover:shadow-lg hover:border-[#FF0099]/40 transition-all duration-300"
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
                <span className="flex size-11 items-center justify-center rounded-full bg-neutral-100 text-[#FF0099] text-xl font-bold group-hover:bg-[#FF0099] group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                  →
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {cta && (
        <div className="mt-12 sm:mt-16 flex justify-center">
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#FF0099] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-[#E00087] hover:shadow-xl active:scale-95"
          >
            <span>{cta.text}</span>
            <span className="text-xl font-bold">↗</span>
          </a>
        </div>
      )}
    </section>
  );
};

export default FeaturesStepWashCards;
