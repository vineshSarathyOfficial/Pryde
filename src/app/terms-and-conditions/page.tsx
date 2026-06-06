"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function TermsPage() {
  const router = useRouter();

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
