import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, BookOpen, Microscope, FileCheck } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { NewsletterSection } from "@/components/site/NewsletterSection";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Reviews Blog" },
      { name: "description", content: "Reviews Blog is an independent editorial publication covering the products that affect your health, your home and your wallet." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="container-prose pt-16 pb-20 max-w-4xl">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "About" }]} />
        <p className="mt-6 text-xs uppercase tracking-[0.22em] text-cta font-semibold">About Reviews Blog</p>
        <h1 className="mt-3 font-serif text-5xl md:text-7xl font-semibold text-primary leading-[1.02]">
          Built for readers who refuse to be sold to.
        </h1>
        <p className="mt-8 text-xl text-foreground/80 leading-relaxed max-w-3xl">
          Reviews Blog is an independent editorial publication based in the United States. Our writers,
          editors and clinical advisors test the products that affect your health, your home and your
          wallet — then publish reviews you can actually use to make a decision.
        </p>
      </section>

      <section className="container-prose pb-20 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-serif text-3xl text-primary">Our mission</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Most product coverage on the internet is written by people who have never opened the box.
            We started Reviews Blog because consumers deserve better. Our editorial mandate is simple:
            buy the product, use the product, do the research — and tell the truth.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-3xl text-primary">How we work</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            We purchase the products we review at retail. We accept no payment, gifts or perks from the
            brands we cover. Where affiliate links exist, they are disclosed prominently and never
            influence the verdict. Senior editors review every piece before publication.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 border-y border-border py-20">
        <div className="container-prose max-w-5xl">
          <h2 className="font-serif text-4xl text-primary">The standards we hold ourselves to</h2>
          <div className="mt-10 grid sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
            {[
              { i: ShieldCheck, t: "Independence", d: "No paid placements. No sponsored reviews. Ever." },
              { i: BookOpen, t: "Fact-checking", d: "Every claim is sourced, verified and reviewed by a senior editor." },
              { i: Microscope, t: "Expert input", d: "Doctors, dietitians and engineers consult on technical coverage." },
              { i: FileCheck, t: "Full disclosure", d: "Affiliate relationships are disclosed on every page they appear." },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="bg-background p-8">
                <Icon className="h-7 w-7 text-cta" />
                <h3 className="mt-5 font-serif text-xl text-primary">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
