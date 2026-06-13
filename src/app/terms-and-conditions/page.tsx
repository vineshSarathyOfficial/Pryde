"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useMobileCheck } from "../hooks/useMobileCheck";

export default function TermsPage() {
  const router = useRouter();
  const isMobile = useMobileCheck();

  const slideVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  };

  const sections = [
    {
      title: "1. About Pryde Delivery",
      content: [
        "Pryde Delivery provides parcel pickup, delivery, logistics, transportation, and related services for individuals and businesses across India.",
      ],
    },

    {
      title: "2. Eligibility",
      content: [
        "Be at least 18 years of age.",
        "Provide accurate and complete information.",
        "Have the legal authority to enter into a binding agreement.",
      ],
    },

    {
      title: "3. User Responsibilities",
      content: [
        "Provide accurate sender and receiver details.",
        "Ensure parcels are properly packed.",
        "Comply with all applicable laws and regulations.",
        "Not send prohibited, illegal, dangerous, or restricted items.",
        "Users shall be solely responsible for the contents of the parcels they ship through Pryde Delivery.",
      ],
    },

    {
      title: "4. Prohibited Items",
      content: [
        "Explosives, firearms, ammunition, and weapons.",
        "Narcotics, illegal drugs, and controlled substances.",
        "Hazardous chemicals and flammable materials.",
        "Counterfeit products.",
        "Currency, precious metals, and valuable jewelry unless specifically approved.",
        "Perishable goods without prior approval.",
        "Any item prohibited under Indian law.",
        "Pryde Delivery reserves the right to inspect, refuse, suspend, or cancel shipments containing prohibited items.",
      ],
    },

    {
      title: "5. Booking and Delivery",
      content: [
        "Delivery timelines provided are estimates only.",
        "Pryde Delivery will make reasonable efforts to deliver shipments within the estimated timeframe.",
        "Delays caused by weather conditions, traffic, government actions, strikes, natural disasters, transportation disruptions, or other circumstances beyond our control shall not result in liability.",
      ],
    },

    {
      title: "6. Pricing and Payments",
      content: [
        "Delivery charges will be displayed before order confirmation.",
        "Prices may vary based on distance, weight, dimensions, location, and service type.",
        "Payments must be completed through approved payment methods.",
        "Pryde Delivery reserves the right to revise pricing at any time.",
      ],
    },

    {
      title: "7. Parcel Inspection",
      content: [
        "Pryde Delivery may inspect packages when required by law, safety regulations, or operational requirements.",
        "Failure to cooperate may result in cancellation of the shipment.",
      ],
    },

    {
      title: "8. Limitation of Liability",
      blackCard: true,
      content: [
        "To the maximum extent permitted by law:",
        "Pryde Delivery shall not be liable for indirect, incidental, special, or consequential damages.",
        "Liability for loss or damage of a shipment shall be limited to the declared value of the shipment or ₹5,000, whichever is lower, unless additional insurance has been purchased.",
        "Proof of value may be required for any claim.",
      ],
    },

    {
      title: "9. Claims and Disputes",
      content: [
        "Claims for lost or damaged shipments must be submitted within:",
        "7 days from the delivery date for damaged parcels.",
        "14 days from the expected delivery date for lost parcels.",
        "Claims submitted after these periods may not be accepted.",
      ],
    },

    {
      title: "10. Cancellation and Refunds",
      content: [
        "Customer Cancellation",
        "Orders may be cancelled before pickup.",
        "Cancellation charges may apply depending on service status.",
        "Refunds",
        "Refunds, if approved, will be processed within 7–10 business days through the original payment method.",
      ],
    },

    {
      title: "11. Privacy",
      content: [
        "Use of our Services is also governed by our Privacy Policy. By using the Services, you consent to the collection and processing of information as described therein.",
      ],
    },

    {
      title: "12. Service Availability",
      content: [
        "Pryde Delivery may modify, suspend, or discontinue any part of the Services at any time without prior notice.",
      ],
    },

    {
      title: "13. Termination",
      content: [
        "We reserve the right to suspend or terminate user accounts that:",
        "Violate these Terms.",
        "Engage in fraudulent activity.",
        "Misuse the platform.",
        "Cause harm to other users or the company.",
      ],
    },

    {
      title: "14. Force Majeure",
      content: [
        "Pryde Delivery shall not be liable for any failure or delay caused by circumstances beyond its reasonable control, including natural disasters, government restrictions, strikes, pandemics, transportation disruptions, or technical failures.",
      ],
    },

    {
      title: "15. Governing Law",
      blackCard: true,
      content: [
        "These Terms shall be governed by and construed in accordance with the laws of India.",
        "Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Chennai, Tamil Nadu, India.",
      ],
    },

    {
      title: "16. Changes to Terms",
      content: [
        "Pryde Delivery reserves the right to update these Terms at any time.",
        "Updated versions will be posted on this page with the revised effective date.",
      ],
    },
  ];

  if (isMobile) {
    return (
      <div className="bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key="terms"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={slideVariants}
            transition={{ duration: 0.3 }}
            className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-white"
          >
            <div className="flex-1 overflow-x-hidden overflow-y-auto px-4 pt-4">
              <div className="mb-8">
                <div className="mb-4 inline-flex rounded-full bg-[#F5F5F5] px-4 py-2 text-sm font-semibold text-black">
                  Terms & Conditions for Users
                </div>

                <h1 className="text-3xl leading-tight font-bold text-black">
                  Using
                  <br />
                  Pryde Delivery
                </h1>

                <p className="mt-4 text-base leading-7 text-[#6F6F6F]">
                  Last Updated: June 2026.
                </p>
                <p className="mt-4 text-justify text-base leading-7 text-[#6F6F6F]">
                  Welcome to Pryde Delivery (F2L Logistics Pvt Ltd). These Terms
                  and Conditions govern your access to and use of the Pryde
                  Delivery website, mobile applications, and services. By
                  accessing or using our Services, you agree to comply with and be
                  bound by these Terms.
                </p>
              </div>

              {sections.map((section) => (
                <div
                  key={section.title}
                  className="mb-8 rounded-[28px] bg-[#F7F7F7] p-5"
                >
                  <h2 className="mb-3 text-xl font-bold text-black">
                    {section.title}
                  </h2>

                  {Array.isArray(section.content) ? (
                    <div className="space-y-3 text-[15px] leading-7 text-[#5F5F5F]">
                      {section.content.map((item) => (
                        <div key={item} className="flex gap-3">
                          <span>•</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[15px] leading-7 text-[#5F5F5F]">
                      {section.content}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="shrink-0 border-t border-gray-100 bg-white p-4">
              <button
                onClick={() => router.back()}
                className="w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white"
              >
                I Understand
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // DESKTOP: Clean, full-screen elegant reader without WrapperComponent
  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 selection:bg-black selection:text-white">
      {/* Top Navbar */}
      {/* <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <button
            onClick={() => router.back()}
            className="group flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-black"
          >
            <svg
              className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </button>
          
          <span className="text-sm font-semibold text-gray-400">
            Pryde User Agreement
          </span>
        </div>
      </header> */}

      {/* Main Two-Column Doc View */}
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          
          {/* LEFT SIDEBAR: Sticky Document Info & TOC */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 lg:flex lg:flex-col lg:gap-8">
              
              {/* Info Block */}
              <div>
                <span className="inline-flex items-center rounded-full bg-black px-2.5 py-0.5 text-xs font-semibold text-white">
                  Terms & Conditions
                </span>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-black">
                  Pryde Delivery
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                  Effective: June 2026
                </p>
              </div>

              {/* Table of Contents */}
              <div className="hidden lg:block">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Table of Contents
                </p>
                <nav className="flex max-h-[40vh] flex-col gap-1 overflow-y-auto pr-2 scrollbar-thin">
                  {sections.map((sec) => (
                    <button
                      key={sec.title}
                      onClick={() => {
                        const el = document.getElementById(sec.title);
                        if (el) {
                          el.scrollIntoView({ behavior: "smooth", block: "center" });
                        }
                      }}
                      className="block w-full truncate text-left text-xs font-semibold text-gray-500 transition-colors hover:text-black hover:bg-gray-100/50 py-1.5 px-2 rounded-lg"
                    >
                      {sec.title}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Understand Button */}
              <div className="hidden lg:block">
                <button
                  onClick={() => router.back()}
                  className="w-full rounded-2xl bg-black py-4 px-6 text-sm font-bold text-white shadow-lg shadow-black/10 transition-all hover:bg-gray-800 hover:shadow-black/20 active:scale-[0.98]"
                >
                  I Understand & Accept
                </button>
              </div>

            </div>
          </aside>

          {/* RIGHT CONTENT PANE */}
          <section className="lg:col-span-3">
            
            {/* Header / Intro Card */}
            <div className="mb-8 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
              <p className="text-justify text-base leading-7 text-gray-600">
                Welcome to Pryde Delivery (F2L Logistics Pvt Ltd). These Terms
                and Conditions govern your access to and use of the Pryde
                Delivery website, mobile applications, and services. By
                accessing or using our Services, you agree to comply with and be
                bound by these Terms.
              </p>
            </div>

            {/* Document Sections */}
            <div className="space-y-6">
              {sections.map((section) => {
                const isBlack = section.blackCard;
                return (
                  <div
                    id={section.title}
                    key={section.title}
                    className={`rounded-3xl p-8 transition-all duration-300 hover:shadow-md ${
                      isBlack
                        ? "bg-black text-white border border-neutral-800 shadow-xl"
                        : "bg-white border border-gray-100 shadow-sm"
                    }`}
                  >
                    <h2 className={`mb-4 text-xl font-bold ${isBlack ? "text-white" : "text-black"}`}>
                      {section.title}
                    </h2>

                    {Array.isArray(section.content) ? (
                      <div className={`space-y-3 text-[15px] leading-7 ${isBlack ? "text-neutral-300" : "text-gray-600"}`}>
                        {section.content.map((item) => (
                          <div key={item} className="flex gap-3 items-start">
                            <span className={isBlack ? "text-yellow-500 font-bold" : "text-black font-bold"}>•</span>
                            <p className="text-justify">{item}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className={`text-[15px] leading-7 text-justify ${isBlack ? "text-neutral-300" : "text-gray-600"}`}>
                        {section.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Sticky Accept bar for Mobile/Tablet but shown on desktop footer just in case */}
            <div className="lg:hidden mt-8 rounded-2xl bg-white p-4 border border-gray-100 shadow-sm">
              <button
                onClick={() => router.back()}
                className="w-full rounded-xl bg-black py-4 text-center text-sm font-bold text-white"
              >
                I Understand & Accept
              </button>
            </div>

          </section>

        </div>
      </main>
    </div>
  );
}
