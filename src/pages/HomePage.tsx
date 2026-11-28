import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FeaturesStepWashCards from "@/components/sections/features/FeaturesStepWashCards";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="cyans agency"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Melbourne Web Design"
          title="SEO websites that rank higher and get leads"
          description="I build custom websites for Melbourne businesses that rank on Google and turn visitors into paying clients."
          primaryButton={{
            text: "Book Consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/top-view-laptop-table-glowing-screen-dark_169016-53642.jpg"
          imageAlt="laptop on desk in dark room"
          introDelay={1.2}
          kpis={[
            {
              label: "Google Map Rank",
              value: "Top 3",
              delta: "+12 pts",
              trend: [
                2,
                4,
                5,
                7,
                8,
                10
              ]
            },
            {
              label: "Page Load Speed",
              value: "99/100",
              delta: "+45%"
            },
            {
              label: "Lead Conversion",
              value: "3.8x",
              trend: [
                1,
                2,
                2,
                3,
                4,
                5
              ]
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Services"
          title="Web Design, Map Rankings & Automations"
          description="Tailored web design, local SEO, and lead automation solutions for Melbourne tradies and local businesses."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/high-angle-desk-concept-with-copy-space_23-2148459647.jpg"
          items={[
            {
              tag: "Web Sites",
              title: "Conversion Web Design",
              description: "Bespoke fast sites built to turn visitors into paying clients.",
              tags: [
                "Custom UX",
                "Fast Load",
                "Local SEO"
              ]
            },
            {
              title: "Google Map Rankings",
              description: "Complete business profile optimization for local map pack ranking.",
              value: "#1",
              valueLabel: "local search objective"
            },
            {
              title: "Missed Call Text Back",
              description: "Instant automated SMS sent to callers when you cannot answer.",
              imageSrc: "https://img.b2bpic.net/free-photo/incoming-call-screen-from-happy-new-year-close-up_169016-41502.jpg",
              imageAlt: "Incoming call screen from happy new year close up"
            },
            {
              title: "Workflow Automations",
              description: "Connect lead capture CRM sync and automated review funnels.",
              rows: [
                {
                  label: "Instant Lead Alerts",
                  value: "<5 sec"
                },
                {
                  label: "Automated Reviews",
                  value: "Active"
                },
                {
                  label: "CRM Booking Sync",
                  value: "Live"
                }
              ]
            },
            {
              title: "Business Systems",
              description: "Custom digital workflows that save manual admin hours every week.",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-presenting-invisible-hologram-projecting-from-tablet-advanced-technology_53876-105191.jpg",
              imageAlt: "Businessman presenting invisible hologram projecting from tablet advanced technology"
            },
            {
              title: "Core Vitals Speed",
              description: "Optimized mobile performance and clean development for fast loading.",
              value: "100%",
              valueLabel: "performance focus"
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="Efficiency"
          title="Built for backend speed"
          description="Never lose a client again with custom workflows and intelligent lead capture systems."
          linkLabel="Explore all services"
          ariaLabel="Backend automation and lead capture showcase"
          items={[
            {
              title: "Business Automation",
              tag: "Workflow",
              date: "2026",
              description: "Streamline operations with custom workflows, from lead capture to automatic CRM entry.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-menu-augmented-reality_1134-209.jpg",
              imageAlt: "Hand menu  augmented reality"
            },
            {
              title: "Missed Call Text Back",
              tag: "SMS System",
              date: "2026",
              description: "Implement automated text-back systems to engage callers instantly 24/7 when busy.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-hands-holding-smartphone_23-2150671593.jpg",
              imageAlt: "High angle hands holding smartphone"
            },
            {
              title: "CRM Data Sync",
              tag: "Integration",
              date: "2026",
              description: "Keep client details flowing smoothly between website leads and your business management tools.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/company-administrator-doing-presentation-shareholders-using-finance-graphs-digital-dashboard_482257-136398.jpg",
              imageAlt: "Company administrator doing presentation to shareholders using finance graphs digital dashboard on"
            },
            {
              title: "Map Optimization",
              tag: "Local SEO",
              date: "2026",
              description: "Stay visible in the Melbourne local map pack with targeted suburb optimization.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-computer-scientist-data-center-uses-ai-tablet_482257-121074.jpg",
              imageAlt: "Close up of computer scientist in data center uses AI on tablet"
            },
            {
              title: "Review Generation",
              tag: "Reviews",
              date: "2026",
              description: "Automatically gather positive Google reviews from satisfied clients right after service delivery.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/senior-woman-working-her-tablet-cafe_23-2149260271.jpg",
              imageAlt: "Senior woman working on her tablet at a cafe"
            },
            {
              title: "Instant Lead Alerts",
              tag: "Alerts",
              date: "2026",
              description: "Receive immediate SMS notifications whenever a potential customer fills out an inquiry form.",
              href: "#services",
              imageSrc: "https://img.b2bpic.net/free-photo/adult-person-working-home-late-night_23-2150064922.jpg",
              imageAlt: "Adult person working at home late at night"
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
              description: "Learn your business goals, target audience, and Melbourne local market competition.",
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
            text: "Book a Consultation",
            href: "#contact-dark-form-card"
          }}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Client Results"
          title="What Melbourne business owners say"
          items={[
            {
              company: "Apex Plumbing Vic",
              quote: "The missed-call text-back system saved three major jobs in our first week. Combined with our new fast website, local inquiries doubled.",
              name: "Liam Murphy",
              role: "Owner, Apex Plumbing",
              imageSrc: "https://img.b2bpic.net/free-photo/food-delivery-application-online-grocery-contactless-shopping-covid-concept-amused-funny-courier_1258-85051.jpg",
              imageAlt: "Food delivery application online grocery contactless shopping and covid concept amused funny courier...",
              stats: [
                {
                  label: "Lead conversion",
                  value: "+140%"
                },
                {
                  label: "Missed calls saved",
                  value: "18 per week"
                }
              ]
            },
            {
              company: "Bayside Electrical",
              quote: "We reached the top 3 Google map pack in Melbourne within two months. The automated review collection brings in fresh client reviews on autopilot.",
              name: "Rachel Morales",
              role: "Operations Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-beautiful-brunette-woman-sitting-kitchen-floor-home-holding-digital-tablet_1258-201718.jpg",
              imageAlt: "Portrait of young beautiful brunette woman sitting on kitchen floor at home holding digital tablet",
              stats: [
                {
                  label: "Google map rank",
                  value: "Top 3 local"
                },
                {
                  label: "Monthly leads",
                  value: "3x increase"
                }
              ]
            },
            {
              company: "Metro Roofing Co",
              quote: "Cyans Agency overhauled our website and set up automatic CRM routing. Our response time went down to seconds and project bookings are up.",
              name: "Jacob Carter",
              role: "Managing Director",
              imageSrc: "https://img.b2bpic.net/free-photo/boring-young-male-journalist-creating-article-web-issue-working-freelance-using-laptop_343059-1262.jpg",
              imageAlt: "Boring young male journalist creating article for web issue working on freelance using laptop",
              stats: [
                {
                  label: "Response time",
                  value: "< 5 seconds"
                },
                {
                  label: "Admin hours saved",
                  value: "10 hrs/week"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Q&A"
          title="Clear answers before"
          highlight="starting"
          items={[
            {
              title: "How long does a website take?",
              description: "Most projects are completed within 4 to 6 weeks depending on your requirements and custom features."
            },
            {
              title: "What is included in hosting?",
              description: "I provide high-performance, managed Australian hosting to keep your website fast, secure, and online."
            },
            {
              title: "Can I update the content myself?",
              description: "Yes, every website is built so you can easily manage and update text, photos, and project details."
            },
            {
              title: "Do you offer ongoing local SEO?",
              description: "Yes, I offer local SEO packages and Google Business Profile optimization to keep your business ranking high."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Have a custom question?",
            description: "Speak directly with Chloe Ramirez, Web Lead in Melbourne, about your business goals.",
            cta: {
              text: "Book a call",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/young-content-creator-filming-video-about-bluetooth-speakers_482257-118788.jpg",
            imageAlt: "Young content creator filming video about bluetooth speakers"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Ready to grow your Melbourne business?"
          formTitle="Send us a message"
          fields={{
            name: "Full Name",
            email: "Email Address",
            company: "Business Name",
            message: "Project Details"
          }}
          placeholders={{
            name: "Chloe Ramirez",
            email: "hello@cyansagency.com",
            company: "Melbourne Business Name",
            message: "Tell us about your website or automation project."
          }}
          submitText="Book Strategy Call"
          successText="Thank you! We will contact you within 24 hours."
          imageSrc="https://img.b2bpic.net/free-photo/job-occupation-overwork-close-up-tired-young-good-looking-engineer-girl-with-dark-hair-striped-clothes-lying-hands-office-suffering-from-headache-after-long-work-day_176420-8545.jpg"
          imageAlt="Job occupation and overwork. Close up of tired young good-looking engineer girl with dark hair in striped clothes lying on hands in office, suffering from headache after long work day."
        />
      </div>
    </>
  );
}
