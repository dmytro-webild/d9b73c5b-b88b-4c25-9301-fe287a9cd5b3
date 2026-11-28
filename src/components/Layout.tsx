import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="deep" data-pattern="glow">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="cyans agency"
          logoSrc="https://storage.googleapis.com/webild/users/user_3FwL5pfkeyOX14T98rYzVwLBGK9/uploaded-1795842963244-8hqpryel.png"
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
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          cta={{
            text: "Book Consultation",
            href: "https://calendly.com/josiabatoni/30min"
          }}
          introDelay={0.2}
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
                  text: "Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Instagram",
                  href: "https://www.instagram.com/cyans.agency/"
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
