import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="Tow Truck Richmond Hill"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "How It Works",
              href: "#story"
            },
            {
              name: "FAQ",
              href: "#faq-highlight-rows"
            },
            {
              name: "Contact",
              href: "#cta-checker-flag-1"
            }
          ]}
          cta={{
            text: "Call Now: 647-799-2459",
            href: "tel:647-799-2459"
          }}
          socials={[
            {
              text: "24/7 Dispatch",
              href: "tel:647-799-2459"
            },
            {
              text: "Service Area",
              href: "#cta-checker-flag-1"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="Tow Truck Richmond Hill"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "How It Works",
                  href: "#story"
                },
                {
                  text: "FAQs",
                  href: "#faq-highlight-rows"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Emergency Towing",
                  href: "#services"
                },
                {
                  text: "Roadside Assistance",
                  href: "#services"
                },
                {
                  text: "Flat Tire Change",
                  href: "#services"
                },
                {
                  text: "Battery Boost / Jump Start",
                  href: "#services"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "647-799-2459",
                  href: "tel:6477992459"
                },
                {
                  text: "info@towtruckrichmondhill.com",
                  href: "mailto:info@towtruckrichmondhill.com"
                },
                {
                  text: "1070 Major Mackenzie Dr E #5066, Richmond Hill, ON L4S 0B7",
                  href: "#cta-checker-flag-1"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 Tow Truck Richmond Hill. All rights reserved.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy Policy",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
