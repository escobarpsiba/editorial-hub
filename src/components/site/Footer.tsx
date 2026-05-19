import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="container-prose py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-sm">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-semibold">Reviews</span>
            <span className="text-[10px] uppercase tracking-[0.22em] opacity-70">Blog</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed opacity-80">
            Independent reviews and editorial reporting for smarter buying decisions.
            We test what we recommend and disclose how we make money.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] opacity-70">Sections</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/reviews" className="hover:underline">All Reviews</Link></li>
            <li><Link to="/category/supplements" className="hover:underline">Supplements</Link></li>
            <li><Link to="/category/mens-health" className="hover:underline">Men's Health</Link></li>
            <li><Link to="/category/wellness" className="hover:underline">Wellness</Link></li>
            <li><Link to="/category/technology" className="hover:underline">Technology</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] opacity-70">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:underline">About Us</Link></li>
            <li><Link to="/editorial-policy" className="hover:underline">Editorial Policy</Link></li>
            <li><Link to="/affiliate-disclosure" className="hover:underline">Affiliate Disclosure</Link></li>
            <li><Link to="/medical-disclaimer" className="hover:underline">Medical Disclaimer</Link></li>
            <li><Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link to="/terms-of-use" className="hover:underline">Terms of Use</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-prose py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs opacity-70">
          <p>
            © {new Date().getFullYear()} Reviews Blog. Some links in our reviews are affiliate links. We may earn a commission at no cost to you.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:opacity-100">Twitter</a>
            <a href="#" className="hover:opacity-100">Instagram</a>
            <a href="#" className="hover:opacity-100">YouTube</a>
            <a href="#" className="hover:opacity-100">RSS</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
