import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactInfo = {
  agency?: string;
  email?: string;
  phone?: string;
  location?: string;
  address?: string;
};

type ContactDarkFormCardProps = {
  title: string;
  description?: string;
  cta?: { text: string; href: string };
  contactInfo?: ContactInfo;
  formTitle?: string;
  fields?: Partial<{ name: string; email: string; company: string; message: string }>;
  placeholders?: Partial<{ name: string; email: string; company: string; message: string }>;
  submitText?: string;
  successText?: string;
  onSubmit?: (data: { name: string; email: string; company: string; message: string }) => void;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

const ImagePanel = ({ src, alt, reduce }: { src: string; alt: string; reduce: boolean | null }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  const go = inView && ready;
  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 72 }}
      animate={go ? { opacity: 1, y: 0 } : undefined}
      transition={spring(0.2)}
      className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[var(--radius-card)] lg:aspect-auto"
    >
      <MotionMedia
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        initial={reduce ? false : { scale: 1.18 }}
        animate={go ? { scale: 1 } : undefined}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute inset-0 size-full object-cover"
      />
    </motion.div>
  );
};

const ContactDarkFormCard = ({
  title,
  description,
  cta,
  contactInfo,
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: ContactDarkFormCardProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className={cn("mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3rem)] lg:grid-cols-2", !imageSrc && "lg:grid-cols-1 max-w-[48rem]")}>
        <div className={cn("@container min-w-0", imageSrc ? "lg:col-span-2" : "")}>
          <MakroTitle
            text={title}
            className="text-[length:min(var(--text-h1)*1.15,11cqw)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] max-w-[20ch]"
          />
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 72 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={spring(0.1)}
          className="flex min-w-0 flex-col justify-between rounded-[var(--radius-card)] bg-card border border-border/60 p-[clamp(1.5rem,3.5vw,2.75rem)] text-card-foreground shadow-sm gap-8"
        >
          <div className="flex flex-col gap-4">
            {description && (
              <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                {description}
              </p>
            )}
            {cta && (
              <div className="pt-2">
                <a
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center text-[length:var(--text-body)]"
                >
                  {cta.text}
                </a>
              </div>
            )}
          </div>

          {contactInfo && (
            <div className="border-t border-border/60 pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {contactInfo.agency && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-[#6D8C8F] border border-border/40">
                      <Building2 className="size-5" />
                    </div>
                    <div>
                      <span className="text-[length:var(--text-small)] text-muted-foreground block font-medium">Agency</span>
                      <span className="text-[length:var(--text-body)] font-medium text-foreground">{contactInfo.agency}</span>
                    </div>
                  </div>
                )}

                {contactInfo.email && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-[#6D8C8F] border border-border/40">
                      <Mail className="size-5" />
                    </div>
                    <div>
                      <span className="text-[length:var(--text-small)] text-muted-foreground block font-medium">Direct Email</span>
                      <a href={`mailto:${contactInfo.email}`} className="text-[length:var(--text-body)] font-medium text-foreground hover:text-[#6D8C8F] hover:underline transition-colors">
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>
                )}

                {contactInfo.phone && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-[#6D8C8F] border border-border/40">
                      <Phone className="size-5" />
                    </div>
                    <div>
                      <span className="text-[length:var(--text-small)] text-muted-foreground block font-medium">Phone</span>
                      <a href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`} className="text-[length:var(--text-body)] font-medium text-foreground hover:text-[#6D8C8F] hover:underline transition-colors">
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>
                )}

                {contactInfo.location && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-[#6D8C8F] border border-border/40">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <span className="text-[length:var(--text-small)] text-muted-foreground block font-medium">Location</span>
                      <span className="text-[length:var(--text-body)] font-medium text-foreground">{contactInfo.location}</span>
                    </div>
                  </div>
                )}

                {contactInfo.address && (
                  <div className="flex items-start gap-3.5 sm:col-span-2">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-[#6D8C8F] border border-border/40">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <span className="text-[length:var(--text-small)] text-muted-foreground block font-medium">Address</span>
                      <span className="text-[length:var(--text-body)] font-medium text-foreground">{contactInfo.address}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>
        {imageSrc && <ImagePanel src={imageSrc} alt={imageAlt} reduce={reduce} />}
      </div>
    </section>
  );
};

export default ContactDarkFormCard;
