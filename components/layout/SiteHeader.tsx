import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink/90 px-5 py-4 backdrop-blur md:px-10">
      <Link href="/" className="font-display text-2xl tracking-wider">
        NOCTURNE<span className="text-acid">.</span>
      </Link>
      <nav className="flex items-center gap-6">
        <a href="#nights" className="label hidden hover:!text-white sm:block">
          Nights
        </a>
        <a href="#how" className="label hidden hover:!text-white sm:block">
          How it works
        </a>
        <Link href="/book" className="btn btn-acid !py-2.5">
          Book a table
        </Link>
      </nav>
    </header>
  );
}
