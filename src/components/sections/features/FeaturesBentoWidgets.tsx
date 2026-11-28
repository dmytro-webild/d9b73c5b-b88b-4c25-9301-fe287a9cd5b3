import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady } from "@/components/kit/kitMotion";
import MakroCounter from "@/components/kit/MakroCounter";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";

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

const reveal = { type: "spring", bounce: 0.2, duration: 1 } as const;
const small = { type: "spring", bounce: 0.2, duration: 0.4 } as const;

const tilts = [-14, 6, -4, 10, -8, 3, 12, -10];

const BentoArticle = ({ reduce, variants, className, children }: { reduce: boolean | null; variants: Variants; className: string; children: ReactNode }) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  return (
    <motion.article ref={ref} initial={reduce ? false : "hidden"} animate={reduce || (inView && ready) ? "shown" : "hidden"} variants={variants} className={className}>
      {children}
    </motion.article>
  );
};

const FeaturesBentoWidgets = ({ ariaLabel, tag, title, description, items, secondaryItems, cta, className }: FeaturesBentoWidgetsProps) => {
  const reduceMotion = useReducedMotion();

  if (items.length === 0) return null;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[calc(var(--section-space)/2)] text-foreground", className)}>
      <div className="relative isolate mx-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/60 py-[var(--section-space)] text-card-foreground shadow-sm">
      <div className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={reveal}
            className="mb-[20px] whitespace-nowrap rounded-full bg-secondary px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground border border-border/40"
          >
            {tag}
          </motion.p>
        )}
        <MakroTitle text={title} className="max-w-[18ch] text-[length:var(--text-h1)] leading-[1.2]" />
        {description && (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 72 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ ...reveal, delay: 0.15 }}
            className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[var(--gap)] sm:grid-cols-2">
        {items.map((item, index) => {
          const rows = (item.rows ?? []).slice(0, 4);
          const pills = (item.tags ?? []).slice(0, 8);
          return (
            <BentoArticle
              key={index}
              reduce={reduceMotion}
              variants={{ hidden: { opacity: 0, y: 72 }, shown: { opacity: 1, y: 0, transition: { ...reveal, delay: (index % 2) * 0.1 } } }}
              className="relative isolate flex min-h-[20rem] flex-col items-start overflow-hidden rounded-[var(--radius-card)] bg-background p-[clamp(24px,3vw,36px)] text-left border border-border/60 shadow-sm"
            >
              {item.imageSrc && (
                <MotionMedia
                  src={item.imageSrc}
                  alt={item.imageAlt ?? ""}
                  loading="lazy"
                  decoding="async"
                  variants={{ hidden: { scale: 1.18 }, shown: { scale: 1, transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: (index % 2) * 0.1 } } }}
                  className="absolute inset-0 -z-2 size-full object-cover opacity-10"
                />
              )}
              {item.tag && (
                <p className="mb-[16px] w-fit max-w-full rounded-full bg-accent px-[12px] py-[4px] text-[length:var(--text-label)] leading-[1.5] text-accent-foreground font-semibold">
                  {item.tag}
                </p>
              )}
              <h3 className="text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.03em] font-[family-name:var(--font-heading)] font-bold text-foreground">{item.title}</h3>
              {item.description && (
                <p className="mt-[10px] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                  {item.description}
                </p>
              )}
              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-4 flex w-full flex-col gap-2 text-left">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-[length:var(--text-body)] text-foreground">
                      <span className="mt-1.5 flex size-2 shrink-0 rounded-full bg-[#6D8C8F]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.cta && (
                <div className="mt-auto pt-6">
                  <a href={item.cta.href} className="inline-flex items-center gap-1.5 text-[length:var(--text-body)] font-semibold text-[#6D8C8F] hover:text-foreground transition-colors duration-200">
                    {item.cta.text} &rarr;
                  </a>
                </div>
              )}
              {item.value ? (
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { ...reveal, delay: 0.3 } } }}
                  className="mt-auto flex w-full max-w-[22rem] flex-col items-center gap-[6px] pt-[28px]"
                >
                  <MakroCounter
                    value={item.value}
                    className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[1.05] tracking-[var(--heading-tracking)] text-foreground"
                  />
                  {item.valueLabel && <p className="text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">{item.valueLabel}</p>}
                </motion.div>
              ) : rows.length > 0 ? (
                <div className="mt-auto flex w-full max-w-[24rem] flex-col gap-[8px] pt-[28px]">
                  {rows.map((row, rowIndex) => (
                    <motion.div
                      key={rowIndex}
                      variants={{ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { ...small, delay: 0.3 + rowIndex * 0.1 } } }}
                      className="flex items-center justify-between gap-[16px] rounded-[var(--radius-image)] bg-secondary px-[16px] py-[14px] text-left text-foreground border border-border/40"
                    >
                      <p className="min-w-0 text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{row.label}</p>
                      {row.value && (
                        <p className={cn("shrink-0 whitespace-nowrap rounded-full px-[10px] py-[2px] text-[length:var(--text-small)] leading-[1.5]", rowIndex === 0 ? "bg-accent text-accent-foreground" : "bg-card text-card-foreground")}>
                          {row.value}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : pills.length > 0 ? (
                <div className="mt-auto flex w-full flex-wrap-reverse content-start justify-center gap-[8px] pt-[36px]">
                  {pills.map((pill, pillIndex) => (
                    <motion.p
                      key={pillIndex}
                      variants={{
                        hidden: { opacity: 0, y: -160, rotate: tilts[pillIndex % tilts.length] * 2 },
                        shown: { opacity: 1, y: 0, rotate: tilts[pillIndex % tilts.length], transition: { ...reveal, delay: 0.1 + pillIndex * 0.05 } },
                      }}
                      className={cn(
                        "max-w-full whitespace-nowrap rounded-full px-[18px] py-[8px] text-[length:var(--text-body-lg)] leading-[1.4] border border-border/40",
                        pillIndex % 3 === 0 ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground",
                      )}
                    >
                      {pill}
                    </motion.p>
                  ))}
                </div>
              ) : null}
            </BentoArticle>
          );
        })}
      </div>
      {secondaryItems && secondaryItems.length > 0 && (
        <div className="mx-auto mt-[var(--gap)] grid w-[var(--container)] grid-cols-1 gap-[var(--gap)] sm:grid-cols-2">
          {secondaryItems.map((sItem, sIdx) => (
            <BentoArticle
              key={sIdx}
              reduce={reduceMotion}
              variants={{ hidden: { opacity: 0, y: 72 }, shown: { opacity: 1, y: 0, transition: { ...reveal, delay: sIdx * 0.1 } } }}
              className="relative isolate flex flex-col items-start overflow-hidden rounded-[var(--radius-card)] bg-background p-[clamp(24px,3vw,36px)] text-left border border-border/60 shadow-sm"
            >
              <h3 className="text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.03em] font-[family-name:var(--font-heading)] font-bold text-foreground">{sItem.title}</h3>
              {sItem.description && (
                <p className="mt-[10px] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{sItem.description}</p>
              )}
            </BentoArticle>
          ))}
        </div>
      )}
      {cta && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ ...reveal, delay: 0.3 }}
          className="mx-auto mt-[clamp(2rem,4vw,3rem)] flex w-[var(--container)] justify-center"
        >
          <a href={cta.href} className="btn-primary">
            {cta.text}
          </a>
        </motion.div>
      )}
      </div>
    </section>
  );
};

export default FeaturesBentoWidgets;
