"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import Media from "@/components/kit/Media";

type NavItem = { name: string; href: string };

interface NavbarFloatingPillProps {
  brand: string;
  logoSrc?: string;
  navItems: NavItem[];
  cta?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  introDelay?: number;
}

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const variantSpring = { type: "spring", bounce: 0, duration: 0.8 } as const;

const NavbarFloatingPill = ({
  brand,
  logoSrc = "https://storage.googleapis.com/webild/users/user_3FwL5pfkeyOX14T98rYzVwLBGK9/uploaded-1795842963244-8hqpryel.png",
  navItems,
  cta,
  menuText = "Menu",
  closeText = "Close",
  introDelay = 0
}: NavbarFloatingPillProps) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const solid = scrolled || open;

  return (
    <motion.nav
      aria-label="Main"
      initial={reduce ? false : { opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: introDelay }}
      className="fixed inset-x-0 top-[0.75rem] z-[60]"
    >
      <div
        className={`relative mx-auto w-[var(--container)] max-w-5xl rounded-full border border-neutral-200/80 bg-white transition-all duration-300 ${solid ? "bg-white/95 backdrop-blur-md shadow-xl shadow-black/10" : "bg-white/90 backdrop-blur-md shadow-xs"}`}
      >
        <div className="flex h-[3.75rem] items-center justify-between gap-[var(--gap)] pl-6 pr-2 lg:pl-8 lg:pr-3">
          <a href="#" aria-label={brand} className="flex items-center text-foreground hover:opacity-90 transition-opacity">
            {logoSrc ? (
              <Media
                src={logoSrc}
                alt={brand}
                className="h-[24px] md:h-[28px] w-auto object-contain"
              />
            ) : (
              <span className="font-[family-name:var(--font-heading)] font-extrabold text-xl tracking-tight text-[#2E2E2E]">
                cyans<span className="text-[#FF0099]">.</span>
              </span>
            )}
          </a>

          <div className="hidden min-w-0 items-center gap-8 lg:flex">
            {navItems.map((item, i) => (
              <a
                key={`${i}-${item.name}`}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-[#2E2E2E]/80 transition-colors duration-200 hover:text-[#FF0099]"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {cta && (
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pink-shimmer group hidden md:inline-flex items-center gap-2 rounded-full bg-[#FF0099] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#E00087] active:scale-95"
              >
                <span>{cta.text}</span>
                <span aria-hidden="true" className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              className="relative flex size-[40px] items-center justify-center rounded-full bg-neutral-100 text-[#2E2E2E] lg:hidden"
            >
              <div aria-hidden="true" className="relative h-[8px] w-[18px]">
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: -45 } : { top: "100%", y: "-100%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={menuText}
              data-lenis-prevent
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : variantSpring}
              className="overflow-hidden lg:absolute lg:right-0 lg:top-full lg:mt-[0.5rem] lg:w-[22rem] lg:rounded-[var(--radius-card)] lg:bg-card lg:text-card-foreground min-[94.5rem]:hidden"
            >
              <div className="flex max-h-[calc(100svh-6rem)] flex-col gap-[1.5rem] overflow-y-auto px-[1rem] pb-[1.25rem] pt-[0.5rem] lg:px-[1.25rem] lg:pt-[1rem]">
                <div className="flex flex-col">
                  {navItems.map((item, i) => (
                    <motion.a
                      key={`${i}-${item.name}`}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      initial={reduce ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...spring, delay: 0.05 + i * 0.05 }}
                      className="py-[0.4rem] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.25] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]"
                    >
                      {item.name}
                    </motion.a>
                  ))}
                </div>
                {cta && (
                  <a href={cta.href} onClick={() => setOpen(false)} className="btn-primary self-start lg:hidden">
                    {cta.text}
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default NavbarFloatingPill;
