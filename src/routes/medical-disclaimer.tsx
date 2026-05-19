import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/medical-disclaimer")({
  head: () => ({
    meta: [{ title: "Medical Disclaimer — Reviews Blog" }, { name: "description", content: "Reviews Blog is not a medical provider. This page outlines the limits of our health content." }],
    links: [{ rel: "canonical", href: "/medical-disclaimer" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Disclaimer"
      title="Medical Disclaimer"
      breadcrumbLabel="Medical Disclaimer"
      updated="May 1, 2026"
      intro="Reviews Blog publishes editorial content about health-related products. We are not a medical provider, and nothing on this site is intended as medical advice."
      sections={[
        { h: "Not medical advice", p: "All content on Reviews Blog is for informational and educational purposes only. It is not a substitute for professional medical advice, diagnosis or treatment." },
        { h: "Consult your doctor", p: "Always seek the guidance of a licensed healthcare provider with any questions you may have regarding a medical condition, medication, or before starting any supplement or new health regimen." },
        { h: "Individual results vary", p: "Health outcomes from supplements, wellness routines and lifestyle products differ from person to person. Our testing reflects our experience and the published research — not a guarantee of results for any individual." },
        { h: "Emergencies", p: "If you believe you are experiencing a medical emergency, call your local emergency number immediately. Do not rely on information from this site." },
      ]}
    />
  ),
});
