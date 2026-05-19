import { createFileRoute } from "@tanstack/react-router";
import { Mail, Newspaper, MessageSquare } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Reviews Blog" },
      { name: "description", content: "Get in touch with the Reviews Blog editorial team." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="container-prose py-16 max-w-5xl">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
      <p className="mt-6 text-xs uppercase tracking-[0.22em] text-cta font-semibold">Get in touch</p>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl font-semibold text-primary leading-[1.05]">Contact our editors</h1>
      <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
        Tips, corrections, partnerships or general questions — we read everything that lands in our inbox.
      </p>

      <div className="mt-14 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          {[
            { i: Newspaper, t: "Editorial tips", e: "editorial@reviewsblog.example", d: "Suggest a product to review or share a tip." },
            { i: Mail, t: "Press & partnerships", e: "press@reviewsblog.example", d: "Media inquiries and brand partnerships." },
            { i: MessageSquare, t: "General questions", e: "hello@reviewsblog.example", d: "Anything else, send it our way." },
          ].map(({ i: Icon, t, e, d }) => (
            <div key={t} className="rounded-xl border border-border p-6">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-cta" />
                <h3 className="font-serif text-lg text-primary">{t}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              <a href={`mailto:${e}`} className="mt-3 inline-block text-sm font-semibold text-primary editorial-link">{e}</a>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-7 rounded-xl border border-border bg-card p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" placeholder="Jane Doe" />
            <Field label="Email" type="email" placeholder="jane@domain.com" />
          </div>
          <Field label="Subject" placeholder="What's this about?" />
          <div>
            <label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Message</label>
            <textarea
              rows={6}
              className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
              placeholder="Tell us a bit more…"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:opacity-90 transition"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, type = "text", placeholder }: { label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
      />
    </div>
  );
}
