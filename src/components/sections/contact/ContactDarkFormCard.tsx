import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Mail, MapPin, Phone } from "lucide-react";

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
  ariaLabel?: string;
  className?: string;
};

const ContactDarkFormCard = ({
  title,
  description,
  cta,
  contactInfo,
  ariaLabel,
  className,
}: ContactDarkFormCardProps) => {
  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-[#F7F7F9] py-16 sm:py-24 text-[#2E2E2E]", className)}>
      <div className="mx-auto w-[var(--container)] max-w-5xl flex flex-col items-center text-center">
        {/* Large Closing Statement */}
        <h2 className="font-[family-name:var(--font-heading)] text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight mb-8 sm:mb-12">
          <span className="inline-block overflow-hidden py-1">
            <span
              data-reveal
              style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
              className="reveal-word inline-block"
            >
              That's Cyan's<span className="text-[#FF0099]">.</span>
            </span>
          </span>
        </h2>

        {/* Contact Card */}
        <div
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="reveal-item w-full rounded-3xl bg-white p-8 sm:p-12 border border-neutral-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center gap-8"
        >
          {description && (
            <p className="text-lg sm:text-2xl font-medium text-[#666666] max-w-2xl text-balance">
              {description}
            </p>
          )}

          {cta && (
            <div>
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pink-shimmer group inline-flex items-center gap-3 rounded-full bg-[#FF0099] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-[#E00087] active:scale-95"
              >
                <span>{cta.text}</span>
                <span className="text-xl font-bold transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </a>
            </div>
          )}

          {contactInfo && (
            <div className="w-full border-t border-neutral-200/70 pt-8 mt-2">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                {contactInfo.email && (
                  <div className="flex flex-col items-center gap-2 group/item">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FF0099]/10 text-[#FF0099] transition-transform duration-200 group-hover/item:scale-110">
                      <Mail className="size-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#666666] uppercase tracking-wider">Email</span>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm sm:text-base font-bold text-[#2E2E2E] hover:text-[#FF0099] transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                )}

                {contactInfo.phone && (
                  <div className="flex flex-col items-center gap-2 group/item">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FF0099]/10 text-[#FF0099] transition-transform duration-200 group-hover/item:scale-110">
                      <Phone className="size-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#666666] uppercase tracking-wider">Phone</span>
                    <a
                      href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
                      className="text-sm sm:text-base font-bold text-[#2E2E2E] hover:text-[#FF0099] transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                )}

                {(contactInfo.address || contactInfo.location) && (
                  <div className="flex flex-col items-center gap-2 group/item">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-[#FF0099]/10 text-[#FF0099] transition-transform duration-200 group-hover/item:scale-110">
                      <MapPin className="size-5" />
                    </div>
                    <span className="text-xs font-semibold text-[#666666] uppercase tracking-wider">Location</span>
                    <span className="text-sm sm:text-base font-bold text-[#2E2E2E]">
                      {contactInfo.address ?? contactInfo.location}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactDarkFormCard;
