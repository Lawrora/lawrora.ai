import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import SiteNav from "../components/SiteNav"
import ProductGrid from "../components/ProductGrid"
import FinalCTA from "../components/home/FinalCTA"
import SiteFooter from "../components/home/SiteFooter"

export const metadata: Metadata = {
  title: "Products",
  description:
    "Five products that automate the running of a law firm: intake, matching, drafting, research and deadlines.",
  alternates: { canonical: "https://lawrora.ai/products" },
}

export default function Products() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#fafaf8] text-[#1a1a1a]" style={{ colorScheme: "light" }}>
      <SiteNav />

      <section className="px-6 pb-20 pt-36 md:pb-28 md:pt-48" aria-labelledby="products-hero-heading">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h1 id="products-hero-heading" className="text-[clamp(2.5rem,5.2vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            More cases.<br />Less admin.<br />More time for law.
          </h1>
          <div>
            <p className="max-w-md text-[17px] leading-relaxed text-[#1a1a1a]/75">
              Five products that automate the running of a law firm: intake, matching, drafting, research and deadlines. Use one, or run your whole firm on all five.
            </p>
            <Link
              href="/demo"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#333]"
            >
              Request a demo
              <ArrowRight size={16} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f3f0] px-6 py-24 md:py-32">
        <ProductGrid />
      </section>

      <FinalCTA />
      <SiteFooter />
    </main>
  )
}
