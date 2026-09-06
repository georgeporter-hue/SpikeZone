'use client'
import { ANDALUSIA_CLUBS, CLUB_PROVINCES, getClubsByProvince } from "@/lib/clubs"
import { ChevronRight, Medal, Target, Trophy } from 'lucide-react'
import Link from 'next/link'
import { ScreenHeader } from '@/components/screen-header'
import { AthleteAvatar } from '@/components/athlete-avatar'
import { useRef, useState } from 'react'
import { Card } from '@/components/ui/primitives'
import { cn } from "@/lib/utils"
import { getAthlete } from '@/lib/sample-data'
import { getCategory } from '@/lib/category'
import { REGIONS } from '@/lib/regions'
import { CURRENT_ATHLETE_ID } from '@/lib/sample-data'
import { useStore, useMyResults } from '@/components/store'

export function ProfileScreen() {
  const { spike, achievements, athletes, updateAthlete } = useStore()
  const me = athletes.find((athlete) => athlete.id === CURRENT_ATHLETE_ID) ?? getAthlete(CURRENT_ATHLETE_ID)!
  const [birthDate, setBirthDate] = useState(me.birthDate ?? '')
  const [sex, setSex] = useState<"M" | "F">(me.sex)
  const [region, setRegion] = useState(me.region ?? "")
  const [club, setClub] = useState(me.club ?? "")
  const [clubOpen, setClubOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [avatarOpen, setAvatarOpen] = useState(false)
  const [avatarCategory, setAvatarCategory] = useState("All")
  const [avatarPage, setAvatarPage] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const availableAvatars = [
    { name: "Runner", src: "/avatars/runner-1.png", category: "Runners" },
    { name: "Sprinter", src: "/avatars/sprinter.png", category: "Runners" },
    { name: "Track Girl", src: "/avatars/track-girl.png", category: "Runners" },
    { name: "Track Guy", src: "/avatars/track-guy.png", category: "Runners" },

    { name: "Hurdler", src: "/avatars/hurdler.png", category: "Hurdles" },
    { name: "Start Line", src: "/avatars/start-line.png", category: "Hurdles" },

    { name: "Long Jump", src: "/avatars/long-jump.png", category: "Jumpers" },
    { name: "High Jump", src: "/avatars/high-jump.png", category: "Jumpers" },
    { name: "Pole Vault", src: "/avatars/pole-vault.png", category: "Jumpers" },
    { name: "Finish", src: "/avatars/finish.png", category: "Jumpers" },

    { name: "Shot Put", src: "/avatars/shot-put.png", category: "Throwers" },
    { name: "Discus", src: "/avatars/discus.png", category: "Throwers" },
    { name: "Medal", src: "/avatars/medal.png", category: "Throwers" },
    { name: "Trophy", src: "/avatars/trophy.png", category: "Style" },

    { name: "Track", src: "/avatars/track.png", category: "Style" },
    { name: "Lightning", src: "/avatars/lightning.png", category: "Style" },
    { name: "Flame", src: "/avatars/flame.png", category: "Style" },
    { name: "Determination", src: "/avatars/determination.png", category: "Style" },
    { name: "Eagle", src: "/avatars/eagle.png", category: "Style" },
    { name: "Discipline", src: "/avatars/discipline.png", category: "Style" },
  ]


  const results = useMyResults()
  const unlocked = achievements.filter(a=>a.state==='unlocked').length
  return (
    <div>
      <ScreenHeader title="Profile" showProfile={false} />

      <div className="space-y-4 px-4 py-5">
        {/* Athlete identity */}
        <Card className="overflow-hidden">
          <div className="p-5">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <AthleteAvatar
                  athlete={me}
                  className="size-28 text-3xl ring-4 ring-primary/10"
                />

                <div className="absolute -bottom-1 -right-1 flex gap-1">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex size-10 items-center justify-center rounded-full border-4 border-card bg-primary text-lg text-primary-foreground shadow-lg transition-transform hover:scale-105"
                    aria-label="Upload profile photo"
                  >
                    📷
                  </button>

                  <button
                    type="button"
                    onClick={() => setAvatarOpen(!avatarOpen)}
                    className="flex size-10 items-center justify-center rounded-full border-4 border-card bg-card text-lg shadow-lg transition-transform hover:scale-105"
                    aria-label="Choose avatar"
                  >
                    ✨
                  </button>
                </div>

                {avatarOpen && (
                  <AvatarPicker
                    availableAvatars={availableAvatars}
                    selectedAvatar={me.avatar}
                    category={avatarCategory}
                    page={avatarPage}
                    onCategoryChange={(value) => {
                      setAvatarCategory(value)
                      setAvatarPage(0)
                    }}
                    onPageChange={setAvatarPage}
                    onSelect={(src) => {
                      updateAthlete(me.id, { avatar: src })
                      setAvatarOpen(false)
                    }}
                    onUpload={() => fileInputRef.current?.click()}
                  />
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (!file) return

                    const reader = new FileReader()

                    reader.onload = () => {
                      if (typeof reader.result === "string") {
                        updateAthlete(me.id, { avatar: reader.result })
                      }
                    }

                    reader.readAsDataURL(file)
                    e.target.value = ""
                  }}
                />
              </div>

              <p className="mt-4 font-display text-2xl font-bold">
                {me.fullName}
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {me.username}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <div className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2">
                  <img
                    src={REGIONS.find((r) => r.value === me.region)?.flag ?? "/flags/andalusia.svg"}
                    alt=""
                    className="size-5 rounded-sm object-cover"
                  />
                  <span className="text-sm font-semibold">
                    {REGIONS.find((r) => r.value === me.region)?.label ?? "Sin comunidad"}
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2">
                  <span>🏃</span>
                  <span className="max-w-[180px] truncate text-sm font-semibold">
                    {ANDALUSIA_CLUBS.find((c) => c.value === me.club)?.label ?? "Sin club"}
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-2">
                  <span>🏅</span>
                  <span className="text-sm font-bold text-primary">
                    {me.category}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDetailsOpen(!detailsOpen)}
              className="mt-5 flex w-full items-center gap-3 rounded-2xl border border-border bg-background p-4 text-left transition-all hover:border-primary/40 hover:bg-primary/5"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-lg">
                ⚙️
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-semibold">Athlete Details</p>
                <p className="text-xs text-muted-foreground">
                  Manage your personal information
                </p>
              </div>

              <ChevronRight
                className={cn(
                  "size-5 text-muted-foreground transition-transform",
                  detailsOpen && "rotate-90",
                )}
              />
            </button>
          </div>
        </Card>

        {/* Athlete details */}
        {detailsOpen && (
          <Card className="p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
              Athlete Details
            </p>

            <label className="mt-4 block text-sm font-medium">
              Fecha de nacimiento
            </label>

            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="mt-2 w-full min-w-0 max-w-full appearance-none rounded-2xl border border-border bg-background px-4 py-3"
            />

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Representation
              </p>

              <label className="mt-2 block cursor-pointer">
                <div className="relative rounded-2xl border border-primary/30 bg-primary/10 p-3 shadow-sm transition-all hover:border-primary/50 hover:bg-primary/15 active:scale-[0.99]">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
                      <img
                        src={REGIONS.find((r) => r.value === region)?.flag ?? "/flags/andalusia.svg"}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        Community
                      </p>

                      <p className="truncate text-base font-bold text-foreground">
                        {REGIONS.find((r) => r.value === region)?.label ?? "Selecciona tu comunidad"}
                      </p>
                    </div>

                    <span className="text-lg font-semibold text-primary">
                      ⌄
                    </span>
                  </div>

                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    aria-label="Community"
                    className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                  >
                    {REGIONS.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>
              </label>

              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setClubOpen(!clubOpen)}
                  className="w-full rounded-2xl border border-primary/30 bg-primary/10 p-3 text-left shadow-sm transition-all hover:border-primary/50 hover:bg-primary/15 active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-xl">
                      🏃
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        Club
                      </p>

                      <p className="truncate text-base font-bold text-foreground">
                        {ANDALUSIA_CLUBS.find((c) => c.value === club)?.label ?? "Selecciona tu club"}
                      </p>
                    </div>

                    <span className="text-lg font-semibold text-primary">
                      {clubOpen ? "⌃" : "⌄"}
                    </span>
                  </div>
                </button>

                {clubOpen && (
                  <div className="mt-2 max-h-80 overflow-y-auto rounded-2xl border border-border bg-card p-2 shadow-lg">
                    <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      Clubes federados · Andalucía
                    </p>

                    {CLUB_PROVINCES.map((province) => (
                      <div key={province} className="mb-2">
                        <p className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-primary">
                          {province}
                        </p>

                        {getClubsByProvince(province).map((clubOption) => (
                          <button
                            key={clubOption.value}
                            type="button"
                            onClick={() => {
                              setClub(clubOption.value)
                              setClubOpen(false)
                            }}
                            className={cn(
                              "w-full rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-primary/10",
                              club === clubOption.value &&
                                "bg-primary/15 font-bold text-primary",
                            )}
                          >
                            {clubOption.label}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium">Sexo</label>

              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSex("M")}
                  className={
                    sex === "M"
                      ? "rounded-xl border-2 border-green-600 bg-green-600 p-3 font-bold text-white"
                      : "rounded-xl border p-3"
                  }
                >
                  Masculino
                </button>

                <button
                  type="button"
                  onClick={() => setSex("F")}
                  className={
                    sex === "F"
                      ? "rounded-xl border-2 border-green-600 bg-green-600 p-3 font-bold text-white"
                      : "rounded-xl border p-3"
                  }
                >
                  Femenino
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-border bg-background p-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Category
              </p>
              <p className="mt-1 text-lg font-black">
                {birthDate ? getCategory(birthDate) : me.category}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Automatically calculated from your date of birth
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!birthDate) return
                const category = getCategory(birthDate)
                updateAthlete(me.id, {
                  birthDate,
                  category,
                  sex,
                  region,
                  club,
                })
                setSaved(true)
                setTimeout(() => setSaved(false), 2000)
              }}
              className="mt-4 w-full rounded-2xl bg-primary px-4 py-3 font-semibold text-primary-foreground"
            >
              {saved ? "✓ Perfil guardado" : "Guardar perfil"}
            </button>
          </Card>
        )}

        {/* Stats */}
        <Card className="p-5">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="font-display text-2xl font-bold text-primary">
                {spike.score}
              </p>
              <p className="text-[10px] uppercase text-muted-foreground">
                Score
              </p>
            </div>

            <div>
              <p className="font-display text-2xl font-bold">
                {results.length}
              </p>
              <p className="text-[10px] uppercase text-muted-foreground">
                Results
              </p>
            </div>

            <div>
              <p className="font-display text-2xl font-bold">
                {unlocked}
              </p>
              <p className="text-[10px] uppercase text-muted-foreground">
                Badges
              </p>
            </div>
          </div>
        </Card>

        {/* Navigation */}
        <Card className="divide-y divide-border">
          <Link href="/marks" className="flex items-center gap-3 p-4">
            <Target className="size-5 text-primary" />
            <span className="flex-1 font-semibold">Personal marks</span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </Link>

          <Link href="/ranking" className="flex items-center gap-3 p-4">
            <Medal className="size-5 text-primary" />
            <span className="flex-1 font-semibold">My rankings</span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </Link>

          <Link href="/achievements" className="flex items-center gap-3 p-4">
            <Trophy className="size-5 text-primary" />
            <span className="flex-1 font-semibold">Achievements</span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </Link>
        </Card>
      </div>
    </div>
  )
}
function AvatarPicker({
  availableAvatars,
  selectedAvatar,
  category,
  page,
  onCategoryChange,
  onPageChange,
  onSelect,
  onUpload,
}: {
  availableAvatars: {
    name: string
    src: string
    category: string
  }[]
  selectedAvatar?: string
  category: string
  page: number
  onCategoryChange: (value: string) => void
  onPageChange: (value: number) => void
  onSelect: (src: string) => void
  onUpload: () => void
}) {
  const filtered =
    category === "All"
      ? availableAvatars
      : availableAvatars.filter((avatar) => avatar.category === category)

  const perPage = 8
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const currentPage = Math.min(page, totalPages - 1)
  const visible = filtered.slice(
    currentPage * perPage,
    currentPage * perPage + perPage,
  )

  const categories = [
    { value: "All", label: "▦ All" },
    { value: "Runners", label: "🏃 Runners" },
    { value: "Jumpers", label: "🦘 Jumpers" },
    { value: "Throwers", label: "🎯 Throwers" },
    { value: "Hurdles", label: "🚧 Hurdles" },
    { value: "Style", label: "★ Style" },
  ]

  const previous = () =>
    onPageChange(currentPage > 0 ? currentPage - 1 : totalPages - 1)

  const next = () =>
    onPageChange(currentPage < totalPages - 1 ? currentPage + 1 : 0)

  return (
    <div className="absolute left-1/2 top-full z-30 mt-3 w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl border border-border bg-card p-4 shadow-2xl">
      <div className="mb-4">
        <p className="text-sm font-black text-foreground">
          Choose Your Avatar
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Show your style. Represent your sport.
        </p>
      </div>

      <div className="no-scrollbar -mx-1 mb-4 flex gap-2 overflow-x-auto px-1">
        {categories.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onCategoryChange(item.value)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-2 text-xs font-bold transition-all",
              category === item.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background hover:border-primary/40",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={previous}
          aria-label="Previous avatars"
          className="absolute -left-3 top-[36px] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-lg font-black shadow-lg transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          ‹
        </button>

        <div
          className="grid grid-cols-4 gap-3 px-1 touch-pan-y"
          onTouchStart={(e) => {
            const touch = e.touches[0]
            e.currentTarget.dataset.touchX = String(touch.clientX)
          }}
          onTouchEnd={(e) => {
            const startX = Number(e.currentTarget.dataset.touchX || 0)
            const endX = e.changedTouches[0]?.clientX ?? startX
            const distance = endX - startX

            if (Math.abs(distance) > 45) {
              if (distance < 0) next()
              else previous()
            }
          }}
        >
          {visible.map((avatar) => (
            <div key={avatar.src} className="flex min-w-0 flex-col items-center">
              <button
                type="button"
                onClick={() => onSelect(avatar.src)}
                aria-label={`Choose ${avatar.name}`}
                className={cn(
                  "group aspect-square w-full max-w-[92px] overflow-hidden rounded-2xl border-2 bg-background p-0 transition-all hover:scale-105 hover:border-primary",
                  selectedAvatar === avatar.src
                    ? "border-primary shadow-[0_0_0_3px_var(--primary)]"
                    : "border-border",
                )}
              >
                <img
                  src={avatar.src}
                  alt=""
                  className="block h-full w-full rounded-2xl object-cover object-center"
                />
              </button>

              <p className="mt-1 w-full truncate text-center text-[9px] font-bold text-muted-foreground">
                {avatar.name}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next avatars"
          className="absolute -right-3 top-[36px] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-lg font-black shadow-lg transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          ›
        </button>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to avatar page ${index + 1}`}
            onClick={() => onPageChange(index)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              index === currentPage
                ? "w-5 bg-primary"
                : "w-1.5 bg-muted-foreground/30",
            )}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onUpload}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background p-3 text-sm font-bold transition-colors hover:border-primary/40 hover:bg-primary/5"
      >
        📷 Upload Your Own Photo
      </button>
    </div>
  )
}
