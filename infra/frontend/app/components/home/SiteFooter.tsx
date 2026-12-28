import Link from "next/link"
import { Scale } from "lucide-react"
import { PRODUCTS } from "../products"

const SOCIALS = [
  { name: "X", href: "https://x.com/lawrora_ai" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/lawrora/" },
  { name: "GitHub", href: "https://github.com/Lawrora" },
]

export default function SiteFooter() {
  return (
    <footer className="bg-[#fafaf8] border-t border-black/[0.06] px-6 py-12">
      <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-start justify-between gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Scale size={18} strokeWidth={1.8} />
            <span className="font-serif text-[16px] tracking-tight">Lawrora</span>
          </Link>
          <p className="mt-2 text-[13px] text-[#1a1a1a]/70 max-w-xs leading-relaxed">
            Law firm automation. Not a law firm. All outputs require attorney review.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-12 gap-y-8 text-[14px]">
          <div className="space-y-2">
            <p className="text-[14px] font-semibold">Products</p>
            {[...PRODUCTS, { name: "All products", href: "/products" }].map((l) => (
              <Link key={l.name} href={l.href} className="block text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">{l.name}</Link>
            ))}
            <Link href="/services" className="block text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">Services</Link>
          </div>
          <div className="space-y-2">
            <p className="text-[14px] font-semibold">Legal</p>
            <Link href="/privacy" className="block text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">Privacy</Link>
            <Link href="/terms" className="block text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">Terms</Link>
          </div>
          <div className="space-y-2">
            <p className="text-[14px] font-semibold">Follow</p>
            {SOCIALS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className="block text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">{l.name}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-5xl mt-10 pt-6 border-t border-black/[0.06] text-[13px] text-[#1a1a1a]/70">
        © {new Date().getFullYear()} Lawrora Technologies, Inc.
      </div>
    </footer>
  )
}
