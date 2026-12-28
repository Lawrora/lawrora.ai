import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"
import { HeroScene, type SceneName } from "./home/scenes"

// Product page hero: the promise on the left, the product doing its job on the right
export default function ProductHero({ name, tagline, desc, scene }: { name: string; tagline: string; desc: string; scene: SceneName }) {
  return (
    <section className="px-6 pb-20 pt-32 md:pb-28 md:pt-40" aria-labelledby="product-hero-heading">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[17px] font-semibold">{name}</p>
          <h1 id="product-hero-heading" className="mt-4 text-[clamp(2.3rem,4.4vw,4rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
            {tagline}
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-[#1a1a1a]/75">{desc}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/demo"
              className="group inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#333]"
            >
              Request a demo
              <ArrowRight size={16} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/products" className="inline-flex items-center gap-1 text-[15px] font-semibold hover:text-[#1a1a1a]/70">
              All products
              <ChevronRight size={16} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
        <HeroScene scene={scene} />
      </div>
    </section>
  )
}
