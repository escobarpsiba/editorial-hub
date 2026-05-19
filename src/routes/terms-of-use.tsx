import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms-of-use")({
  head: () => ({
    meta: [{ title: "Terms of Use — Reviews Blog" }, { name: "description", content: "The terms that govern your use of Reviews Blog." }],
    links: [{ rel: "canonical", href: "/terms-of-use" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      breadcrumbLabel="Terms of Use"
      updated="May 1, 2026"
      intro="By accessing or using Reviews Blog, you agree to these Terms of Use. Please read them carefully."
      sections={[
        { h: "Use of the site", p: "You may use Reviews Blog for personal, non-commercial purposes. You may not scrape, redistribute or republish our content without written permission." },
        { h: "Intellectual property", p: "All editorial content, branding, and design on Reviews Blog is the property of Reviews Blog or its licensors and is protected by US and international copyright law." },
        { h: "No warranties", p: "Reviews Blog is provided on an 'as is' and 'as available' basis. We make no warranties — express or implied — regarding the accuracy or reliability of any content on the site." },
        { h: "Limitation of liability", p: "To the maximum extent permitted by law, Reviews Blog and its team are not liable for any indirect, incidental or consequential damages arising out of your use of the site." },
        { h: "Changes", p: "We may update these terms from time to time. The 'Last updated' date at the top of this page reflects the most recent version." },
      ]}
    />
  ),
});
