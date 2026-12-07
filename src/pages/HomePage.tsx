import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import ProcessStickyChapters from "@/components/sections/features/ProcessStickyChapters";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import CtaCheckerFlag from "@/components/sections/statement/CtaCheckerFlag";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Stuck on the Road? Call Now"
          description="24/7 towing and roadside assistance in Richmond Hill and the GTA. Fair rates, no hidden fees, and rapid local dispatch."
          stats={[
            {
              value: "24/7",
              label: "Service"
            },
            {
              value: "15+",
              label: "Fleet Trucks"
            },
            {
              value: "10+",
              label: "Years Local"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/woman-placing-emergency-sign_23-2148257990.jpg"
          imageAlt="tow truck operating at night"
          primaryButton={{
            text: "Call 647-799-2459",
            href: "tel:6477992459"
          }}
          secondaryButton={{
            text: "Our Services",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Roadside Support You Can Rely On"
          items={[
            {
              title: "Emergency Towing",
              description: "Safe, reliable towing for all vehicle types, available 24 hours a day.",
              meta: "24/7 Availability",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/young-blonde-woman-standing-near-broken-car-with-popped-hood-talking-her-mobile-phone-while-waiting-help_496169-358.jpg",
              imageAlt: "Young blonde woman standing near broken car with popped hood talking on her mobile phone while waiting for help."
            },
            {
              title: "Roadside Assistance",
              description: "Stuck on the road? We help get you moving safely.",
              meta: "Fast Response",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-automobile-mechanic-composition_23-2147881353.jpg",
              imageAlt: "Modern automobile mechanic composition"
            },
            {
              title: "Flat Tire Change",
              description: "Quick and professional spare tire installation by our experienced local team.",
              meta: "Local Service",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-woman-working-outdoors_23-2149891088.jpg",
              imageAlt: "Full shot woman working outdoors"
            },
            {
              title: "Battery Boost Service",
              description: "Fast battery jump start service to get your engine running again.",
              meta: "Prompt Dispatch",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-happy-man-checking-car_23-2148332944.jpg",
              imageAlt: "Front view happy man checking a car"
            },
            {
              title: "Lockout Service",
              description: "Safe key retrieval service when you are locked out of your vehicle.",
              meta: "No Hidden Fees",
              href: "#cta-checker-flag-1",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-man-driving-car_23-2148514905.jpg",
              imageAlt: "Modern man driving car"
            }
          ]}
          viewText="Call"
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="Transparent Local Service Rates"
          ariaLabel="Towing and roadside pricing options"
          items={[
            {
              name: "Local Towing",
              price: "Fair Rate",
              period: "24/7 service",
              description: "Fast towing for cars and light trucks in Richmond Hill.",
              features: [
                "30 to 60 min arrival",
                "Local GTA transport",
                "No hidden charges"
              ],
              cta: {
                text: "Call 647-799-2459",
                href: "#cta-checker-flag-1"
              },
              featured: false
            },
            {
              name: "Roadside Help",
              price: "Flat Rate",
              period: "Any time",
              description: "Quick battery boosts, flat tire changes, and car lockouts.",
              features: [
                "Jump start service",
                "Flat tire change",
                "Vehicle lockout help"
              ],
              cta: {
                text: "Call 647-799-2459",
                href: "#cta-checker-flag-1"
              },
              featured: true
            },
            {
              name: "Emergency Tow",
              price: "Call Us",
              period: "24/7 dispatch",
              description: "Immediate assistance when stuck on major highways or roads.",
              features: [
                "Priority dispatch",
                "Fleet of 15+ trucks",
                "All GTA areas"
              ],
              cta: {
                text: "Call 647-799-2459",
                href: "#cta-checker-flag-1"
              },
              featured: false
            }
          ]}
        />
      </div>

      <div id="story" data-webild-section="ProcessStickyChapters" data-webild-section-id="ProcessStickyChapters-1" data-section="story" data-scene>
        <ProcessStickyChapters
          items={[
            {
              title: "Call us",
              description: "Call 647-799-2459 to speak directly with our local dispatcher. We confirm your exact location and service needs right away.",
              imageSrc: "https://img.b2bpic.net/free-photo/urban-transport-concept-with-vehicles_23-2148996406.jpg",
              imageAlt: "flatbed truck carrying vehicle"
            },
            {
              title: "Fast dispatch",
              description: "We pinpoint your position in Richmond Hill or across the GTA and send the closest unit from our fleet of 15+ trucks.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-talking-phone_23-2148258002.jpg",
              imageAlt: "Man talking on the phone"
            },
            {
              title: "Back on track",
              description: "Our local driver arrives typically within 30 to 60 minutes to perform your tow, battery boost, tire change, or lockout service.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-female-mechanic-changing-car-wheels_23-2148327561.jpg",
              imageAlt: "High angle female mechanic changing car wheels"
            }
          ]}
          ariaLabel="How we get you moving"
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="What Local Drivers Say"
          ariaLabel="Customer testimonials"
          items={[
            {
              quote: "They arrived fast on Major Mackenzie Drive and had my car unlocked with *no hidden fees*.",
              name: "Grace Okafor",
              role: "Driver, Richmond Hill",
              imageSrc: "https://img.b2bpic.net/free-photo/truck-driver-talking-phone-while-driving_342744-283.jpg",
              imageAlt: "Truck driver talking on the phone while driving"
            },
            {
              quote: "Their 24/7 service came through when my battery died. The driver arrived with a *fleet truck in 30 minutes*.",
              name: "Jacob Murphy",
              role: "Commuter, Markham",
              imageSrc: "https://img.b2bpic.net/free-photo/man-doing-professional-home-cleaning-service_23-2150358942.jpg",
              imageAlt: "Man doing professional home cleaning service"
            },
            {
              quote: "Fast flat tire replacement in the GTA with *transparent fair rates* exactly as promised over the phone.",
              name: "Holly Bennett",
              role: "Motorist, Vaughan",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-casual-outfit-walking-street_1303-24901.jpg",
              imageAlt: "Young woman in casual outfit walking in the street"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Clear answers before you call"
          items={[
            {
              title: "Are your towing services available 24 hours a day?",
              description: "Yes, we operate 24 hours a day, 7 days a week, 365 days a year across Richmond Hill and the Greater Toronto Area."
            },
            {
              title: "How fast will a tow truck arrive at my location?",
              description: "With a fleet of 15+ trucks, our typical arrival time in Richmond Hill is 30 to 60 minutes, aiming for under 30."
            },
            {
              title: "How do you calculate service pricing and fees?",
              description: "We offer fair rates with no hidden fees, giving you clear details upfront before we dispatch a driver."
            },
            {
              title: "How long has Tow Truck Richmond Hill been operating?",
              description: "We have been providing dependable local towing and roadside assistance in Richmond Hill for more than 10 years."
            }
          ]}
          ariaLabel="Frequently Asked Questions"
        />
      </div>

      <div id="cta-checker-flag-1" data-webild-section="CtaCheckerFlag" data-webild-section-id="CtaCheckerFlag-1" data-section="cta-checker-flag-1">
        <CtaCheckerFlag
          title="Need fast roadside assistance in Richmond Hill?"
          primaryCta={{
            text: "Call 647-799-2459",
            href: "tel:6477992459"
          }}
          secondaryCta={{
            text: "Email dispatch",
            href: "mailto:info@towtruckrichmondhill.com"
          }}
        />
      </div>
    </>
  );
}
