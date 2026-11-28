import { createFileRoute } from "@tanstack/react-router";
import { MenuHero } from "@/components/site/MenuHero";
import { FullMenu } from "@/components/site/FullMenu";
import { CTASection } from "@/components/site/CTASection";
import { menuCategories } from "@/data/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Chaiway Café Full Menu & Prices | Tea, Coffee, Pizza, Burgers, Maggi & Snacks" },
      { name: "description", content: "Explore the full Chaiway Café menu — Kadak chai from ₹12, Kullad chai, cold coffee, pizza, burgers, Maggi, momos, lassi & bites. 100% vegetarian mass-market menu." },
      { name: "keywords", content: "Chaiway menu, Chaiway tea prices, kullad chai price, Chaiway pizza menu, Chaiway burger, tea cafe menu India, affordable cafe menu" },
      { property: "og:title", content: "Chaiway Café Full Menu & Prices" },
      { property: "og:description", content: "50+ menu items starting at ₹12. Kadak chai, pizza, burgers, Maggi, shakes & more." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.chaiwaychai.com/menu" },
      { property: "og:image", content: "https://www.chaiwaychai.com/assets/logo.jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Chaiway Café Full Menu" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Chaiway Café Full Menu & Prices" },
      { name: "twitter:description", content: "50+ menu items starting at ₹12. Kadak chai, pizza, burgers, Maggi, shakes & more." },
      { name: "twitter:image", content: "https://www.chaiwaychai.com/assets/logo.jpeg" },
      { name: "twitter:image:alt", content: "Chaiway Café Full Menu" },
    ],
    links: [
      { rel: "canonical", href: "https://www.chaiwaychai.com/menu" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Menu",
              name: "Chaiway Café Menu",
              hasMenuSection: menuCategories.map((cat) => ({
                "@type": "MenuSection",
                name: cat.name,
                description: cat.tagline || cat.name,
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.chaiwaychai.com/" },
                { "@type": "ListItem", position: 2, name: "Menu", item: "https://www.chaiwaychai.com/menu" },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: () => (
    <div>
      <MenuHero />
      <FullMenu />
      <CTASection />
    </div>
  ),
});
