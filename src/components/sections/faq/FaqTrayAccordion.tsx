import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { title: string; description: string };

type FaqTrayAccordionProps = {
  tag?: string;
  title: string;
  highlight?: string;
  items: FaqItem[];
  ariaLabel?: string;
  className?: string;
};

const FaqTrayAccordion = ({ tag = "FAQ", title, highlight, items, ariaLabel, className }: FaqTrayAccordionProps) => {
  const reduce = useReducedMotion();
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-label={ariaLabel ?? [title, highlight].filter(Boolean).join(" ")} className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 text-[#2E2E2E]", className)}>
      <div className="mx-auto flex w-[var(--container)] max-w-4xl flex-col items-center text-center mb-12 sm:mb-16">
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
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <ul className="flex flex-col gap-4">
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            return (
              <li
                key={`${index}-${item.title}`}
                data-reveal
                style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
                className="reveal-item overflow-hidden rounded-3xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-lg hover:-translate-y-0.5 hover:border-neutral-300 transition-all duration-300"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 p-6 sm:p-8 text-left font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#2E2E2E] tracking-tight hover:text-[#FF0099] transition-colors"
                  >
                    <span>{item.title}</span>
                    <span className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[#FF0099] transition-transform duration-300 ease-out",
                      isOpen && "rotate-45 bg-[#FF0099] text-white"
                    )}>
                      <Plus className="size-5" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-0 sm:px-8 sm:pb-8 text-sm sm:text-base text-[#666666] leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqTrayAccordion;
