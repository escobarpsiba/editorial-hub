import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [{ title: "Privacy Policy — Reviews Blog" }, { name: "description", content: "How Reviews Blog collects, uses and protects your information." }],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      breadcrumbLabel="Privacy Policy"
      updated="May 1, 2026"
      intro="This Privacy Policy explains how Reviews Blog collects, uses, shares and protects information about you when you visit our site or subscribe to our newsletter."
      sections={[
        { h: "Information we collect", p: "We collect information you provide directly (such as your email when you subscribe), information collected automatically (such as IP address, device and browser data), and analytics about how you use the site." },
        { h: "How we use information", p: "We use information to send the newsletter you requested, improve the site, measure traffic and content performance, and comply with our legal obligations." },
        { h: "Cookies", p: "We use first- and third-party cookies for analytics and to remember your preferences. You can disable cookies in your browser settings; some features may not work as intended without them." },
        { h: "Sharing", p: "We do not sell your personal information. We share data with service providers (such as email and analytics platforms) only as needed to operate the site, under contracts that require them to protect your information." },
        { h: "Your rights", p: "Depending on your jurisdiction, you may have the right to access, correct, delete or export the personal information we hold about you. Contact us to exercise those rights." },
        { h: "Contact", p: "For privacy questions, email privacy@reviewsblog.example." },
      ]}
    />
  ),
});
