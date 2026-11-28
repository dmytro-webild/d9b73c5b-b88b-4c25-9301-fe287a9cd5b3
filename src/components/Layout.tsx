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
              href: "#work"
            },
            {
              name: "About",
              href: "#about"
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
                  text: "Websites",
                  href: "#services"
                },
                {
                  text: "Google Business Profile setup",
                  href: "#services"
                },
                {
                  text: "Missed-call text-back",
                  href: "#services"
                },
                {
                  text: "Automations",
                  href: "#services"
                }
              ]
            },
            {
              title: "Agency",
              links: [
                {
                  text: "Process",
                  href: "#process"
                },
                {
                  text: "Work",
                  href: "#work"
                },
                {
                  text: "About",
                  href: "#about"
                },
                {
                  text: "FAQ",
                  href: "#faq"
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
                  text: "Melbourne, Australia",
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
