import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Reveal from "./Reveal"

export default function FinalCTA({ title = "See your firm’s workflow in one place." }: { title?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#e9e3d6] md:flex md:min-h-[88svh] md:items-center">
      <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
        <Image src="/home/day.webp" alt="The same office in daylight. An attorney reads a case folder beside the quiet phone." fill sizes="100vw" className="object-cover object-[82%_60%] md:object-[60%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 hidden md:block md:bg-[linear-gradient(90deg,rgba(240,235,224,0.94)_0%,rgba(240,235,224,0.82)_38%,rgba(240,235,224,0)_62%)]" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-6 py-16 md:py-32">
        <Reveal className="max-w-lg">
          <h2 className="font-semibold text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.07] tracking-[-0.035em]">
            {title}
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#1a1a1a]/80">
            Bring your practice areas. We&rsquo;ll show you intake, matching, case management and demand drafting working together.
          </p>
          <Link
            href="/demo"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-8 py-4 text-[16px] font-semibold text-white transition-colors hover:bg-[#333]"
          >
            Request a demo
            <ArrowRight size={16} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
