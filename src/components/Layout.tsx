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
              title: "Navigation",
              links: [
                {
                  text: "Services",
                  href: "#services"
                },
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
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Contact",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Instagram",
                  href: "https://instagram.com"
                }
              ]
            }
          ]}
          copyright="© 2026 Cyan's Agency"
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
