import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import MakroNotchArrow from "@/components/kit/MakroNotchArrow";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Work = {
  title: string;
  badge?: string;
  tag?: string;
  date?: string;
  description?: string;
  bullets?: string[];
  href?: string;
  linkLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
};

type GalleryTiltCardsProps = {
  tag?: string;
  title: string;
  description?: string;
  items: Work[];
  linkLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

const WorkLi = ({ index, reduce, children }: { index: number; reduce: boolean; children: (go: boolean) => ReactNode }) => {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const ready = useImageReady(ref, inView);
  const go = inView && ready;
  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 66, rotateX: 8 }}
      animate={go ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
      transition={spring((index % 3) * 0.1)}
      style={{ transformOrigin: "50% 100%" }}
      className="flex min-w-0"
    >
      {children(go)}
    </motion.li>
  );
};

const GalleryTiltCards = ({ tag, title, description, items, linkLabel = "Read case study", ariaLabel, className }: GalleryTiltCardsProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const count = items.length;
  const cols = count === 1 ? "lg:max-w-[40rem] lg:mx-auto" : count === 2 || count === 4 ? "sm:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-3";

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} data-gallery className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[44rem] flex-col items-center gap-5 text-center">
          {tag && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={spring()}
              className="rounded-full bg-secondary px-4 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground tracking-[var(--label-tracking)] [text-transform:var(--label-case)]"
            >
              {tag}
            </motion.p>
          )}
          <MakroTitle
            text={title}
            className="text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 72 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={spring()}
              className="max-w-[30rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>
        <div className="mt-[clamp(2.5rem,5vw,3.5rem)]">
          <ul className={cn("grid grid-cols-1 gap-[clamp(0.5rem,1.4vw,1rem)] [perspective:1200px]", cols)}>
            {items.map((work, index) => {
              const body = (go: boolean) => (
                <>
                  {work.imageSrc ? (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-image)]">
                      <MotionMedia
                        src={work.imageSrc}
                        alt={work.imageAlt ?? ""}
                        loading="lazy"
                        decoding="async"
                        initial={reduce ? false : { scale: 1.18 }}
                        animate={go ? { scale: 1 } : undefined}
                        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.1 }}
                        className="absolute inset-0 size-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="relative flex flex-col items-center justify-center p-8 sm:p-10 rounded-[var(--radius-image)] bg-secondary/70 border border-border/40 text-center">
                      <div className="flex flex-col items-center leading-none mb-3">
                        <span className="font-[family-name:var(--font-heading)] font-black text-2xl tracking-tight text-foreground lowercase">cyans</span>
                        <span className="font-[family-name:var(--font-heading)] text-[0.65rem] tracking-[0.25em] text-muted-foreground uppercase font-bold -mt-0.5">agency</span>
                      </div>
                      <span className="text-[length:var(--text-small)] font-medium text-muted-foreground">Live Website Showcase</span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col px-[clamp(0.75rem,1.4vw,1rem)] pb-[clamp(0.75rem,1.4vw,1rem)] pt-[clamp(1.25rem,2vw,1.5rem)]">
                    {(work.badge || work.tag || work.date) && (
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-1">
                        {work.badge ? (
                          <span className="inline-flex items-center rounded-full bg-[#EE3678]/10 text-[#EE3678] border border-[#EE3678]/20 px-3 py-1 text-[length:var(--text-small)] font-semibold">
                            {work.badge}
                          </span>
                        ) : null}
                        {work.tag && <p className="min-w-0 rounded-full bg-background px-4 py-1 text-[length:var(--text-small)] leading-[1.5] [overflow-wrap:anywhere]">{work.tag}</p>}
                        {work.date && <p className="whitespace-nowrap text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">{work.date}</p>}
                      </div>
                    )}
                    <h3 className="mt-3 text-pretty text-[length:calc(var(--text-h3)*0.8)] leading-[1.35] tracking-[-0.02em] font-bold [overflow-wrap:anywhere]">
                      {work.title}
                    </h3>
                    {work.description && <p className="mt-2.5 text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{work.description}</p>}
                    {work.bullets && work.bullets.length > 0 && (
                      <ul className="mt-4 flex flex-col gap-2">
                        {work.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-center gap-2 text-[length:var(--text-body)] text-foreground font-medium">
                            <span className="size-1.5 shrink-0 rounded-full bg-[#EE3678]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {work.href && (
                      <p className="mt-auto pr-[60px] pt-8 text-[length:var(--text-body)] font-semibold text-[#EE3678] transition-colors duration-500 group-hover:text-foreground">
                        {work.linkLabel || linkLabel}
                      </p>
                    )}
                  </div>
                  {work.href && <MakroNotchArrow />}
                </>
              );
              return (
                <WorkLi key={`${index}-${work.title}`} index={index} reduce={!!reduce}>
                  {(go) =>
                    work.href ? (
                      <a href={work.href} className="group relative flex w-full flex-col rounded-[var(--radius-card)] bg-card p-2 text-card-foreground">
                        {body(go)}
                      </a>
                    ) : (
                      <div className="flex w-full flex-col rounded-[var(--radius-card)] bg-card p-2 text-card-foreground">{body(go)}</div>
                    )
                  }
                </WorkLi>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default GalleryTiltCards;
