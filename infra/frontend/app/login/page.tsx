import Link from "next/link"
import { Scale } from "lucide-react"

export default function Login() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#1a1a1a] flex flex-col" style={{ colorScheme: "light" }}>

      <header className="w-full px-8 py-6">
        <Link href="/" className="flex w-fit items-center gap-2">
          <Scale size={22} strokeWidth={1.8} />
          <span className="font-serif text-xl tracking-tight">Lawrora</span>
        </Link>
      </header>

      <div className="flex flex-1 items-center justify-center px-8 py-12">
        <div className="w-full max-w-sm">

          <h1 className="text-[34px] font-semibold tracking-[-0.035em] mb-2">Welcome back</h1>
          <p className="text-[15px] text-[#1a1a1a]/70 mb-8">
            Need access?{" "}
            <Link href="/demo" className="text-[#1a1a1a] font-medium underline underline-offset-2 hover:opacity-70">
              Request a demo
            </Link>
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-[14px] font-medium mb-1.5" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@yourfirm.com"
                className="w-full rounded-lg border border-black/20 bg-white px-4 py-3 text-[16px] placeholder:text-[#1a1a1a]/45 focus:border-[#1a1a1a] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a]"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[14px] font-medium" htmlFor="password">Password</label>
                <Link href="#" className="text-[14px] text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">Forgot password?</Link>
              </div>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-black/20 bg-white px-4 py-3 text-[16px] placeholder:text-[#1a1a1a]/45 focus:border-[#1a1a1a] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#1a1a1a] py-3.5 text-[15px] font-semibold text-white hover:bg-[#333] transition-colors mt-2"
            >
              Log in
            </button>
          </form>

        </div>
      </div>

    </main>
  )
}
