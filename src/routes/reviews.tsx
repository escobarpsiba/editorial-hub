import { createFileRoute } from "@tanstack/react-router";
import { getPublishedReviews, getCategories } from "@/lib/db";
import { ReviewCard } from "@/components/site/ReviewCard";
import { SearchBar } from "@/components/site/SearchBar";
import { Breadcrumb } from "@/components/site/Breadcrumb";

export const Route = createFileRoute("/reviews")({
  loader: async () => {
    const [reviews, categories] = await Promise.all([
      getPublishedReviews(),
      getCategories(),
    ]);
    return { reviews, categories };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: "All Reviews — Reviews Blog" },
      { name: "description", content: "Browse every product review from the Reviews Blog editorial team." },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsIndex,
});

function ReviewsIndex() {
  const { reviews, categories } = Route.useLoaderData();
  return (
    <>
      <section className="container-prose pt-12 pb-10">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Reviews" }]} />
        <div className="mt-6 max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-primary leading-tight">All reviews</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Independent reporting on the products our editors test, ranked and revisited.
          </p>
        </div>
      </section>

      <section className="container-prose pb-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-3 space-y-8">
            <div>
              <SearchBar />
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Categories</h3>
              <ul className="mt-4 space-y-1">
                <li>
                  <button className="w-full text-left px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">
                    All categories
                  </button>
                </li>
                {categories.map((c) => (
                  <li key={c.slug}>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-muted text-sm text-foreground/80">
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border p-5 bg-muted/40">
              <p className="text-xs uppercase tracking-[0.18em] text-cta font-semibold">Editor's note</p>
              <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                Updated every Tuesday. Reviews older than 12 months are re-tested or retired.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {reviews.length === 0 ? (
              <p className="text-muted-foreground py-12 text-center">No reviews published yet.</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-10">
                {reviews.map((r) => <ReviewCard key={r.slug} review={r} />)}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
