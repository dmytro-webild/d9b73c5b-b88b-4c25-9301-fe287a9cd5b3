import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };

type FooterColumn = { title: string; links: FooterLink[] };

type FooterTrayWordmarkProps = {
  brand: string;
  logoSrc?: string;
  wordmark?: string;
  columns?: FooterColumn[];
  copyright?: string;
  topText?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

const FooterTrayWordmark = ({ brand, wordmark, columns = [], copyright, topText = "Back to top", ariaLabel, className }: FooterTrayWordmarkProps) => {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [scale, setScale] = useState(1);
  const mark = wordmark ?? brand;

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = measureRef.current;
    if (!box || !text) return;
    const fit = () => {
      const width = text.scrollWidth;
      const boxWidth = box.clientWidth;
      if (width > 0 && boxWidth > 0) {
        const padding = boxWidth > 640 ? 120 : 72;
        const availableWidth = Math.max(100, boxWidth - padding);
        setScale(availableWidth / width);
      }
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [mark]);

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { ...spring, delay } };

  const shown = columns.slice(0, 4);

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative bg-[#F7F7F9] pt-8 text-[#2E2E2E]", className)}>
      <div className="relative isolate mx-auto w-[var(--container)] max-w-6xl mb-8 overflow-hidden rounded-3xl bg-white border border-neutral-200/80 pt-10 sm:pt-16 pb-6 text-[#2E2E2E] shadow-xs">
        <div className="mx-auto grid w-full px-8 sm:px-12 grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <motion.a {...rise(0)} href="#" aria-label={brand} className="flex w-fit min-w-0 flex-col items-start leading-none">
            <span className="font-[family-name:var(--font-heading)] font-extrabold text-2xl sm:text-3xl tracking-tight text-[#2E2E2E]">
              cyans<span className="text-[#FF0099]">.</span>
            </span>
            <span className="font-[family-name:var(--font-heading)] text-xs tracking-[0.25em] text-[#666666] uppercase font-bold mt-1">
              AGENCY
            </span>
          </motion.a>

          {shown.length > 0 && (
            <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {shown.map((column, i) => (
                <motion.div key={`${i}-${column.title}`} {...rise(0.1 + i * 0.08)} className="flex min-w-0 flex-col gap-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#666666]">{column.title}</h3>
                  <div className="flex flex-col gap-2">
                    {column.links.slice(0, 8).map((link, j) => (
                      <a
                        key={`${j}-${link.text}`}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="w-fit text-sm font-medium text-[#2E2E2E] transition-colors hover:text-[#FF0099]"
                      >
                        {link.text}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </nav>
          )}
        </div>

        <div className="mx-auto mt-12 flex w-full px-8 sm:px-12 flex-wrap items-center justify-between gap-4 border-t border-neutral-200/70 pt-6">
          {copyright && <p className="text-xs text-[#666666]">{copyright}</p>}
          <a href="#" className="group flex items-center gap-2 text-xs font-semibold text-[#2E2E2E] hover:text-[#FF0099] transition-colors">
            <span>{topText}</span>
            <div className="flex size-7 items-center justify-center rounded-full bg-neutral-100 text-[#FF0099] group-hover:bg-[#FF0099] group-hover:text-white transition-colors">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V4M5 11l7-7 7 7" />
              </svg>
            </div>
          </a>
        </div>

        <div ref={boxRef} aria-hidden="true" className="relative mx-auto mt-8 w-full px-8 sm:px-12 min-w-0 pb-4 overflow-visible">
          <p ref={measureRef} className="invisible absolute left-8 top-0 w-max whitespace-pre font-[family-name:var(--font-heading)] text-[length:var(--text-display)] font-black leading-normal tracking-[-0.05em]">
            {mark}
          </p>
          <div style={{ fontSize: `calc(var(--text-display) * ${scale})` }} className="flex items-center justify-center py-2 overflow-visible min-h-[1.15em]">
            <motion.p
              initial={reduce ? false : { y: "0.3em" }}
              whileInView={{ y: "0em" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={spring}
              className="whitespace-pre bg-linear-to-b from-[#2E2E2E] to-[#2E2E2E]/20 bg-clip-text font-[family-name:var(--font-heading)] font-extrabold leading-normal tracking-[-0.05em] text-transparent py-1"
            >
              {mark}
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterTrayWordmark;
