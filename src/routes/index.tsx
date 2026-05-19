import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, BookOpen, Microscope, FileCheck } from "lucide-react";
import heroImg from "@/assets/hero-editorial.jpg";
import { getPublishedReviews, getCategories } from "@/lib/db";
import { ReviewCard } from "@/components/site/ReviewCard";
import { CategoryCard } from "@/components/site/CategoryCard";
import { CTAButton } from "@/components/site/CTAButton";
import { NewsletterSection } from "@/components/site/NewsletterSection";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [reviews, categories] = await Promise.all([getPublishedReviews(), getCategories()]);
    return { reviews: reviews ?? [], categories: categories ?? [] };
  },
  head: () => ({
    meta: [
      { title: "Reviews Blog — Independent Reviews for Smarter Buying Decisions" },
      {
        name: "description",
        content:
          "In-depth, unbiased reviews of supplements, wellness, technology and lifestyle products — tested and rated by our editorial team.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const { reviews, categories } = Route.useLoaderData();
  const featured = reviews[0];
  const rest = reviews.slice(1, 5);

  return (
    <>
      {/* Hero */}
      <section className="container-prose pt-12 md:pt-20 pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 fade-up">
            <p className="text-xs uppercase tracking-[0.22em] text-cta font-semibold">
              The Reviews Blog · Est. 2024
            </p>
            <h1 className="mt-5 font-serif text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tight text-primary">
              Independent reviews for <em className="italic text-cta">smarter</em> buying decisions.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              We test the supplements, health gear and everyday technology that promise to change
              your life — then publish the honest results. No paid placements. No editorial
              shortcuts.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CTAButton variant="primary" to="/reviews" arrow>
                Read Latest Reviews
              </CTAButton>
              <Link to="/about" className="text-sm font-semibold text-primary editorial-link">
                Our editorial standards
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { v: "320+", l: "Reviews published" },
                { v: "48k", l: "Weekly readers" },
                { v: "100%", l: "Editorial independence" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-serif text-2xl text-primary">{s.v}</dt>
                  <dd className="text-xs text-muted-foreground mt-1">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 fade-up">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-cta/10 via-transparent to-primary/10 rounded-2xl blur-2xl" />
              <img
                src={heroImg}
                alt="Editorial flat lay of premium wellness and technology products"
                width={1600}
                height={1024}
                className="relative w-full rounded-xl shadow-xl shadow-primary/10 object-cover aspect-[5/4]"
              />
              <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl shadow-lg px-5 py-4 max-w-xs">
                <p className="text-[11px] uppercase tracking-[0.18em] text-cta font-semibold">
                  In this issue
                </p>
                <p className="mt-1 font-serif text-base text-primary leading-snug">
                  The supplements worth your money in 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest reviews */}
      <section className="container-prose py-20 border-t border-border">
        <div className="flex items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">The Latest</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary">
              Latest reviews
            </h2>
          </div>
          <Link
            to="/reviews"
            className="hidden md:flex items-center gap-1 text-sm font-semibold text-primary editorial-link"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <ReviewCard review={featured} featured />
          {rest.map((r) => (
            <ReviewCard key={r.slug} review={r} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-muted/40 border-y border-border py-20">
        <div className="container-prose">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Sections</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary">
              Browse by category
            </h2>
            <p className="mt-4 text-muted-foreground">
              From supplement deep-dives to tech head-to-heads, our beats cover the products people
              actually buy.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(
              (c: {
                slug: string;
                name: string;
                description: string | null;
                image_url: string | null;
              }) => (
                <CategoryCard
                  key={c.slug}
                  slug={c.slug}
                  name={c.name}
                  description={c.description ?? ""}
                  image={c.image_url ?? ""}
                />
              ),
            )}
          </div>
        </div>
      </section>

      {/* Why trust */}
      <section className="container-prose py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-cta font-semibold">
              Why Reviews Blog
            </p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold text-primary leading-tight">
              Reviews you can actually trust.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Our editors and clinical advisors hold every product to the same standard: real
              testing, real research, and full disclosure of how we make money.
            </p>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
            {[
              {
                i: ShieldCheck,
                t: "Independent reviews",
                d: "We buy products at retail and accept no payment for coverage.",
              },
              {
                i: BookOpen,
                t: "Editorial standards",
                d: "Every review is fact-checked and reviewed by a senior editor.",
              },
              {
                i: Microscope,
                t: "Expert research",
                d: "Doctors, dietitians and engineers consult on the products we test.",
              },
              {
                i: FileCheck,
                t: "Affiliate transparency",
                d: "We disclose every relationship — and never let it shape the verdict.",
              },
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
