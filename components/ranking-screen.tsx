'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Globe, Info, Medal, Users } from 'lucide-react'
import { ScreenHeader } from '@/components/screen-header'
import { AthleteAvatar } from '@/components/athlete-avatar'
import {
  Badge,
  Card,
  Segmented,
  Skeleton,
  VerificationBadge,
  useDelayedReady,
} from '@/components/ui/primitives'
import { ATHLETES, useStore } from '@/components/store'
import { buildRanking, compareMyPb, type RankingEntry } from '@/lib/ranking'
import { EVENTS, getEvent } from '@/lib/events'
import { CURRENT_ATHLETE_ID } from '@/lib/sample-data'
import { cn } from '@/lib/utils'
import type { Category, Scope, Sex } from '@/lib/types'
import { REGIONS } from '@/lib/regions'

const SCOPES: { value: Scope; label: string }[] = [
  { value: 'World', label: 'World' },
  { value: 'Spain', label: 'Spain' },
  { value: 'Region', label: 'Region' },
  { value: 'Friends', label: 'Friends' },
]

const SEASONS = ['2026', '2025', 'All-time']


const CATEGORIES: (Category | 'Absolute' | 'all')[] = ['all', 'U12', 'U14', 'U16', 'U18', 'U20', 'U23', 'Absolute', 'M35', 'M40', 'M45', 'M50', 'M55', 'M60', 'M65', 'M70']

export function RankingScreen() {
  const ready = useDelayedReady()
  const { results } = useStore()

  const [scope, setScope] = useState<Scope>('Region')
  const [sex, setSex] = useState<Sex>('F')
  const [category, setCategory] = useState<Category | 'Absolute' | 'all'>('all')
  const [eventId, setEventId] = useState('100m')
  const [season, setSeason] = useState('2026')
  const [region, setRegion] = useState('Andalusia')
  const [isComparingPb, setIsComparingPb] = useState(false)

  const entries = useMemo(
    () => buildRanking(results, ATHLETES, scope, { sex, category, eventId, season, region }),
    [results, scope, sex, category, eventId, season, region],
  )

  const compareWorld = useMemo(
    () =>
      compareMyPb(results, ATHLETES, 'World', {
        sex,
        category,
        eventId,
        season,
        region,
      }),
    [results, sex, category, eventId, season, region],
  )

  const compareSpain = useMemo(
    () =>
      compareMyPb(results, ATHLETES, 'Spain', {
        sex,
        category,
        eventId,
        season,
        region,
      }),
    [results, sex, category, eventId, season, region],
  )

  const compareRegion = useMemo(
    () =>
      compareMyPb(results, ATHLETES, 'Region', {
        sex,
        category,
        eventId,
        season,
        region,
      }),
    [results, sex, category, eventId, season, region],
  )

  const selectedRegion = useMemo(
    () => REGIONS.find((r) => r.value === region),
    [region],
  )

  const event = getEvent(eventId)

  const compareButton = (
    <div className="px-4 pt-3">
      <button
        type="button"
        onClick={() => setIsComparingPb(!isComparingPb)}
        className={cn(
          "w-full rounded-2xl border p-3 text-left transition-all",
          isComparingPb
            ? "border-primary bg-primary/10 shadow-[0_0_0_1px_var(--primary),0_0_20px_-8px_var(--primary)]"
            : "border-border bg-card hover:border-primary/40"
        )}
      >
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-lg">
            ⚡
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-foreground">
              Compare My PB
            </p>

            <p className="text-xs text-muted-foreground">
              {isComparingPb
                ? "Comparando tu PB con este ranking"
                : "Compara tu mejor marca con otros rankings"}
            </p>
          </div>

          <div
            className={cn(
              "flex h-6 w-11 items-center rounded-full p-1 transition-colors",
              isComparingPb ? "bg-primary" : "bg-muted"
            )}
          >
            <div
              className={cn(
                "size-4 rounded-full bg-white shadow-sm transition-transform",
                isComparingPb && "translate-x-5"
              )}
            />
          </div>
        </div>
      </button>
    </div>
  )

  return (
    <div>
      <ScreenHeader title="Rankings" subtitle={`${event?.name} · ${season}`} />

      {/* Scope toggle strip */}
      <div className="sticky top-[57px] z-10 border-b border-border bg-background/85 px-4 py-3 backdrop-blur-md">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          {SCOPES.map((s) => {
            const active = s.value === scope
            return (
              <button
                key={s.value}
                type="button"
                onClick={() => setScope(s.value)}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                {s.value === 'World' ? (
                  <Globe className="size-3.5" />
                ) : s.value === 'Friends' ? (
                  <Users className="size-3.5" />
                ) : (
                  <Medal className="size-3.5" />
                )}
                {s.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Region selector */}
      {scope === 'Region' && (
        <div className="px-4 pt-4">
          <label className="block cursor-pointer">
            <div className="relative rounded-2xl border border-primary/30 bg-primary/10 p-3 shadow-sm transition-all hover:border-primary/50 hover:bg-primary/15 active:scale-[0.99]">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
                  <img
                    src={REGIONS.find((r) => r.value === region)?.flag ?? '/flags/andalusia.svg'}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    Community
                  </p>
                  <p className="truncate text-base font-bold text-foreground">
                    {REGIONS.find((r) => r.value === region)?.label ?? 'Andalucía'}
                  </p>
                </div>
                <span className="text-lg font-semibold text-primary">⌄</span>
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
        </div>
      )}

      {/* Filters */}
      <div className="space-y-3 px-4 py-4">
        <Segmented
          size="sm"
          options={[
            { value: 'F', label: 'Women' },
            { value: 'M', label: 'Men' },
          ]}
          value={sex}
          onChange={setSex}
        />
        <div className="flex gap-2">
          <FilterSelect
            label="Event"
            value={eventId}
            onChange={setEventId}
            options={EVENTS.map((e) => ({ value: e.id, label: e.name }))}
          />
          <FilterSelect
            label="Category"
            value={category}
            onChange={(v) => setCategory(v as Category | 'Absolute' | 'all')}
            options={CATEGORIES.map((c) => ({
              value: c,
              label: c === 'all' ? 'All ages' : c,
            }))}
          />
          <FilterSelect
            label="Season"
            value={season}
            onChange={setSeason}
            options={SEASONS.map((s) => ({ value: s, label: s }))}
          />
        </div>
      </div>

      {compareButton}

      {isComparingPb && (
        <div className="space-y-3 px-4 pb-3">
          {[
            { label: "World Ranking", flag: "🌍", result: compareWorld },
            { label: "Spain Ranking", flag: "🇪🇸", result: compareSpain },
            {
              label: selectedRegion?.label ?? "Region Ranking",
              flag: selectedRegion?.flag ?? "/flags/andalusia.svg",
              result: compareRegion,
            },
          ].map(({ label, flag, result }) => (
            <Card
              key={label}
              className="overflow-hidden border-primary/30 bg-primary/10 shadow-[0_0_24px_-8px_var(--primary)]"
            >
              <div className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-primary/15 text-xl">
                    {flag.startsWith("/") ? (
                      <img
                        src={flag}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      flag
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                      {label}
                    </p>

                    {result.myPb ? (
                      <p className="text-xl font-black text-foreground">
                        {result.myPb.markValue}
                        {event?.unit}
                      </p>
                    ) : (
                      <p className="text-sm font-semibold text-muted-foreground">
                        No PB available
                      </p>
                    )}
                  </div>

                  {result.position !== null && (
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                        Would rank
                      </p>
                      <p className="text-2xl font-black text-primary">
                        #{result.position}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-primary/15 pt-3">
                  <span className="text-xs text-muted-foreground">
                    {event?.name} · {season}
                  </span>
                  <span className="text-xs font-semibold text-primary">
                    {result.total} athletes
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* List */}
      <div className="px-4 pb-6">
        {!ready ? (
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-2xl" />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <EmptyScope scope={scope} onSwitch={() => setScope('Region')} />
        ) : (
          <RankingList entries={entries} eventUnit={event?.unit ?? ''} />
        )}
      </div>
    </div>
  )
}

function RankingList({
  entries,
  eventUnit,
}: {
  entries: RankingEntry[]
  eventUnit: string
}) {
  const hasTie = entries.some((e) => e.tied)
  return (
    <div>
      <div key={entries.map((e) => e.athlete.id).join('-')} className="animate-slide-in space-y-2">
        {entries.map((entry) => (
          <RankingRow key={entry.athlete.id} entry={entry} eventUnit={eventUnit} />
        ))}
      </div>
      {hasTie && (
        <p className="mt-3 flex items-start gap-1.5 text-xs text-muted-foreground">
          <Info className="mt-0.5 size-3.5 shrink-0" />
          Tied marks share a position. Ties are broken by wind-legal performance and date at
          official meets.
        </p>
      )}
    </div>
  )
}

function RankingRow({ entry, eventUnit }: { entry: RankingEntry; eventUnit: string }) {
  const { athlete, best, position, tied, isCurrent } = entry
  const medalColor =
    position === 1
      ? 'text-gold'
      : position === 2
        ? 'text-muted-foreground'
        : position === 3
          ? 'text-chart-5'
          : 'text-muted-foreground'

  return (
    <Card
      className={cn(
        'flex items-center gap-3 p-3',
        isCurrent && 'border-primary bg-primary/10 shadow-[0_0_0_1px_var(--primary),0_0_24px_-6px_var(--primary)]',
      )}
    >
      <div className="flex w-8 shrink-0 flex-col items-center">
        <span className={cn('font-display text-lg font-bold leading-none', medalColor)}>
          {position}
        </span>
        {tied && <span className="mt-0.5 text-[9px] font-semibold uppercase text-muted-foreground">tie</span>}
      </div>

      <AthleteAvatar athlete={athlete} className="size-10 shrink-0 text-xs" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-sm font-semibold text-pretty">{athlete.fullName}</p>
          {isCurrent && <Badge className="bg-primary/20 text-primary">You</Badge>}
        </div>
        <p className="truncate text-xs text-muted-foreground">
          {athlete.club || 'Sin club'} · {athlete.region || 'Sin comunidad'}
        </p>
        <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/70">
          {athlete.category}
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="font-mono text-base font-bold tabular-nums">
          {best.markLabel}
          <span className="ml-0.5 text-[10px] font-normal text-muted-foreground">{eventUnit}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
            {best.waPoints} pts
          </span>
          <VerificationBadge status={best.status} showLabel={false} />
        </div>
      </div>
    </Card>
  )
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <label className="flex-1">
      <span className="sr-only">{label}</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="w-full appearance-none rounded-xl border border-border bg-card px-3 py-2.5 text-xs font-semibold text-foreground outline-none transition-colors focus:border-primary"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </label>
  )
}

function EmptyScope({ scope, onSwitch }: { scope: Scope; onSwitch: () => void }) {
  const me = ATHLETES.find((a) => a.id === CURRENT_ATHLETE_ID)!
  const isFriends = scope === 'Friends'
  return (
    <Card className="flex flex-col items-center gap-3 p-8 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
        {isFriends ? <Users className="size-7" /> : <Medal className="size-7" />}
      </span>
      <div>
        <p className="font-display text-lg font-bold">
          {isFriends ? 'No friends ranked here yet' : 'No ranked athletes'}
        </p>
        <p className="mt-1 text-pretty text-sm text-muted-foreground">
          {isFriends
            ? `None of ${me.fullName.split(' ')[0]}'s friends have a mark in this event and season. Invite teammates or switch scope.`
            : 'No athletes match these filters. Try a different event, category, or season.'}
        </p>
      </div>
      <div className="flex gap-2">
        {isFriends && (
          <Link
            href="/compete"
            className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Invite friends
          </Link>
        )}
        <button
          type="button"
          onClick={onSwitch}
          className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary/30"
        >
          Switch to Andalusia
        </button>
      </div>
    </Card>
  )
}
