import Link from "next/link"
import { Scale } from "lucide-react"
import { PRODUCTS } from "../products"

export default function SiteFooter() {
  return (
    <footer className="bg-[#fafaf8] border-t border-black/[0.06] px-6 py-12">
      <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-start justify-between gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Scale size={18} strokeWidth={1.8} />
            <span className="font-serif text-[16px] tracking-tight">Lawrora</span>
          </Link>
          <p className="mt-2 text-[12px] text-[#1a1a1a]/60 max-w-xs leading-relaxed">
            Law firm automation. Not a law firm. All outputs require attorney review.
          </p>
        </div>
        <div className="flex gap-12 text-[13px]">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#1a1a1a]/60 font-semibold">Products</p>
            {[...PRODUCTS, { name: "All products", href: "/products" }].map((l) => (
              <Link key={l.name} href={l.href} className="block text-[#1a1a1a]/65 hover:text-[#1a1a1a] transition-colors">{l.name}</Link>
            ))}
            <Link href="/services" className="block text-[#1a1a1a]/65 hover:text-[#1a1a1a] transition-colors">Services</Link>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.15em] text-[#1a1a1a]/60 font-semibold">Legal</p>
            <Link href="/privacy" className="block text-[#1a1a1a]/65 hover:text-[#1a1a1a] transition-colors">Privacy</Link>
            <Link href="/terms" className="block text-[#1a1a1a]/65 hover:text-[#1a1a1a] transition-colors">Terms</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-5xl mt-10 pt-6 border-t border-black/[0.06] text-[11px] text-[#1a1a1a]/60">
        © {new Date().getFullYear()} Lawrora Technologies, Inc.
      </div>
    </footer>
  )
}
