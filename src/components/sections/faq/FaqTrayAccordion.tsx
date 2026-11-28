import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const OPEN_SPRING = { type: "spring", stiffness: 500, damping: 60, mass: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;
const ITEM_VIEW = { once: true, margin: "0px 0px -10% 0px" } as const;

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
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={SPRING}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#2E2E2E] border border-neutral-200/80 shadow-xs"
          >
            <span className="size-2 rounded-full bg-[#FF0099]"></span>
            <span>{tag}</span>
          </motion.div>
        )}
        <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight max-w-2xl">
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
              <motion.li
                key={`${index}-${item.title}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={ITEM_VIEW}
                transition={{ ...SPRING, delay: Math.min(index, 4) * 0.05 }}
                className="overflow-hidden rounded-3xl bg-white border border-neutral-200/80 shadow-xs transition-all duration-200"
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
                      "flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[#FF0099] transition-transform duration-300",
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
                      transition={OPEN_SPRING}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-0 sm:px-8 sm:pb-8 text-sm sm:text-base text-[#666666] leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqTrayAccordion;
