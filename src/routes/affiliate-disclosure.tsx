import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/affiliate-disclosure")({
  head: () => ({
    meta: [{ title: "Affiliate Disclosure — Reviews Blog" }, { name: "description", content: "How Reviews Blog uses affiliate links and how we keep them from shaping our editorial coverage." }],
    links: [{ rel: "canonical", href: "/affiliate-disclosure" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Disclosure"
      title="Affiliate Disclosure"
      breadcrumbLabel="Affiliate Disclosure"
      updated="May 1, 2026"
      intro="Reviews Blog uses affiliate links to fund our editorial work. This page explains exactly what that means and the firewall we keep between our business model and our reviews."
      sections={[
        { h: "What is an affiliate link?", p: "When you click certain links on this site and complete a purchase, we may earn a small commission from the retailer. The price you pay does not change, and we do not collect or share your personal information through these links." },
        { h: "How we use affiliate revenue", p: "Affiliate revenue helps pay our editors, fact-checkers, clinical advisors and the products we buy at retail to review. It is one of several revenue streams that allow us to remain independent of advertiser influence." },
        { h: "Our firewall", p: "Editorial decisions — including what to cover, how to rate a product, and what to recommend — are made entirely by the editorial team and are kept separate from any commercial relationships. A product's affiliate availability has no bearing on its score." },
        { h: "FTC compliance", p: "Reviews Blog complies with the FTC Endorsement Guides. Affiliate relationships are disclosed prominently at the top of any article containing affiliate links, and again wherever such links appear." },
      ]}
    />
  ),
});
