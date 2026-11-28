import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="deep" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="cyans agency"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Work",
              href: "#gallery-tilt-cards"
            },
            {
              name: "About",
              href: "#home"
            },
            {
              name: "Book",
              href: "#contact-dark-form-card"
            }
          ]}
          cta={{
            text: "Book Consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="deep" data-pattern="glow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="cyans agency"
          wordmark="cyans agency"
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Web Design",
                  href: "#services"
                },
                {
                  text: "Google Map Rankings",
                  href: "#services"
                },
                {
                  text: "Missed-Call Text-Back",
                  href: "#services"
                },
                {
                  text: "Workflow Automations",
                  href: "#gallery-tilt-cards"
                }
              ]
            },
            {
              title: "Agency",
              links: [
                {
                  text: "Our Process",
                  href: "#process"
                },
                {
                  text: "Live Work Showcase",
                  href: "#home"
                },
                {
                  text: "Frequently Asked Questions",
                  href: "#faq-tray-accordion-1"
                }
              ]
            },
            {
              title: "Consultation",
              links: [
                {
                  text: "Book Strategy Call",
                  href: "https://calendly.com/josiabatoni/30min"
                },
                {
                  text: "Get in Touch",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@cyansagency.com",
                  href: "mailto:hello@cyansagency.com"
                },
                {
                  text: "Melbourne VIC, Australia",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Mon-Fri: 9:00 AM - 5:00 PM AEST",
                  href: "#contact-dark-form-card"
                }
              ]
            }
          ]}
          copyright="© 2026 Cyans Agency. Based in Melbourne."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
