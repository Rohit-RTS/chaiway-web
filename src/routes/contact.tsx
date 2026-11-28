import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ContactHero } from "@/components/site/ContactHero";
import { ContactInfo } from "@/components/site/ContactInfo";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { FAQ } from "@/components/site/FAQ";
import { CTASection } from "@/components/site/CTASection";

const search = z.object({ model: z.enum(["kiosk", "pro", "dine"]).optional() });

export const Route = createFileRoute("/contact")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Contact Chaiway Café | Apply for Franchise & Enquiries" },
      { name: "description", content: "Submit a Chaiway franchise enquiry or reach our team in Nanded, Maharashtra. Phone: +91 96738 36999. Fast 24-hour response." },
      { name: "keywords", content: "Contact Chaiway, Chaiway franchise enquiry, Chaiway phone number, Chaiway Nanded address, apply chai cafe franchise" },
      { property: "og:title", content: "Apply for a Chaiway Franchise | Contact Us" },
      { property: "og:description", content: "Get in touch with the Chaiway franchise team. 24-hour response guaranteed." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.chaiwaychai.com/contact" },
      { property: "og:image", content: "https://www.chaiwaychai.com/assets/logo.jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Chaiway Café — Apply for Franchise" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Apply for a Chaiway Franchise | Contact Us" },
      { name: "twitter:description", content: "Get in touch with the Chaiway franchise team. 24-hour response guaranteed." },
      { name: "twitter:image", content: "https://www.chaiwaychai.com/assets/logo.jpeg" },
      { name: "twitter:image:alt", content: "Chaiway Café — Apply for Franchise" },
    ],
    links: [
      { rel: "canonical", href: "https://www.chaiwaychai.com/contact" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              name: "Contact Chaiway Café",
              description: "Franchise enquiry form, address, phone numbers, business hours and location map.",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.chaiwaychai.com/" },
                { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.chaiwaychai.com/contact" },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { model } = Route.useSearch();
  return (
    <div>
      <ContactHero />
      <ContactInfo />
      <EnquiryForm defaultModel={model} />
      <FAQ />
      <CTASection />
    </div>
  );
}
