import {
  BookOpen,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Music,
  Share,
} from "lucide-react"

import { AppIcon } from "@/components/brand/app-icon"
import { FocusRing } from "@/components/brand/focus-ring"
import {
  CALENDAR_MOCK,
  EVERYDAY_MOCK,
  REVIEW_MOCK,
  WIDGET_MOCK,
} from "@/lib/landing-data"
import { cn } from "@/lib/utils"

// Simplified reconstructions of the app's screens, rendered inside PhoneFrame.
// Labels follow the shipped strings in focus-study/App. Each one can be
// replaced by a real screenshot through PhoneFrame's `src`.

const SESSION_SECONDS = 25 * 60
const REMAINING_SECONDS = 18 * 60 + 42

export function TimerScreen() {
  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6">
        <p className="text-xs text-muted-foreground">집중 시간 진행 중</p>
        <FocusRing
          remaining={REMAINING_SECONDS / SESSION_SECONDS}
          className="w-48 md:w-52 lg:w-60"
        >
          <span className="text-5xl font-light tracking-tight tabular-nums lg:text-6xl">
            18:42
          </span>
          <span className="mt-1 text-xs text-muted-foreground tabular-nums">
            25분 집중
          </span>
        </FocusRing>
      </div>
      <div className="flex flex-col gap-3 px-5 pb-8">
        <div className="grid grid-cols-2 gap-2">
          <MockButton>쉬기</MockButton>
          <MockButton variant="outline" className="text-destructive">
            집중 종료
          </MockButton>
        </div>
        <p className="text-center text-xs text-muted-foreground tabular-nums">
          쉬는 시간 3번 남았어요
        </p>
      </div>
    </>
  )
}

export function BreakWaitScreen() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-5 text-center">
      <FocusRing remaining={0.7} className="w-24">
        <span className="text-2xl font-light tabular-nums">7</span>
      </FocusRing>
      <p className="text-sm font-semibold tabular-nums">
        7초 뒤에 쉬는 시간이 시작돼요
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        다른 앱으로 나가면 집중으로 돌아가요. 이번 쉬는 시간을 쓰면 2번 남아요.
      </p>
      <MockButton variant="outline" className="w-full">
        집중으로 돌아가기
      </MockButton>
    </div>
  )
}

export function EverydayScreen() {
  const m = EVERYDAY_MOCK
  return (
    <div className="flex flex-1 flex-col gap-3 px-3 pt-1">
      <NavTitle title="매일 제한" back />
      <MockSection header="제한 시간">
        <MockRow label="매일 제한 켜기" value={<MockToggle />} />
        <MockRow label="제한 시작" value={m.rangeStart} />
        <MockRow label="제한 끝" value={m.rangeEnd} />
      </MockSection>
      <MockSection header="잠시 풀어 두는 시간">
        {m.windows.map((w) => (
          <MockRow
            key={w.label}
            label={w.label}
            value={`${w.start}–${w.end}`}
          />
        ))}
      </MockSection>
      <MockSection>
        <MockRow
          label="제한할 앱"
          value={`앱 ${m.apps}개 · 웹사이트 ${m.websites}개`}
        />
      </MockSection>
    </div>
  )
}

export function FocusModeScreen() {
  return (
    <div className="flex flex-1 flex-col gap-3 px-3 pt-1">
      <NavTitle title="집중 모드" back />
      <div className="flex flex-col items-center gap-2 py-2">
        <span className="flex size-11 items-center justify-center rounded-full bg-secondary">
          <BookOpen className="size-5 text-primary" />
        </span>
        <span className="text-sm font-semibold">공부</span>
        <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
          켬
        </span>
      </div>
      <MockSection header="알림 허용">
        <MockRow label="사람" value={<ChevronRight className="size-3" />} />
        <MockRow label="앱" value={<ChevronRight className="size-3" />} />
      </MockSection>
      <MockSection header="집중 모드 필터">
        <div className="flex items-center gap-2 px-3 py-2">
          <AppIcon size={20} />
          <span className="flex flex-col">
            <span className="text-xs font-medium">집중 시간</span>
            <span className="text-xs text-muted-foreground">집중 시작 켬</span>
          </span>
        </div>
      </MockSection>
    </div>
  )
}

// The app's texts: SessionMonth.totalText ("2시간 30분", "25분") and
// SessionMonth.cellText ("2:30") in focus-study/App/SessionRecord.swift.
function totalText(minutes: number) {
  return minutes < 60
    ? `${minutes}분`
    : `${Math.floor(minutes / 60)}시간 ${minutes % 60}분`
}
function cellText(minutes: number) {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const

export function CalendarScreen() {
  const m = CALENDAR_MOCK
  const recorded = Object.keys(m.minutes).map(Number)
  const total = recorded.reduce((sum, day) => sum + m.minutes[day], 0)
  let streak = 0
  while (m.minutes[m.today - streak]) streak += 1
  const cells: (number | null)[] = [
    ...Array<null>(m.firstWeekday).fill(null),
    ...Array.from({ length: m.days }, (_, i) => i + 1),
  ]
  return (
    <div className="flex flex-1 flex-col gap-3 px-2 pt-1">
      {/* The sheet's subtitle is left out: the section heading beside it says
          the same words. */}
      <SheetHeader title="순공시간" />
      <div className="flex items-start justify-between rounded-xl bg-card px-3 py-2.5">
        <span className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">
            {m.month}월 누적 순공시간
          </span>
          <span className="text-base font-semibold tabular-nums">
            {totalText(total)}
          </span>
        </span>
        <span className="flex flex-col items-end gap-0.5">
          <span className="text-xs text-muted-foreground">기록한 날</span>
          <span className="text-sm font-semibold tabular-nums">
            {recorded.length}일
          </span>
          <span className="text-xs text-muted-foreground tabular-nums">
            연속 집중 {streak}일
          </span>
        </span>
      </div>
      <div className="flex flex-col gap-2 rounded-xl bg-card py-2.5">
        <div className="flex items-center justify-between px-2">
          <span className="text-sm font-semibold tabular-nums">
            {m.year}년 {m.month}월
          </span>
          <span className="flex items-center gap-2 text-xs text-primary">
            <ChevronLeft className="size-3.5" />
            <span>오늘</span>
            <ChevronRight className="size-3.5 text-muted-foreground" />
          </span>
        </div>
        <div className="grid grid-cols-7 text-center text-xs text-muted-foreground">
          {WEEKDAYS.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {cells.map((day, i) => {
            if (day === null) return <span key={`blank-${i}`} />
            const minutes = m.minutes[day]
            const future = day > m.today
            const selected = day === m.selected
            return (
              <span
                key={day}
                className={cn(
                  "flex flex-col items-center rounded-md py-0.5 tabular-nums",
                  selected && "bg-primary text-primary-foreground"
                )}
              >
                <span
                  className={cn(
                    "text-xs font-medium",
                    future && "text-muted-foreground"
                  )}
                >
                  {day}
                </span>
                <span
                  className={cn(
                    "text-xs",
                    !selected &&
                      (minutes ? "text-primary" : "text-muted-foreground")
                  )}
                >
                  {future ? " " : minutes ? cellText(minutes) : "—"}
                </span>
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Generic system apps beside the widgets, so the home screen does not read as
// a loading skeleton; no third-party app is shown.
const HOME_APPS = [
  { icon: Calendar, name: "캘린더" },
  { icon: Camera, name: "카메라" },
  { icon: Music, name: "음악" },
] as const

function SheetHeader({ title }: { title: string }) {
  return (
    <div className="relative flex items-center justify-center py-1">
      <span className="text-sm font-semibold">{title}</span>
      <span className="absolute right-0 flex items-center gap-2 text-xs text-primary">
        <Share className="size-3.5" />
        닫기
      </span>
    </div>
  )
}

export function ReviewScreen() {
  const r = REVIEW_MOCK
  return (
    <div className="flex flex-1 flex-col gap-3 px-3 pt-1">
      <SheetHeader title="이번 주 회고" />
      <div className="flex flex-col gap-1.5 rounded-xl bg-card px-3 py-2.5">
        <span className="text-xs font-medium text-primary">이번 주 한 일</span>
        <span className="text-sm leading-snug font-semibold text-balance">
          {r.sentence}
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          집중한 시간 {totalText(r.totalMinutes)}
        </span>
        <div className="mt-1 grid grid-cols-7 gap-1 text-center">
          {r.days.map((d) => (
            <span key={d.name} className="flex flex-col gap-1">
              <span
                className={cn(
                  "h-7 rounded-sm",
                  d.recorded ? "bg-primary" : "bg-foreground/15"
                )}
              />
              <span className="text-xs text-muted-foreground">{d.name}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1 rounded-xl bg-card px-3 py-2.5">
        <span className="text-xs font-medium text-primary">
          다시 꺼내 볼 순간
        </span>
        <span className="text-xs leading-relaxed text-pretty">{r.moment}</span>
      </div>
      <div className="flex flex-col gap-1.5 rounded-xl bg-secondary px-3 py-3">
        <span className="text-sm font-semibold">다음 주의 나에게</span>
        <span className="text-xs text-muted-foreground">
          다음엔 어디서 다시 시작할까요?
        </span>
        <span className="mt-1 rounded-lg bg-foreground/10 px-2.5 py-2 text-xs">
          {r.note}
        </span>
      </div>
    </div>
  )
}

export function HomeWidgetsScreen() {
  const { today, plan } = WIDGET_MOCK
  const span = plan.spans.reduce((sum, s) => sum + s.minutes, 0)
  return (
    <div className="flex flex-1 flex-col gap-4 px-4 pt-5">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex aspect-square flex-col rounded-2xl bg-card p-2.5">
          <span className="text-xs font-medium">오늘 집중</span>
          <div className="flex flex-1 items-center justify-center">
            <FocusRing remaining={1} className="w-16">
              {today.lines.map((line) => (
                <span
                  key={line}
                  className="text-xs leading-tight font-semibold tabular-nums"
                >
                  {line}
                </span>
              ))}
            </FocusRing>
          </div>
          <span className="mt-1 text-center text-xs font-semibold tabular-nums">
            {today.count}회
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 self-start">
          <span className="flex flex-col items-center gap-1">
            <AppIcon size={32} />
            <span className="text-xs">온:공</span>
          </span>
          {HOME_APPS.map(({ icon: Icon, name }) => (
            <span key={name} className="flex flex-col items-center gap-1">
              <span className="flex size-8 items-center justify-center rounded-lg bg-foreground/10">
                <Icon className="size-4 text-muted-foreground" />
              </span>
              <span className="text-xs text-muted-foreground">{name}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-2xl bg-card p-3">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-semibold">오늘의 제한 계획</span>
          <span className="text-xs text-muted-foreground">{plan.days}</span>
        </div>
        <div className="relative flex h-2 overflow-hidden rounded-full">
          {plan.spans.map((s, i) => (
            <span
              key={i}
              className={s.restricted ? "bg-primary" : "bg-foreground/15"}
              style={{ width: `${(s.minutes / span) * 100}%` }} // design-lint-ignore geometry, no color
            />
          ))}
          <span
            className="absolute inset-y-0 w-0.5 bg-foreground"
            style={{ left: `${(plan.now / span) * 100}%` }} // design-lint-ignore geometry, no color
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
          <span>{plan.rangeStart}</span>
          <span>{plan.rangeEnd}</span>
        </div>
        <div className="flex flex-col divide-y divide-border">
          {[plan.left, plan.right].map((b, i) => (
            <span
              key={b.label}
              className={cn("flex flex-col gap-0.5", i === 1 && "pt-2")}
            >
              <span className="text-xs text-muted-foreground tabular-nums">
                {b.label}
              </span>
              <span
                className={cn(
                  "text-sm font-semibold tabular-nums",
                  i === 0 && "text-primary"
                )}
              >
                {b.value}
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {b.detail}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function MockButton({
  children,
  variant = "secondary",
  className,
}: {
  children: React.ReactNode
  variant?: "secondary" | "outline"
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex h-11 items-center justify-center rounded-full px-4 text-sm font-medium",
        variant === "secondary" ? "bg-secondary" : "border border-border",
        className
      )}
    >
      {children}
    </span>
  )
}

function NavTitle({ title, back }: { title: string; back?: boolean }) {
  return (
    <div className="relative flex items-center justify-center py-1">
      {back ? (
        <ChevronLeft className="absolute left-0 size-4 text-primary" />
      ) : null}
      <span className="text-xs font-semibold">{title}</span>
    </div>
  )
}

function MockSection({
  header,
  children,
}: {
  header?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      {header ? (
        <span className="px-3 text-xs text-muted-foreground">{header}</span>
      ) : null}
      <div className="divide-y divide-border overflow-hidden rounded-xl bg-card">
        {children}
      </div>
    </div>
  )
}

function MockRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs">
      <span className="shrink-0 whitespace-nowrap">{label}</span>
      <span className="text-right text-muted-foreground tabular-nums">
        {value}
      </span>
    </div>
  )
}

function MockToggle() {
  return (
    <span className="flex h-4 w-7 items-center justify-end rounded-full bg-primary p-0.5">
      <span className="size-3 rounded-full bg-foreground" />
    </span>
  )
}
