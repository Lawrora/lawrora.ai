"use client"

import { useState } from "react"
import { PauseButton, SceneCard } from "./home/scenes"
import { PRODUCTS } from "./products"

const SPANS = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-5"]

export default function ProductGrid() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex items-end justify-between gap-6">
        <h2 className="text-[clamp(1.7rem,3.5vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.035em]">Our products</h2>
        <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} />
      </div>
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-5">
        {PRODUCTS.map((p, i) => (
          <SceneCard key={p.name} scene={p.scene} paused={paused} eyebrow={p.name} title={p.title} desc={p.desc} href={p.href} className={SPANS[i]} />
        ))}
      </div>
    </div>
  )
}
