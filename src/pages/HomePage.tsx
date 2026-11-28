import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import StatementBand from "@/components/sections/statement/StatementBand";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import FeaturesStepWashCards from "@/components/sections/features/FeaturesStepWashCards";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      {/* (1) HERO */}
      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          tag="Melbourne · Web Design & Automations"
          title="We build websites. We build businesses."
          description="For Melbourne businesses that want more."
          primaryButton={{
            text: "Book a free consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
          introDelay={0}
        />
      </div>

      {/* (2) BOLD STATEMENT BAND */}
      <div id="statement" data-webild-section="StatementBand" data-webild-section-id="StatementBand-1" data-section="statement">
        <StatementBand statement="Websites that rank. Systems that follow up. Work that grows." />
      </div>

      {/* (3) THE WORK / SERVICES GRID */}
      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services">
        <FeaturesBentoWidgets
          tag="Services"
          title="The work."
          description="Everything your business needs to show up, win trust, and convert leads online."
          items={[
            {
              tag: "Design & Build",
              title: "Website design & development",
              description: "Bespoke, high-converting websites engineered to turn visitors into paying clients.",
              bullets: [
                "Custom responsive layout & UX",
                "Fast Core Web Vitals performance",
                "Built-in conversion strategy"
              ]
            },
            {
              tag: "Hosting",
              title: "Hosting",
              description: "Ultra-fast Australian high-performance hosting with 99.9% uptime and daily automated backups.",
              bullets: [
                "Australian servers",
                "SSL certificate included",
                "Daily automated backups"
              ]
            },
            {
              tag: "Local SEO",
              title: "SEO & Google Business Profile",
              description: "Complete Google Business Profile setup, verification, and local map pack optimisation to get you found on Google.",
              bullets: [
                "Top 3 local map rankings",
                "Suburb targeting strategy",
                "On-page technical SEO"
              ]
            },
            {
              tag: "Support",
              title: "Ongoing maintenance",
              description: "Security updates, performance monitoring, content edits, and technical support so your site stays fast and secure.",
              bullets: [
                "Security & plugin updates",
                "Content edits & tweaks",
                "Continuous uptime monitoring"
              ]
            },
            {
              tag: "Systems",
              title: "Automations",
              description: "Lead capture, CRM sync, instant missed-call text-back, and automated Google review systems.",
              bullets: [
                "Missed-call text-back",
                "Lead capture & CRM sync",
                "Google review collection"
              ]
            }
          ]}
          cta={{
            text: "Book a free consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
        />
      </div>

      {/* (4) NUMBERED SERVICE / PROCESS LIST */}
      <div id="process" data-webild-section="FeaturesStepWashCards" data-webild-section-id="FeaturesStepWashCards-1" data-section="process">
        <FeaturesStepWashCards
          tag="How We Work"
          title="Our proven 4-step system"
          description="A clear, transparent process built for speed, quality, and measurable business results."
          items={[
            {
              title: "Discovery & Strategy",
              description: "We analyze your business goals, target audience, and local Melbourne competitors to build a clear roadmap."
            },
            {
              title: "Custom Web Design & Build",
              description: "Tailored, mobile-first website builds designed to rank on Google and convert traffic into leads."
            },
            {
              title: "Local SEO & Business Automations",
              description: "Complete Google map pack setup, missed-call text-back automation, and automated CRM workflows."
            },
            {
              title: "Launch & Ongoing Growth",
              description: "Seamless site launch with managed Australian hosting, maintenance, and continuous optimization."
            }
          ]}
          cta={{
            text: "Book a free consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
        />
      </div>

      {/* (5) FAQ */}
      <div id="faq" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq">
        <FaqTrayAccordion
          tag="FAQ"
          title="Good questions, clearly answered."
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
            },
            {
              title: "How do automations work for my business?",
              description: "We connect your website forms, missed phone calls, and CRM into automated background workflows so you never lose a client lead."
            }
          ]}
        />
      </div>

      {/* (6) CLOSING STATEMENT & CONTACT DETAILS */}
      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="That's Cyan's."
          description="Book a free 1-on-1 consultation to discuss your business goals and website strategy."
          cta={{
            text: "Book a free consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
          contactInfo={{
            agency: "Cyan's Agency",
            email: "hello@cyansagency.com.au",
            phone: "0410 904 201",
            location: "Templestowe Lower VIC 3107",
            address: "Templestowe Lower VIC 3107"
          }}
        />
      </div>
    </>
  );
}
