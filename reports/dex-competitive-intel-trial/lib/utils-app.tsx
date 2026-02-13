import React from "react"
import { I18N } from "./data"

export function useT(lang: "zh" | "en" | "th") {
  const dict = I18N[lang] || I18N.zh
  return (k: keyof typeof I18N.zh) => dict[k] ?? I18N.zh[k] ?? k
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

export function scoreFit(place: any, prefs: any) {
  let s = 0
  if (!prefs.wifiRequired || place.wifiLikely) s += 2
  if (!prefs.veganOnly || place.tags.includes("Vegan")) s += 2
  if (prefs.area === "All" || place.area === prefs.area) s += 2
  s += 4 - place.price
  s += place.rating >= 4.5 ? 2 : place.rating >= 4.2 ? 1 : 0
  return s
}

export function macroPill(label: string, value: number, unit: string, tone: "default" | "good" | "warn" | "bad" = "default") {
  const toneClass =
    tone === "good"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : tone === "warn"
      ? "bg-amber-50 text-amber-700 border-amber-200"
      : tone === "bad"
      ? "bg-rose-50 text-rose-700 border-rose-200"
      : "bg-slate-50 text-slate-700 border-slate-200"
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs ${toneClass}`}>
      <span className="font-medium">{label}</span>
      <span className="tabular-nums">{value}</span>
      <span className="opacity-70">{unit}</span>
    </span>
  )
}

export function chip(text: string) {
  return (
    <span className="text-xs rounded-full border px-2 py-1 bg-[var(--chip)] border-[var(--border)] text-[var(--text)]/80">
      {text}
    </span>
  )
}

