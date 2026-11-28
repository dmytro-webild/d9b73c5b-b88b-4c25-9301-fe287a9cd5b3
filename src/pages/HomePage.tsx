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
              description: "Instant SMS response sent automatically to any customer who calls when you're busy.",
              bullets: [
                "Sub-5 second automated SMS",
                "Never lose a caller lead again",
                "Custom message & booking links"
              ],
              cta: {
                text: "Learn more",
                href: "#contact-dark-form-card"
              }
            },
            {
              title: "Automations",
              description: "Streamlined workflow automations for lead generation, CRM sync, and Google reviews.",
              bullets: [
                "Lead routing & SMS alerts",
                "Automated review collection",
                "Calendly & CRM integration"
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
              description: "Streamline your operations with custom workflows. From lead capture to CRM entry and automated follow-ups, we build systems that save you hours of manual work every week."
            },
            {
              title: "Missed Call Text Back & Chatbots",
              description: "Never lose a potential client to a missed call. We implement automated text-back systems and intelligent chatbots that engage visitors, answer common questions, and book appointments 24/7."
            }
          ]}
          cta={{
            text: "Book a strategy call",
            href: "https://calendly.com/josiabatoni/30min"
          }}
        />
      </div>

      <div id="process" data-webild-section="FeaturesStepWashCards" data-webild-section-id="FeaturesStepWashCards-1" data-section="process" data-tone="deep">
        <FeaturesStepWashCards
          className="bg-transparent"
          tag="Process"
          title="Simple 4-Step Process"
          description="Collaborative and transparent process — clients always know where things are at, with no surprise bills. Delivered on time, on brief, and on budget."
          items={[
            {
              title: "1. Discovery call",
              description: "We learn your goals, target market, and competitive landscape during an initial conversation.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-women-browsing-tablet_23-2148407583.jpg",
              imageAlt: "Young women browsing on a tablet"
            },
            {
              title: "2. Strategy & design",
              description: "Custom wireframes and design concepts tailored to represent your brand and convert visitors.",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-busy-worker-watching-computer_23-2147670288.jpg",
              imageAlt: "Stylish busy worker watching computer"
            },
            {
              title: "3. Build & optimise",
              description: "Clean, fast website development with mobile-first responsiveness and built-in SEO optimisation.",
              imageSrc: "https://img.b2bpic.net/free-photo/green-screen-mockup-laptop-accountant-working-office_482257-126537.jpg",
              imageAlt: "Green screen mockup laptop next to accountant working in office"
            },
            {
              title: "4. Launch & support",
              description: "Go live with confidence, followed by managed Australian hosting, ongoing maintenance, and lead systems.",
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
          title="Cyans Agency — Built to Perform"
          description="This website is a direct example of our work — bespoke design, fast loading speeds, mobile-first responsiveness, and built-in SEO."
          linkLabel="cyansagency.com.au"
          ariaLabel="Cyans Agency showcase work"
          items={[
            {
              badge: "● Live Site",
              tag: "Live Showcase Site",
              title: "Cyans Agency Website",
              description: "Built for Cyan's Agency in Melbourne. Designed to demonstrate fast loading, crisp typography, custom responsive layout, and built-in lead automation.",
              bullets: [
                "Custom Responsive Design",
                "Australian Hosting",
                "Built-In On-Page SEO",
                "Lead Automation"
              ],
              href: "https://cyansagency.com.au",
              linkLabel: "cyansagency.com.au",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-laptop-table-glowing-screen-dark_169016-53642.jpg?_wi=2",
              imageAlt: "Cyans Agency Website Showcase"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="About" data-section="about" className="relative py-[var(--section-space)] text-foreground bg-background">
        <div className="mx-auto w-[var(--container)]">
          <div className="rounded-[var(--radius-card)] bg-card border border-border/60 p-[clamp(2rem,5vw,4rem)] text-card-foreground shadow-sm relative isolate overflow-hidden">
            <div className="flex flex-col items-center text-center max-w-[42rem] mx-auto">
              <span className="rounded-full bg-secondary px-4 py-1 text-[length:var(--text-label)] text-secondary-foreground mb-6 border border-border/40">
                About Cyan's Agency
              </span>
              <h2 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-[1.2] tracking-tight mb-6 text-balance font-bold">
                Websites built to get Australian businesses found
              </h2>
              <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground text-balance">
                Cyan's Agency is a Melbourne web studio that builds fast, SEO-optimised websites that help businesses rank higher on Google and turn visitors into enquiries. Every site comes with reliable Australian hosting, ongoing support and growth tools like lead capture and missed-call text-back, so the site keeps working after launch.
              </p>
              <div className="mt-6 text-[length:var(--text-small)] font-medium text-foreground/80">
                Josia Batoni · Founder · Melbourne, Australia
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a href="#contact-dark-form-card" className="btn-primary">
                  Start a conversation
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
              title: "How much does a website cost?",
              description: "Pricing for custom website builds depends on your project's scope, requirements, and functionality. All projects are transparently quoted upfront after a discovery call with no hidden fees or surprise costs."
            },
            {
              title: "How long does it take?",
              description: "Most website projects take between 2 to 4 weeks depending on complexity, initial requirements, and feedback turnaround. We provide a clear timeline before starting every project."
            },
            {
              title: "What is missed-call text-back?",
              description: "Missed-call text-back automatically sends an instant, personalized text message to any customer who calls your business phone when you can't answer."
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
