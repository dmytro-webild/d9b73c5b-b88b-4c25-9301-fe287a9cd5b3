import { useId, useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { title: string; description: string };

type FaqTrayAccordionProps = {
  tag?: string;
  title: string;
  description?: string;
  highlight?: string;
  items: FaqItem[];
  ariaLabel?: string;
  className?: string;
};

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

const defaultFaqDescription = "No jargon. No guesswork. Just clear, honest answers to the questions we hear most often.";

const FaqTrayAccordion = ({ title, description = defaultFaqDescription, highlight, items, ariaLabel, className }: FaqTrayAccordionProps) => {
  const reduce = useReducedMotion();
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  const renderFaqList = () => (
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
                <span className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-full bg-[#FF0099] text-white transition-all duration-300 shadow-xs">
                  {isOpen ? <Minus className="size-4 sm:size-5 text-white" /> : <Plus className="size-4 sm:size-5 text-white" />}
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
  );

  return (
    <section aria-label={ariaLabel ?? [title, highlight].filter(Boolean).join(" ")} className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 text-[#2E2E2E]", className)}>
      {/* MOBILE LAYOUT (< lg) */}
      <div className="block lg:hidden">
        <div className="mx-auto flex w-[var(--container)] max-w-4xl flex-col items-center text-center mb-10 sm:mb-14 px-4">
          <h2
            data-reveal
            style={{ "--reveal-delay": "70ms" } as React.CSSProperties}
            className="reveal-item font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight max-w-2xl"
          >
            {renderTitleWithPinkDot(title)}
          </h2>
          <p
            data-reveal
            style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
            className="reveal-item mt-4 text-base sm:text-lg text-[#6b6b6b] font-medium leading-relaxed max-w-2xl"
          >
            {description}
          </p>
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {renderFaqList()}
        </div>
      </div>

      {/* DESKTOP LAYOUT (>= lg) */}
      <div className="hidden lg:block mx-auto max-w-7xl px-8 sm:px-12">
        <div className="grid grid-cols-12 gap-12 items-start">
          {/* Left Column (Sticky) */}
          <div className="col-span-5 sticky top-32 flex flex-col items-start text-left">
            <h2 className="font-[family-name:var(--font-heading)] text-5xl xl:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight">
              {renderTitleWithPinkDot(title)}
            </h2>
            <p className="mt-5 text-lg text-[#6b6b6b] font-medium leading-relaxed max-w-md">
              {description}
            </p>
          </div>

          {/* Right Column (Accordion List) */}
          <div className="col-span-7">
            {renderFaqList()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqTrayAccordion;
