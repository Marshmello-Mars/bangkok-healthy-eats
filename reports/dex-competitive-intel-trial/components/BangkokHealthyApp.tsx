"use client"

import React, { useMemo, useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  MapPin,
  Search,
  Filter,
  Wifi,
  Leaf,
  Flame,
  Utensils,
  Target,
  Plus,
  CalendarDays,
  ChevronDown,
  Info,
  CheckCircle2,
  Gift,
  Sparkles,
  Crown,
  Languages,
  Palette,
  ExternalLink,
  BadgePercent,
} from "lucide-react"

// Import data and types
import { I18N, LANGS, THEMES, AREA_OPTIONS, GOAL_PRESETS, SAMPLE_DEALS } from "@/lib/data"
import { useT, clamp, scoreFit, macroPill, chip } from "@/lib/utils-app"
import { fetchPlacesData, fetchNutritionData } from "@/lib/api"

// Types
interface Place {
  id: string
  name: string
  area: string
  tags: string[]
  wifiLikely: boolean
  price: number
  rating: number
  addressHint: string
  highlights: string[]
  menu: MenuItem[]
}

interface MenuItem {
  item: string
  kcal: number
  protein: number
  fiber: number
  sugar: number
  sodium: number
}

export default function BangkokHealthyApp() {
  const [lang, setLang] = useState<"zh" | "en" | "th">("zh")
  const t = useT(lang)

  const [themeKey, setThemeKey] = useState<"white" | "thai">("thai")
  const theme = THEMES[themeKey] || THEMES.white

  const [tab, setTab] = useState("map")
  const [query, setQuery] = useState("")
  const [area, setArea] = useState("All")
  const [wifiRequired, setWifiRequired] = useState(true)
  const [veganOnly, setVeganOnly] = useState(false)
  const [maxKcal, setMaxKcal] = useState([750])
  const [goalKey, setGoalKey] = useState<"cut" | "maintain" | "gain">("cut")

  const [today, setToday] = useState({
    kcal: 860,
    protein: 58,
    fiber: 16,
    sugar: 14,
    sodium: 1420,
    water: 1.3,
    steps: 6400,
  })

  const [places, setPlaces] = useState<Place[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch places data on mount
  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const data = await fetchPlacesData()
        setPlaces(data)
      } catch (error) {
        console.error("Failed to load places:", error)
        // Fallback to sample data
        setPlaces([])
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const goal = GOAL_PRESETS[goalKey]
  const goalName = goal?.name?.[lang] ?? goal?.name?.zh ?? ""

  const prefs = useMemo(() => ({ area, wifiRequired, veganOnly }), [area, wifiRequired, veganOnly])

  const filteredPlaces = useMemo(() => {
    if (loading) return []
    const q = query.trim().toLowerCase()
    return places
      .filter((p) => (area === "All" ? true : p.area === area))
      .filter((p) => (!wifiRequired ? true : p.wifiLikely))
      .filter((p) => (!veganOnly ? true : p.tags.includes("Vegan")))
      .filter((p) => {
        const minK = Math.min(...p.menu.map((m) => m.kcal))
        return minK <= maxKcal[0]
      })
      .filter((p) => (!q ? true : (p.name + " " + p.area + " " + p.tags.join(" ")).toLowerCase().includes(q)))
      .sort((a, b) => scoreFit(b, prefs) - scoreFit(a, prefs))
  }, [query, area, wifiRequired, veganOnly, maxKcal, prefs, places, loading])

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = useMemo(
    () => filteredPlaces.find((p) => p.id === selectedId) || filteredPlaces[0] || null,
    [selectedId, filteredPlaces]
  )

  const remaining = {
    kcal: clamp(goal.kcal - today.kcal, 0, goal.kcal),
    protein: clamp(goal.protein - today.protein, 0, goal.protein),
    fiber: clamp(goal.fiber - today.fiber, 0, goal.fiber),
    sugar: clamp(goal.sugar - today.sugar, 0, goal.sugar),
    sodium: clamp(goal.sodium - today.sodium, 0, goal.sodium),
  }

  function addMeal(meal: MenuItem) {
    setToday((tt) => ({
      ...tt,
      kcal: tt.kcal + meal.kcal,
      protein: tt.protein + meal.protein,
      fiber: tt.fiber + meal.fiber,
      sugar: tt.sugar + meal.sugar,
      sodium: tt.sodium + meal.sodium,
    }))
    setTab("plan")
  }

  const quickRules = [
    { title: t("rNoSugar"), desc: lang === "zh" ? "飲料/果昔：no sugar / less syrup / no honey" : lang === "th" ? "เครื่องดื่ม: ไม่ใส่น้ำตาล / ลดไซรัป" : "Drinks: no sugar / less syrup / no honey" },
    { title: t("rSauce"), desc: lang === "zh" ? "sauce on the side，醬半份最穩" : lang === "th" ? "แยกซอส คุมแคลได้ง่าย" : "Sauce on the side (half portion)." },
    { title: t("rLessOil"), desc: lang === "zh" ? "less oil（泰式炒菜很關鍵）" : lang === "th" ? "ลดน้ำมัน (ผัดไทย/ผัดผักสำคัญมาก)" : "Less oil (stir-fries matter)." },
    { title: t("rHalfCarb"), desc: lang === "zh" ? "half rice/noodles，把卡路里鎖住" : lang === "th" ? "ข้าว/เส้นครึ่งนึง" : "Half rice/noodles to lock calories." },
    { title: t("rAddProtein"), desc: lang === "zh" ? "add tofu/beans/tempeh，提高飽足" : lang === "th" ? "เพิ่มเต้าหู้/ถั่ว/เทมเป" : "Add tofu/beans/tempeh for satiety." },
    { title: t("rLessNuts"), desc: lang === "zh" ? "healthy 但熱量密度高" : lang === "th" ? "ดีต่อสุขภาพแต่แคลสูง" : "Healthy but calorie-dense." },
  ]

  const tipsByRemaining = useMemo(() => {
    const tips: string[] = []
    if (remaining.protein > 25) tips.push(lang === "zh" ? "晚餐優先補蛋白：豆腐/毛豆/天貝 + 清湯/沙拉" : lang === "th" ? "มื้อถัดไปเน้นโปรตีน: เต้าหู้/ถั่วแระ/เทมเป + ซุปใส" : "Next meal: prioritize protein (tofu/edamame/tempeh) + soup/salad.")
    if (remaining.fiber > 10) tips.push(lang === "zh" ? "纖維不足：加倍蔬菜、選豆類、避免精緻主食" : lang === "th" ? "ไฟเบอร์ต่ำ: เพิ่มผัก/ถั่ว ลดคาร์บขัดสี" : "Low fiber: double veggies, choose beans, avoid refined carbs.")
    if (today.sugar > goal.sugar) tips.push(lang === "zh" ? "糖已超標：接下來飲料全無糖，甜點共享/跳過" : lang === "th" ? "น้ำตาลเกิน: ต่อไปดื่มไม่หวาน ของหวานแชร์/งด" : "Sugar high: go zero-sugar drinks, share/skip desserts.")
    if (today.sodium > goal.sodium) tips.push(lang === "zh" ? "鈉偏高：下一餐選清湯/蒸煮，醬分開" : lang === "th" ? "โซเดียมสูง: มื้อถัดไปซุปใส/นึ่ง แยกซอส" : "Sodium high: choose clear soup/steamed, sauce aside.")
    if (!tips.length) tips.push(lang === "zh" ? "今日節奏很好：維持無糖飲 + 半盤蔬菜即可" : lang === "th" ? "วันนี้ดีมาก: เครื่องดื่มไม่หวาน + ผักครึ่งจาน" : "Great pace: keep zero-sugar drinks + half-plate veggies.")
    return tips
  }, [remaining, today, goal, lang])

  // UI helpers
  const shellStyle = useMemo(() => ({
    background: `linear-gradient(180deg, ${theme.vars["--bg2"]} 0%, ${theme.vars["--bg"]} 55%, ${theme.vars["--bg"]} 100%)`,
    color: theme.vars["--text"],
    ...theme.vars,
  }), [theme])

  const accentBtn = "rounded-2xl text-white shadow-sm"

  return (
    <div className="min-h-screen" style={shellStyle}>
      <div className="mx-auto max-w-6xl p-4 md:p-8">
        {/* Header */}
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2">
              <div className="h-10 w-10 rounded-2xl bg-[var(--card)] shadow-sm ring-1 ring-[var(--border)] grid place-items-center">
                <Leaf className="h-5 w-5" style={{ color: theme.vars["--accent2"] }} />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{t("appTitle")}</h1>
                <p className="text-sm" style={{ color: theme.vars["--muted"] }}>{t("appSubtitle")}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-2xl border-[var(--border)] bg-[var(--card)]">
                  <Languages className="h-4 w-4 mr-2" />
                  {t("lang")}
                  <ChevronDown className="h-4 w-4 ml-2 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-2xl">
                {LANGS.map((l) => (
                  <DropdownMenuItem key={l.key} onClick={() => setLang(l.key as "zh" | "en" | "th")}>
                    {l.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-2xl border-[var(--border)] bg-[var(--card)]">
                  <Palette className="h-4 w-4 mr-2" />
                  {t("theme")}
                  <ChevronDown className="h-4 w-4 ml-2 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-2xl">
                <DropdownMenuItem onClick={() => setThemeKey("white")}>{t("themeWhite")}</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setThemeKey("thai")}>{t("themeThai")}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Goal */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-2xl border-[var(--border)] bg-[var(--card)]">
                  <Target className="h-4 w-4 mr-2" />
                  {t("goal")}：{goalName}
                  <ChevronDown className="h-4 w-4 ml-2 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-2xl">
                <DropdownMenuItem onClick={() => setGoalKey("cut")}>{GOAL_PRESETS.cut.name[lang]}</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setGoalKey("maintain")}>{GOAL_PRESETS.maintain.name[lang]}</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setGoalKey("gain")}>{GOAL_PRESETS.gain.name[lang]}</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setTab("deals")}>⭐ {t("premiumTitle")}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* 7-day plan CTA */}
            <Button
              className={accentBtn}
              style={{ background: theme.vars["--accent"], borderRadius: 16 }}
              onClick={() => setTab("guide")}
            >
              <CalendarDays className="h-4 w-4 mr-2" />
              {t("plan7d")}
            </Button>
          </div>
        </header>

        {/* Tabs */}
        <Tabs value={tab} onValueChange={setTab} className="mt-6">
          <TabsList className="rounded-2xl bg-[var(--card)] ring-1 ring-[var(--border)]">
            <TabsTrigger value="map" className="rounded-2xl">
              <MapPin className="h-4 w-4 mr-2" />{t("tabMap")}
            </TabsTrigger>
            <TabsTrigger value="guide" className="rounded-2xl">
              <Utensils className="h-4 w-4 mr-2" />{t("tabGuide")}
            </TabsTrigger>
            <TabsTrigger value="plan" className="rounded-2xl">
              <Flame className="h-4 w-4 mr-2" />{t("tabToday")}
            </TabsTrigger>
            <TabsTrigger value="deals" className="rounded-2xl">
              <Gift className="h-4 w-4 mr-2" />{t("tabDeals")}
            </TabsTrigger>
          </TabsList>

          {/* MAP */}
          <TabsContent value="map" className="mt-4">
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)]">
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: theme.vars["--muted"] }} />
                      <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t("searchPlaceholder")}
                        className="pl-9 rounded-2xl bg-[var(--bg)] border-[var(--border)]"
                      />
                    </div>
                    <Button variant="outline" className="rounded-2xl border-[var(--border)] bg-[var(--card)]">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid gap-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm" style={{ color: theme.vars["--text"] }}>{t("area")}</Label>
                      <div className="text-xs" style={{ color: theme.vars["--muted"] }}>{area}</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {AREA_OPTIONS.map((a) => (
                        <Button
                          key={a}
                          variant={area === a ? "default" : "outline"}
                          className="rounded-2xl"
                          style={
                            area === a
                              ? { background: theme.vars["--accent"], color: "white" }
                              : { background: theme.vars["--card"], borderColor: theme.vars["--border"] }
                          }
                          size="sm"
                          onClick={() => setArea(a)}
                        >
                          {a}
                        </Button>
                      ))}
                    </div>

                    <Separator className="bg-[var(--border)]" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Wifi className="h-4 w-4" />
                        <Label className="text-sm">{t("wifiRequired")}</Label>
                      </div>
                      <Switch checked={wifiRequired} onCheckedChange={setWifiRequired} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Leaf className="h-4 w-4" />
                        <Label className="text-sm">{t("veganOnly")}</Label>
                      </div>
                      <Switch checked={veganOnly} onCheckedChange={setVeganOnly} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">{t("maxKcal")}</Label>
                        <span className="text-xs tabular-nums" style={{ color: theme.vars["--muted"] }}>≤ {maxKcal[0]} kcal</span>
                      </div>
                      <Slider value={maxKcal} onValueChange={setMaxKcal} min={350} max={1000} step={50} />
                      <p className="text-xs" style={{ color: theme.vars["--muted"] }}>{t("maxKcalHint")}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)] lg:col-span-2">
                <CardContent className="p-5">
                  {loading ? (
                    <div className="text-center py-8">載入中...</div>
                  ) : filteredPlaces.length === 0 ? (
                    <div className="text-center py-8">沒有找到符合條件的餐廳</div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {/* List */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h2 className="text-lg font-semibold">{t("listTitle")}</h2>
                          <span className="text-xs" style={{ color: theme.vars["--muted"] }}>{t("listSortHint")}</span>
                        </div>

                        <div className="space-y-3">
                          {filteredPlaces.map((p) => (
                            <button
                              key={p.id}
                              onClick={() => setSelectedId(p.id)}
                              className={`w-full text-left rounded-2xl border p-4 transition shadow-sm hover:shadow ${
                                selectedId === p.id ? "text-white" : ""
                              }`}
                              style={
                                selectedId === p.id
                                  ? { background: theme.vars["--accent"], borderColor: theme.vars["--accent"], color: "white" }
                                  : { background: theme.vars["--card"], borderColor: theme.vars["--border"] }
                              }
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium">{p.name}</span>
                                    {p.wifiLikely ? (
                                      <Badge className="rounded-full" style={{ background: "rgba(255,255,255,0.18)", borderColor: "rgba(255,255,255,0.3)", color: "white" }}>Wi‑Fi</Badge>
                                    ) : (
                                      <Badge variant="outline" className="rounded-full">Wi‑Fi?</Badge>
                                    )}
                                  </div>
                                  <div className={`text-xs mt-1 ${selectedId === p.id ? "text-white/80" : ""}`} style={{ color: selectedId === p.id ? "rgba(255,255,255,.85)" : theme.vars["--muted"] }}>
                                    {p.area} · {p.addressHint}
                                  </div>
                                </div>
                                <div className={`text-right text-xs ${selectedId === p.id ? "text-white/80" : ""}`} style={{ color: selectedId === p.id ? "rgba(255,255,255,.85)" : theme.vars["--muted"] }}>
                                  <div className="tabular-nums">★ {p.rating.toFixed(1)}</div>
                                  <div>{"$".repeat(p.price)}</div>
                                </div>
                              </div>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {p.tags.map((tg) => (
                                  <span
                                    key={tg}
                                    className="text-xs px-2 py-1 rounded-full border"
                                    style={
                                      selectedId === p.id
                                        ? { borderColor: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.14)", color: "white" }
                                        : { borderColor: theme.vars["--border"], background: theme.vars["--chip"], color: theme.vars["--text"] }
                                    }
                                  >
                                    {tg}
                                  </span>
                                ))}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Detail */}
                      {selected && (
                        <div className="space-y-3">
                          <div className="rounded-3xl border p-4" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="text-lg font-semibold">{selected.name}</h3>
                                <p className="text-sm mt-1" style={{ color: theme.vars["--muted"] }}>{selected.area} · {selected.addressHint}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                {selected.wifiLikely && (
                                  <span className="inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs" style={{ background: "#ecfeff", borderColor: "#a5f3fc", color: "#155e75" }}>
                                    <Wifi className="h-3.5 w-3.5" /> Wi‑Fi
                                  </span>
                                )}
                                <span className="inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs" style={{ background: theme.vars["--card"], borderColor: theme.vars["--border"], color: theme.vars["--text"] }}>
                                  ★ {selected.rating.toFixed(1)}
                                </span>
                              </div>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-2">
                              {selected.tags.map((tg) => (
                                <Badge key={tg} variant="secondary" className="rounded-full" style={{ background: theme.vars["--chip"], color: theme.vars["--text"], border: `1px solid ${theme.vars["--border"]}` }}>
                                  {tg}
                                </Badge>
                              ))}
                            </div>

                            <div className="mt-4">
                              <div className="text-sm font-medium mb-2">{t("howToOrder")}</div>
                              <ul className="space-y-2">
                                {selected.highlights.map((h) => (
                                  <li key={h} className="text-sm flex gap-2" style={{ color: theme.vars["--text"] }}>
                                    <CheckCircle2 className="h-4 w-4 mt-0.5" style={{ color: theme.vars["--accent2"] }} />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <Separator className="my-4 bg-[var(--border)]" />

                            <div className="flex items-center justify-between">
                              <div className="text-sm font-medium">{t("menuEstimate")}</div>
                              <span className="text-xs" style={{ color: theme.vars["--muted"] }}>{t("tapToAdd")}</span>
                            </div>
                            <div className="mt-3 space-y-2">
                              {selected.menu.map((m) => (
                                <div key={m.item} className="rounded-2xl border p-3 flex items-start justify-between gap-3" style={{ borderColor: theme.vars["--border"], background: theme.vars["--card"] }}>
                                  <div>
                                    <div className="font-medium text-sm">{m.item}</div>
                                    <div className="mt-2 flex flex-wrap gap-2">
                                      {macroPill(t("kcal"), m.kcal, "")}
                                      {macroPill("P", m.protein, "g", m.protein >= 25 ? "good" : "default")}
                                      {macroPill(t("fiber"), m.fiber, "g", m.fiber >= 10 ? "good" : "default")}
                                      {macroPill(t("sugar"), m.sugar, "g", m.sugar <= 10 ? "good" : m.sugar <= 25 ? "warn" : "bad")}
                                      {macroPill(t("sodium"), m.sodium, "mg", m.sodium <= 800 ? "good" : m.sodium <= 1200 ? "warn" : "bad")}
                                    </div>
                                  </div>
                                  <Button
                                    className={accentBtn}
                                    size="sm"
                                    style={{ background: theme.vars["--accent"], borderRadius: 16 }}
                                    onClick={() => addMeal(m)}
                                  >
                                    <Plus className="h-4 w-4 mr-2" /> {t("add")}
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)]">
                            <CardContent className="p-4 space-y-2">
                              <div className="flex items-center gap-2 text-sm font-medium">
                                <Info className="h-4 w-4" />
                                {t("quickPhrase")}
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {[t("rNoSugar"), t("rSauce"), t("rLessOil"), t("rHalfCarb"), t("rAddProtein"), t("rLessNuts")].map((tt) => (
                                  <span key={tt} className="text-xs rounded-full border px-2 py-1" style={{ borderColor: theme.vars["--border"], background: theme.vars["--chip"], color: theme.vars["--text"] }}>
                                    {tt}
                                  </span>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* GUIDE */}
          <TabsContent value="guide" className="mt-4">
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)] lg:col-span-2">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold">{t("guideTitle")}</h2>
                  <p className="text-sm mt-1" style={{ color: theme.vars["--muted"] }}>{t("guideSubtitle")}</p>

                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {quickRules.map((r) => (
                      <div key={r.title} className="rounded-3xl border p-4" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                        <div className="font-medium">{r.title}</div>
                        <div className="text-sm mt-1" style={{ color: theme.vars["--muted"] }}>{r.desc}</div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-6 bg-[var(--border)]" />

                  <h3 className="text-lg font-semibold">{t("trapsTitle")}</h3>
                  <div className="mt-4 grid gap-3">
                    {[
                      { k: lang === "zh" ? "椰奶咖哩" : lang === "th" ? "แกงกะทิ" : "Coconut curry", v: "600–1000+ kcal", tip: lang === "zh" ? "減脂期少碰或分食；改清湯" : lang === "th" ? "ช่วงลดไขมันให้เลี่ยง/แบ่งกิน เลือกซุปใส" : "During cut: avoid/share; switch to clear soup." },
                      { k: "Pad Thai", v: "700–1100 kcal", tip: lang === "zh" ? "麵半份 + 少醬 + 加豆腐/蛋" : lang === "th" ? "เส้นครึ่งนึง + ลดซอส + เพิ่มเต้าหู้/ไข่" : "Half noodles + less sauce + add tofu/egg." },
                      { k: lang === "zh" ? "泰奶/含糖飲" : lang === "th" ? "ชานม/เครื่องดื่มหวาน" : "Sugary drinks", v: "250–500 kcal", tip: lang === "zh" ? "no sugar / less syrup" : lang === "th" ? "ไม่ใส่น้ำตาล / ลดไซรัป" : "No sugar / less syrup." },
                      { k: lang === "zh" ? "堅果/酪梨加料" : lang === "th" ? "ท็อปปิ้งถั่ว/อะโวคาโด" : "Nuts/avocado add-ons", v: "+150–300 kcal", tip: lang === "zh" ? "半份即可" : lang === "th" ? "เอาแค่ครึ่ง" : "Half portion." },
                    ].map((x) => (
                      <div key={x.k} className="rounded-3xl border p-4 flex items-start justify-between gap-3" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                        <div>
                          <div className="font-medium">{x.k}</div>
                          <div className="text-sm mt-1" style={{ color: theme.vars["--muted"] }}>Est: {x.v}</div>
                        </div>
                        <div className="text-sm" style={{ color: theme.vars["--text"] }}>{x.tip}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)]">
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-lg font-semibold">{t("todayGoal")}（{goalName}）</h2>
                  <div className="space-y-3">
                    {[
                      { label: t("kcal"), key: "kcal", unit: "kcal", max: goal.kcal },
                      { label: t("protein"), key: "protein", unit: "g", max: goal.protein },
                      { label: t("fiber"), key: "fiber", unit: "g", max: goal.fiber },
                      { label: t("sugar"), key: "sugar", unit: "g", max: goal.sugar },
                      { label: t("sodium"), key: "sodium", unit: "mg", max: goal.sodium },
                    ].map((m) => {
                      const val = today[m.key as keyof typeof today] as number
                      const pct = clamp((val / m.max) * 100, 0, 120)
                      return (
                        <div key={m.key} className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span style={{ color: theme.vars["--text"] }}>{m.label}</span>
                            <span className="tabular-nums" style={{ color: theme.vars["--muted"] }}>
                              {val}/{m.max} {m.unit}
                            </span>
                          </div>
                          <Progress value={pct} className="h-2 rounded-full" />
                        </div>
                      )
                    })}
                  </div>

                  <Separator className="bg-[var(--border)]" />

                  <div>
                    <div className="text-sm font-medium">{t("nextMealTips")}</div>
                    <ul className="mt-2 space-y-2">
                      {tipsByRemaining.map((tip) => (
                        <li key={tip} className="text-sm flex gap-2" style={{ color: theme.vars["--text"] }}>
                          <CheckCircle2 className="h-4 w-4 mt-0.5" style={{ color: theme.vars["--accent2"] }} />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className={accentBtn + " w-full"} style={{ background: theme.vars["--accent"], borderRadius: 16 }} onClick={() => setTab("map")}>
                    {t("goPickMeal")}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TODAY */}
          <TabsContent value="plan" className="mt-4">
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)] lg:col-span-2">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-semibold">{t("dashboardTitle")}</h2>
                      <p className="text-sm mt-1" style={{ color: theme.vars["--muted"] }}>{t("dashboardSubtitle")}</p>
                    </div>
                    <Button
                      variant="outline"
                      className="rounded-2xl border-[var(--border)] bg-[var(--card)]"
                      onClick={() => setToday({ ...today, water: today.water + 0.25 })}
                    >
                      {t("addWater")}
                    </Button>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border p-5" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">{t("kcalRemaining")}</div>
                        <div className="text-xs" style={{ color: theme.vars["--muted"] }}>Target {goal.kcal} kcal</div>
                      </div>
                      <div className="mt-3 text-3xl font-semibold tabular-nums">
                        {remaining.kcal} <span className="text-base font-normal" style={{ color: theme.vars["--muted"] }}>kcal</span>
                      </div>
                      <div className="mt-3">
                        <Progress value={clamp((today.kcal / goal.kcal) * 100, 0, 120)} className="h-2 rounded-full" />
                        <div className="mt-2 text-xs tabular-nums" style={{ color: theme.vars["--muted"] }}>{t("eaten")} {today.kcal} kcal</div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {macroPill(lang === "zh" ? "蛋白剩" : lang === "th" ? "โปรตีนเหลือ" : "P left", remaining.protein, "g", remaining.protein <= 10 ? "good" : "warn")}
                        {macroPill(lang === "zh" ? "纖維剩" : lang === "th" ? "ไฟเบอร์เหลือ" : "Fiber left", remaining.fiber, "g", remaining.fiber <= 5 ? "good" : "warn")}
                        {macroPill(lang === "zh" ? "糖剩" : lang === "th" ? "น้ำตาลเหลือ" : "Sugar left", remaining.sugar, "g", today.sugar <= goal.sugar ? "good" : "bad")}
                        {macroPill(lang === "zh" ? "鈉剩" : lang === "th" ? "โซเดียมเหลือ" : "Na left", remaining.sodium, "mg", today.sodium <= goal.sodium ? "good" : "bad")}
                      </div>
                    </div>

                    <div className="rounded-3xl border p-5" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                      <div className="text-sm font-medium">{t("behaviorGoals")}</div>
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="text-sm">{t("water")}</div>
                          <div className="text-sm tabular-nums">{today.water.toFixed(2)} L / 2.0 L</div>
                        </div>
                        <Progress value={clamp((today.water / 2.0) * 100, 0, 120)} className="h-2 rounded-full" />

                        <div className="flex items-center justify-between mt-3">
                          <div className="text-sm">{t("steps")}</div>
                          <div className="text-sm tabular-nums">{today.steps} / 8000</div>
                        </div>
                        <Progress value={clamp((today.steps / 8000) * 100, 0, 120)} className="h-2 rounded-full" />

                        <div className="rounded-2xl border p-3 text-sm" style={{ borderColor: theme.vars["--border"], background: theme.vars["--card"], color: theme.vars["--text"] }}>
                          <div className="font-medium flex items-center gap-2">
                            <Info className="h-4 w-4" /> {t("miniGoal")}
                          </div>
                          <ul className="mt-2 list-disc pl-5 space-y-1 text-sm">
                            <li>{lang === "zh" ? "2 餐半盤蔬菜" : lang === "th" ? "2 มื้อผักครึ่งจาน" : "2 meals half‑plate veggies"}</li>
                            <li>{lang === "zh" ? "含糖飲 0 杯（或最多 1 杯）" : lang === "th" ? "เครื่องดื่มหวาน 0 แก้ว (สูงสุด 1)" : "0 sugary drinks (max 1)"}</li>
                            <li>{lang === "zh" ? "甜點共享/半份" : lang === "th" ? "ของหวานแชร์/ครึ่งนึง" : "Share dessert / half portion"}</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6 bg-[var(--border)]" />

                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{t("tipsTitle")}</h3>
                    <Button className={accentBtn} style={{ background: theme.vars["--accent"], borderRadius: 16 }} onClick={() => setTab("map")}>
                      {t("pickFromPlaces")}
                    </Button>
                  </div>
                  <div className="mt-4 grid gap-3">
                    {tipsByRemaining.map((tip) => (
                      <div key={tip} className="rounded-3xl border p-4 flex items-start gap-2" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                        <CheckCircle2 className="h-4 w-4 mt-0.5" style={{ color: theme.vars["--accent2"] }} />
                        <div className="text-sm">{tip}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)]">
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-lg font-semibold">{t("quickLog")}</h2>
                  <p className="text-sm" style={{ color: theme.vars["--muted"] }}>{t("quickLogHint")}</p>

                  <div className="grid gap-3">
                    {[
                      { n: lang === "zh" ? "清湯+炒菜(少油)" : lang === "th" ? "ซุปใส + ผัดผัก(ลดน้ำมัน)" : "Clear soup + stir-fry (less oil)", kcal: 520, protein: 30, fiber: 10, sugar: 8, sodium: 1100 },
                      { n: lang === "zh" ? "大沙拉+豆腐" : lang === "th" ? "สลัดใหญ่ + เต้าหู้" : "Big salad + tofu", kcal: 480, protein: 26, fiber: 13, sugar: 7, sodium: 700 },
                    ].map((x) => (
                      <button
                        key={x.n}
                        className="w-full text-left rounded-3xl border p-4 hover:shadow-sm transition"
                        style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}
                        onClick={() => addMeal({ item: x.n, kcal: x.kcal, protein: x.protein, fiber: x.fiber, sugar: x.sugar, sodium: x.sodium })}
                      >
                        <div className="font-medium">{x.n}</div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {macroPill(t("kcal"), x.kcal, "")}
                          {macroPill("P", x.protein, "g")}
                          {macroPill(t("fiber"), x.fiber, "g")}
                        </div>
                      </button>
                    ))}
                  </div>

                  <Separator className="bg-[var(--border)]" />

                  <div className="text-sm font-medium">{t("todaySummary")}</div>
                  <div className="grid gap-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span>{t("kcal")}</span>
                      <span className="tabular-nums">{today.kcal}/{goal.kcal}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{t("protein")}</span>
                      <span className="tabular-nums">{today.protein}/{goal.protein} g</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{t("fiber")}</span>
                      <span className="tabular-nums">{today.fiber}/{goal.fiber} g</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{t("sugar")}</span>
                      <span className={`tabular-nums ${today.sugar <= goal.sugar ? "text-emerald-700" : "text-rose-700"}`}>{today.sugar}/{goal.sugar} g</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{t("sodium")}</span>
                      <span className={`tabular-nums ${today.sodium <= goal.sodium ? "text-emerald-700" : "text-rose-700"}`}>{today.sodium}/{goal.sodium} mg</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full rounded-2xl border-[var(--border)] bg-[var(--card)]"
                    onClick={() =>
                      setToday({
                        kcal: 0,
                        protein: 0,
                        fiber: 0,
                        sugar: 0,
                        sodium: 0,
                        water: 0,
                        steps: 0,
                      })
                    }
                  >
                    {t("resetToday")}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* DEALS */}
          <TabsContent value="deals" className="mt-4">
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)] lg:col-span-2">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-semibold">{t("dealsTitle")}</h2>
                      <p className="text-sm mt-1" style={{ color: theme.vars["--muted"] }}>{t("dealsSubtitle")}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                      {chip(t("featured"))}
                      {chip(t("sponsored"))}
                      {chip(t("affiliate"))}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3">
                    {SAMPLE_DEALS.map((d) => {
                      const badge = d.tag === "sponsored" ? t("sponsored") : t("affiliate")
                      const badgeIcon = d.tag === "sponsored" ? <Sparkles className="h-3.5 w-3.5" /> : <BadgePercent className="h-3.5 w-3.5" />
                      return (
                        <div key={d.id} className="rounded-3xl border p-4 flex items-start justify-between gap-3" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                          <div>
                            <div className="flex items-center gap-2">
                              <div className="font-medium">{d.title}</div>
                              <span className="inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs" style={{ borderColor: theme.vars["--border"], background: theme.vars["--card"], color: theme.vars["--text"] }}>
                                {badgeIcon}
                                {badge}
                              </span>
                            </div>
                            <div className="text-sm mt-1" style={{ color: theme.vars["--muted"] }}>{d.partner}</div>
                            <div className="text-sm mt-2" style={{ color: theme.vars["--text"] }}>{d.desc}</div>
                          </div>
                          <div className="flex flex-col gap-2 min-w-[120px]">
                            <Button
                              className={accentBtn}
                              style={{ background: theme.vars["--accent"], borderRadius: 16 }}
                              onClick={() => {
                                alert("Prototype: open partner flow (deep link / booking / checkout)")
                              }}
                            >
                              {d.cta === "claim" ? t("claim") : t("view")}
                              <ExternalLink className="h-4 w-4 ml-2" />
                            </Button>
                            <Button
                              variant="outline"
                              className="rounded-2xl border-[var(--border)] bg-[var(--card)]"
                              onClick={() => setTab("map")}
                            >
                              {lang === "zh" ? "找替代餐" : lang === "th" ? "หาร้านอื่น" : "Find alternatives"}
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <Separator className="my-6 bg-[var(--border)]" />

                  <div className="rounded-3xl border p-5" style={{ borderColor: theme.vars["--border"], background: theme.vars["--card"] }}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <Crown className="h-5 w-5" style={{ color: theme.vars["--accent2"] }} />
                          <h3 className="text-lg font-semibold">{t("premiumTitle")}</h3>
                        </div>
                        <p className="text-sm mt-1" style={{ color: theme.vars["--muted"] }}>{t("premiumDesc")}</p>
                        <ul className="mt-4 space-y-2 text-sm">
                          <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5" style={{ color: theme.vars["--accent2"] }} />{lang === "zh" ? "進階篩選：Wi‑Fi/純素/鈉/糖/蛋白門檻" : lang === "th" ? "ฟิลเตอร์ขั้นสูง: Wi‑Fi/วีแกน/โซเดียม/น้ำตาล/โปรตีน" : "Advanced filters: Wi‑Fi/vegan/sodium/sugar/protein"}</li>
                          <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5" style={{ color: theme.vars["--accent2"] }} />{lang === "zh" ? "個人化 7 天餐計劃 + 自動購物清單" : lang === "th" ? "แผนอาหาร 7 วัน + ลิสต์ซื้อของ" : "Personal 7‑day meal plan + grocery list"}</li>
                          <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5" style={{ color: theme.vars["--accent2"] }} />{lang === "zh" ? "更多合作優惠 & 專屬折扣碼" : lang === "th" ? "ดีลพิเศษ + โค้ดส่วนลด" : "More partner perks + exclusive codes"}</li>
                          <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5" style={{ color: theme.vars["--accent2"] }} />{lang === "zh" ? "無廣告，資料匯出" : lang === "th" ? "ไม่มีโฆษณา ส่งออกข้อมูล" : "Ad‑free + data export"}</li>
                        </ul>
                      </div>
                      <div className="min-w-[160px]">
                        <Button className={accentBtn + " w-full"} style={{ background: theme.vars["--accent"], borderRadius: 16 }} onClick={() => alert("Prototype: start subscription paywall")}>
                          <Crown className="h-4 w-4 mr-2" /> {t("upgrade")}
                        </Button>
                        <p className="text-xs mt-2" style={{ color: theme.vars["--muted"] }}>
                          {lang === "zh" ? "原型：此處接 Stripe / IAP" : lang === "th" ? "เดโม่: เชื่อม IAP/Stripe" : "Prototype: connect IAP/Stripe here"}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl shadow-sm ring-1 ring-[var(--border)] bg-[var(--card)]">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold">{lang === "zh" ? "變現儀表板（示意）" : lang === "th" ? "แดชบอร์ดรายได้ (เดโม่)" : "Revenue dashboard (demo)"}</h3>
                  <div className="grid gap-3">
                    <div className="rounded-3xl border p-4" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                      <div className="text-sm" style={{ color: theme.vars["--muted"] }}>{lang === "zh" ? "本週轉換" : lang === "th" ? "คอนเวอร์ชันสัปดาห์นี้" : "This week conversion"}</div>
                      <div className="mt-2 text-2xl font-semibold tabular-nums">3.8%</div>
                      <div className="text-xs" style={{ color: theme.vars["--muted"] }}>{lang === "zh" ? "地標 → 下單/預約" : lang === "th" ? "ร้าน → ซื้อ/จอง" : "Place → purchase/booking"}</div>
                    </div>
                    <div className="rounded-3xl border p-4" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                      <div className="text-sm" style={{ color: theme.vars["--muted"] }}>ARPU (demo)</div>
                      <div className="mt-2 text-2xl font-semibold tabular-nums">฿ 42</div>
                      <div className="text-xs" style={{ color: theme.vars["--muted"] }}>{lang === "zh" ? "訂閱 + 導購 + 贊助" : lang === "th" ? "สมาชิก + แอฟฟิลิเอต + สปอนเซอร์" : "Subs + affiliate + sponsored"}</div>
                    </div>
                    <div className="rounded-3xl border p-4" style={{ borderColor: theme.vars["--border"], background: theme.vars["--bg"] }}>
                      <div className="text-sm" style={{ color: theme.vars["--muted"] }}>{lang === "zh" ? "最熱合作類別" : lang === "th" ? "หมวดพาร์ทเนอร์ยอดนิยม" : "Top partner category"}</div>
                      <div className="mt-2 text-2xl font-semibold">{lang === "zh" ? "健身房" : lang === "th" ? "ฟิตเนส" : "Gyms"}</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {chip(lang === "zh" ? "外送" : lang === "th" ? "เดลิเวอรี" : "Delivery")}
                        {chip(lang === "zh" ? "營養品" : lang === "th" ? "โภชนาการ" : "Nutrition")}
                        {chip(lang === "zh" ? "餐廳" : lang === "th" ? "ร้านอาหาร" : "Restaurants")}
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="rounded-2xl border-[var(--border)] bg-[var(--card)]"
                    onClick={() => alert("Prototype: open partner onboarding page")}
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    {lang === "zh" ? "商家合作入口（原型）" : lang === "th" ? "พาร์ทเนอร์ออนบอร์ด (เดโม่)" : "Partner onboarding (demo)"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <footer className="mt-8 text-xs" style={{ color: theme.vars["--muted"] }}>
          {t("footer")}
        </footer>
      </div>
    </div>
  )
}

