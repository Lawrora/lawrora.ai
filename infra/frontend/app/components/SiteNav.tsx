"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, Menu, Scale, X } from "lucide-react"
import { EXPLORE, PRODUCT_GROUPS } from "./products"

const LOOK = {
  clear: "border-transparent text-white",
  dark: "border-white/10 bg-[#0d0e0d]/90 text-white backdrop-blur-xl",
  light: "border-black/10 bg-[#fafaf8] text-[#1a1a1a]",
}

const COLUMNS = [
  ...PRODUCT_GROUPS.map((g) => ({ heading: g.heading, links: g.products })),
  { heading: "Explore", links: EXPLORE },
]

/* `overlay`: the page opens on a dark photo, so the bar stays dark until #solution. */
export default function SiteNav({ overlay = false }: { overlay?: boolean }) {
  const [look, setLook] = useState<keyof typeof LOOK>(overlay ? "clear" : "light")
  const [menu, setMenu] = useState(false)
  const [mobile, setMobile] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    if (!overlay) return
    const update = () => {
      const light = document.getElementById("solution")
      if (light && light.getBoundingClientRect().top < 64) setLook("light")
      else setLook(window.scrollY > 16 ? "dark" : "clear")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [overlay])

  useEffect(() => {
    if (!menu && !mobile) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMenu(false)
      setMobile(false)
      if (menu) trigger.current?.focus()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menu, mobile])

  useEffect(() => {
    if (!mobile) return
    document.documentElement.style.overflow = "hidden"
    return () => { document.documentElement.style.overflow = "" }
  }, [mobile])

  useEffect(() => () => clearTimeout(closing.current), [])

  const open = () => { clearTimeout(closing.current); setMenu(true) }
  const close = () => { clearTimeout(closing.current); setMenu(false) }
  // A short wait, so cutting a corner with the pointer doesn't shut the menu.
  const closeSoon = () => { clearTimeout(closing.current); closing.current = setTimeout(() => setMenu(false), 180) }

  const light = look === "light" || menu || mobile
  const quiet = light ? "text-[#1a1a1a]/70 hover:text-[#1a1a1a]" : "text-white/80 hover:text-white"

  return (
    <>
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-40 bg-black/45 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none ${menu ? "" : "pointer-events-none opacity-0"}`}
      />
      <header
        onPointerLeave={(e) => { if (e.pointerType === "mouse") closeSoon() }}
        onBlur={(e) => { if (menu && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close() }}
        className={`fixed top-0 z-50 w-full border-b transition-colors duration-300 ${LOOK[light ? "light" : look]}`}
      >
        <div className="px-6">
          <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between">
            <div className="flex h-full items-center gap-10">
              <Link href="/" className="flex items-center gap-2">
                <Scale size={22} strokeWidth={1.8} />
                <span className="font-serif text-xl tracking-tight">Lawrora</span>
              </Link>
              <nav aria-label="Main" className="hidden h-full items-center gap-8 text-[14px] font-medium md:flex">
                <button
                  ref={trigger}
                  type="button"
                  aria-expanded={menu}
                  aria-controls="products-menu"
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") open() }}
                  // detail is 0 for the keyboard. A mouse click must not close what hovering just opened.
                  onClick={(e) => { if (e.detail === 0 || !window.matchMedia("(hover: hover)").matches) setMenu((m) => !m); else open() }}
                  className={`relative flex h-full items-center gap-1.5 transition-colors ${menu ? "text-[#1a1a1a]" : quiet}`}
                >
                  Products
                  <ChevronDown size={15} strokeWidth={2} className={`transition-transform duration-200 ${menu ? "rotate-180" : ""}`} />
                  <span aria-hidden="true" className={`absolute inset-x-0 -bottom-px h-px origin-left bg-[#1a1a1a] transition-transform duration-300 ${menu ? "" : "scale-x-0"}`} />
                </button>
                {/* Sits right after its button so Tab goes into it; positioned against the header */}
                <div
                  id="products-menu"
                  inert={!menu}
                  className="absolute inset-x-0 top-full hidden font-normal bg-[#fafaf8] text-[#1a1a1a] transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none md:grid"
                  style={{ gridTemplateRows: menu ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-black/10 px-6">
                      <div className="group/menu mx-auto grid max-w-7xl grid-cols-4">
                        {COLUMNS.map((c) => (
                          <div key={c.heading} className="border-l border-black/10 px-5 pb-12 pt-8 first:border-l-0 first:pl-0 last:pr-0 lg:px-8">
                            <p className="text-[14px] text-[#1a1a1a]/65">{c.heading}</p>
                            <ul className="mt-2">
                              {c.links.map((l) => (
                                <li key={l.name}>
                                  <Link
                                    href={l.href}
                                    onClick={close}
                                    className="group/link block py-2.5 text-[14px] leading-snug transition-colors duration-200 group-has-[a:hover]/menu:text-[#1a1a1a]/60 hover:!text-[#1a1a1a]"
                                  >
                                    <span className="flex items-center gap-1 font-semibold">
                                      {l.name}
                                      <ArrowRight size={14} strokeWidth={2.2} className="-translate-x-1 opacity-0 transition-[transform,opacity] duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100" />
                                    </span>
                                    <span className="mt-0.5 block opacity-70 transition-opacity group-hover/link:opacity-100 group-has-[a:hover]/menu:opacity-100">{l.line}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <Link href="/services" onPointerEnter={closeSoon} className={`transition-colors ${quiet}`}>Services</Link>
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/demo"
                className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-colors ${light ? "bg-[#1a1a1a] text-white hover:bg-[#333]" : "bg-white text-[#1a1a1a] hover:bg-white/90"}`}
              >
                Request a demo
              </Link>
              <button
                type="button"
                aria-label={mobile ? "Close menu" : "Open menu"}
                aria-expanded={mobile}
                onClick={() => setMobile((m) => !m)}
                className="-mr-2.5 flex h-11 w-11 items-center justify-center md:hidden"
              >
                {mobile ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Phone menu */}
        {mobile && (
          <nav aria-label="Main" className="h-[calc(100dvh-69px)] overflow-y-auto border-t border-black/10 bg-[#fafaf8] px-6 pb-28 md:hidden">
            {COLUMNS.map((c) => (
              <div key={c.heading} className="border-b border-black/10 py-6 last:border-b-0">
                <p className="text-[14px] text-[#1a1a1a]/65">{c.heading}</p>
                <ul className="mt-1">
                  {c.links.map((l) => (
                    <li key={l.name}>
                      <Link href={l.href} onClick={() => setMobile(false)} className="block py-2.5">
                        <span className="block text-[17px] font-semibold">{l.name}</span>
                        <span className="mt-0.5 block text-[15px] text-[#1a1a1a]/70">{l.line}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}
      </header>
    </>
  )
}
