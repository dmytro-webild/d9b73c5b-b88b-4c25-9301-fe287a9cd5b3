import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FeaturesStepWashCards from "@/components/sections/features/FeaturesStepWashCards";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill label="cyans agency" />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Melbourne · Web Design & Hosting"
          title="SEO websites that rank higher and get you more leads"
          description="We build custom websites for Melbourne and Australian businesses that help you show up on Google and turn visitors into clients."
          primaryButton={{
            text: "Book a free consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
          secondaryButton={{
            text: "Explore services",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/top-view-laptop-table-glowing-screen-dark_169016-53642.jpg?_wi=1"
          imageAlt="laptop on desk in dark room"
          introDelay={1.2}
          kpis={[]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Services"
          title="Web Design, Map Rankings & Automations"
          description="Tailored web design, local SEO, and lead automation solutions for Melbourne tradies and local businesses."
          items={[
            {
              title: "Websites",
              description: "Bespoke, conversion-focused websites built to turn visitors into paying clients.",
              bullets: [
                "Custom responsive design & UX",
                "Fast load speeds (Core Web Vitals)",
                "Built-in on-page SEO"
              ],
              cta: {
                text: "Learn more",
                href: "#contact-dark-form-card"
              }
            },
            {
              title: "Google Business Profile setup",
              description: "Complete Google Business Profile setup, verification, and local map pack optimization.",
              bullets: [
                "Top 3 local map pack ranking",
                "Review generation funnels",
                "Local suburb & category setup"
              ],
              cta: {
                text: "Learn more",
                href: "#contact-dark-form-card"
              }
            },
            {
              title: "Missed-call text-back",
              description: "Instant SMS response system so you never lose a job when you can't answer the phone.",
              bullets: [
                "Instant automated SMS response",
                "24/7 lead capture while working",
                "Custom reply message per service"
              ],
              cta: {
                text: "Learn more",
                href: "#contact-dark-form-card"
              }
            },
            {
              title: "Automations",
              description: "Workflow automations that connect your forms, CRM, booking apps, and client follow-ups.",
              bullets: [
                "Automated lead routing & alerts",
                "Calendar booking integrations",
                "Review collection on autopilot"
              ],
              cta: {
                text: "Learn more",
                href: "#contact-dark-form-card"
              }
            }
          ]}
          secondaryItems={[
            {
              title: "Business Automation",
              description: "Streamline operations with custom workflows; we build systems that save you hours from lead capture to automatic CRM entry."
            },
            {
              title: "Missed Call Text Back & Chatbots",
              description: "We implement automated text-back systems to engage callers instantly 24/7 when busy."
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="FeaturesStepWashCards" data-webild-section-id="FeaturesStepWashCards-1" data-section="process" data-tone="deep">
        <FeaturesStepWashCards
          className="bg-transparent"
          tag="Process"
          title="Simple 4-Step Process"
          description="Collaborative and transparent web design delivery with fixed scope and clear timelines."
          items={[
            {
              title: "1. Discovery Call",
              description: "We learn your business goals, target audience, and Melbourne local market competition.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-women-browsing-tablet_23-2148407583.jpg",
              imageAlt: "Young women browsing on a tablet"
            },
            {
              title: "2. Strategy & Design",
              description: "Custom wireframes and design concepts tailored to convert your website visitors.",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-busy-worker-watching-computer_23-2147670288.jpg",
              imageAlt: "Stylish busy worker watching computer"
            },
            {
              title: "3. Build & Optimise",
              description: "Fast, mobile-first web development with clean code and built-in SEO.",
              imageSrc: "https://img.b2bpic.net/free-photo/green-screen-mockup-laptop-accountant-working-office_482257-126537.jpg",
              imageAlt: "Green screen mockup laptop next to accountant working in office"
            },
            {
              title: "4. Launch & Support",
              description: "Go live with reliable Australian hosting, lead automation systems, and maintenance.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-analyst-reviewing-business-data-pc-copy-space-screen_482257-118632.jpg",
              imageAlt: "Female analyst reviewing business data on pc next to copy space screen"
            }
          ]}
          cta={{
            text: "Book a free consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
        />
      </div>

      <div id="work" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="work">
        <GalleryTiltCards
          tag="Work"
          title="Recent Work & Portfolio"
          description="Selected web design and automation projects built for Melbourne and Australian businesses. This website is a direct example of our work."
          linkLabel="Explore project"
          ariaLabel="Recent work and portfolio showcase"
          items={[
            {
              title: "Trades & Services Web Design",
              tag: "Web Design",
              description: "Custom, mobile-first website designed for a Melbourne plumbing & trade business to convert local search traffic into direct calls.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-laptop-table-glowing-screen-dark_169016-53642.jpg?_wi=2",
              imageAlt: "Top view laptop table glowing screen dark"
            },
            {
              title: "Local Suburb Map Pack Setup",
              tag: "Local SEO",
              description: "Google Business Profile optimization and suburb targeting helping Melbourne clients rank in top map results.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-computer-scientist-data-center-uses-ai-tablet_482257-121074.jpg",
              imageAlt: "Close up computer scientist data center"
            },
            {
              title: "Automated SMS Lead Capture",
              tag: "Automations",
              description: "Missed-call text-back system integrated with website contact forms for instant 24/7 lead responses.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-hands-holding-smartphone_23-2150671593.jpg",
              imageAlt: "High angle hands holding smartphone"
            },
            {
              title: "Business Workflow Integrations",
              tag: "Business Systems",
              description: "Connecting website inquiries directly to CRM and automated booking tools to eliminate manual admin.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-presenting-invisible-hologram-projecting-from-tablet-advanced-technology_53876-105191.jpg",
              imageAlt: "Businessman presenting invisible hologram"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="About" data-section="about" className="relative py-[var(--section-space)] text-foreground bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="rounded-[var(--radius-card)] bg-card border border-border/60 p-[clamp(2rem,5vw,4rem)] text-card-foreground shadow-sm relative isolate overflow-hidden">
            <div className="flex flex-col items-center text-center max-w-[42rem] mx-auto">
              <span className="rounded-full bg-secondary px-4 py-1 text-[length:var(--text-label)] text-secondary-foreground mb-6">
                About
              </span>
              <h2 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-[1.2] tracking-tight mb-6 text-balance">
                Melbourne Web Design & Automation Agency
              </h2>
              <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground text-balance">
                We build custom websites and automated systems for Melbourne and Australian businesses to help them get found on Google, capture more leads, and save time.
              </p>
              <div className="mt-4 text-[length:var(--text-small)] font-medium text-foreground/80">
                Josia Batoni · Founder · Melbourne, Australia
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a href="https://calendly.com/josiabatoni/30min" className="btn-primary">
                  Book a free consultation
                </a>
                <a href="#services" className="btn-secondary bg-background">
                  Explore services
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="faq" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq">
        <FaqTrayAccordion
          tag="FAQ"
          title="Frequently Asked Questions"
          items={[
            {
              title: "How long does a website take?",
              description: "Most projects are completed within 4 to 6 weeks depending on your requirements and custom features."
            },
            {
              title: "What is included in hosting?",
              description: "We provide high-performance, managed Australian hosting to keep your website fast, secure, and online."
            },
            {
              title: "Can I update the content myself?",
              description: "Yes, every website is built so you can easily manage and update text, photos, and project details."
            },
            {
              title: "Do you offer ongoing local SEO?",
              description: "Yes, we offer local SEO packages and Google Business Profile optimization to keep your business ranking high."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Have a project question?",
            description: "Speak directly with our team about your Melbourne website or automation goals.",
            cta: {
              text: "Book a consultation",
              href: "https://calendly.com/josiabatoni/30min"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/top-view-laptop-table-glowing-screen-dark_169016-53642.jpg?_wi=3",
            imageAlt: "Melbourne web design consultation"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Ready to grow your Melbourne business?"
          formTitle="Send a message"
          fields={{
            name: "Full Name",
            email: "Email Address",
            company: "Business Name",
            message: "Project Details"
          }}
          placeholders={{
            name: "Your Name",
            email: "hello@cyansagency.com",
            company: "Melbourne Business Name",
            message: "Tell us about your website or automation project."
          }}
          submitText="Book Strategy Call"
          successText="Thank you! We will contact you within 24 hours."
          imageSrc="https://img.b2bpic.net/free-photo/job-occupation-overwork-close-up-tired-young-good-looking-engineer-girl-with-dark-hair-striped-clothes-lying-hands-office-suffering-from-headache-after-long-work-day_176420-8545.jpg"
          imageAlt="Tired engineer girl lying on hands in office after long work day"
        />
      </div>
    </>
  );
}
