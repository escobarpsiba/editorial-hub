import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/editorial-policy")({
  head: () => ({
    meta: [{ title: "Editorial Policy — Reviews Blog" }, { name: "description", content: "How Reviews Blog tests, sources, fact-checks and updates its reviews." }],
    links: [{ rel: "canonical", href: "/editorial-policy" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Editorial"
      title="Editorial Policy"
      breadcrumbLabel="Editorial Policy"
      updated="May 1, 2026"
      intro="Reviews Blog exists to help readers make better buying decisions. Our editorial policy outlines how we test products, source information, handle corrections, and keep our reviews honest over time."
      sections={[
        { h: "How we choose products", p: "We cover products our readers ask about, products gaining real traction in the market, and products our editors and clinical advisors believe warrant scrutiny. Brands cannot pay to be reviewed." },
        { h: "How we test", p: "Wherever possible, we purchase products at retail and use them for the time period a typical buyer would. Supplements are evaluated over a minimum of four weeks. Wearables and tech are tested for at least 30 days." },
        { h: "How we source", p: "Health claims are sourced to peer-reviewed studies. Product specifications are confirmed with the manufacturer in writing. Customer feedback is gathered from verified buyers across multiple platforms." },
        { h: "Fact-checking", p: "Every review is reviewed by a senior editor before publication. Health and medical content is additionally reviewed by a credentialed advisor. Sources are linked or cited in-line." },
        { h: "Corrections", p: "If we get something wrong, we fix it transparently. Material updates are dated at the top of the article and tracked in a changelog at the bottom." },
        { h: "Updates", p: "Reviews are revisited at least once every twelve months. Outdated reviews are either updated, retired, or clearly flagged as legacy coverage." },
      ]}
    />
  ),
});
