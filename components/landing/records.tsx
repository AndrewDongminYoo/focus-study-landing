import { PhoneFrame } from "@/components/landing/phone-frame"
import {
  CalendarScreen,
  HomeWidgetsScreen,
  ReviewScreen,
} from "@/components/landing/phone-screens"
import { SectionHeading } from "@/components/landing/section-heading"
import { RECORDS, type Feature, type RecordKey } from "@/lib/landing-data"
import { cn } from "@/lib/utils"

const SCREENS: Record<RecordKey, { label: string; screen: React.ReactNode }> = {
  calendar: {
    label:
      "순공 캘린더 예시: 11월 누적 순공시간과 날짜별 집중 시간, 24일을 고른 달력",
    screen: <CalendarScreen />,
  },
  review: {
    label:
      "주간 회고 예시: 이번 주 닷새에 걸쳐 8번 집중했어요, 다음 주의 나에게 남긴 한마디",
    screen: <ReviewScreen />,
  },
  widgets: {
    label:
      "홈 화면 위젯 예시: 오늘 집중 1시간 15분 2회, 오늘의 제한 계획에서 지금 제한 중이고 12시 20분부터 50분 해제",
    screen: <HomeWidgetsScreen />,
  },
}

// One record as a tile: the copy, and a phone that runs off the tile's bottom
// edge. The wide tile puts the copy beside the phone from md up.
function RecordTile({
  feature,
  wide = false,
}: {
  feature: Feature<RecordKey>
  wide?: boolean
}) {
  return (
    <article
      className={cn(
        "flex flex-col gap-8 overflow-hidden rounded-3xl bg-secondary px-6 pt-8 md:px-10 md:pt-10",
        wide && "md:col-span-2 md:grid md:grid-cols-2 md:gap-16"
      )}
    >
      <div className={cn("flex flex-col gap-4", wide && "md:self-center")}>
        <p className="text-sm font-medium text-muted-foreground">
          {feature.label}
        </p>
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {feature.headline[0]}
          <br />
          {feature.headline[1]}
        </h3>
        <p className="max-w-prose text-base leading-relaxed text-pretty">
          {feature.body}
        </p>
        <p className="text-sm text-muted-foreground">{feature.note}</p>
      </div>
      <div className="flex h-124 justify-center">
        <PhoneFrame label={SCREENS[feature.key].label} className="w-60">
          {SCREENS[feature.key].screen}
        </PhoneFrame>
      </div>
    </article>
  )
}

export function Records() {
  const [first, ...rest] = RECORDS
  return (
    <section
      id="records"
      aria-labelledby="records-title"
      className="mx-auto flex w-full max-w-6xl scroll-mt-20 flex-col gap-16 px-4 py-16 md:px-6 md:py-24"
    >
      <SectionHeading
        id="records-title"
        label="기록"
        title={["공부한 시간만,", "하루하루 모아봐요."]}
      >
        <p>점수나 비교 대신, 내가 마친 집중을 차곡차곡 쌓아요.</p>
        <p>순공 캘린더와 주간 회고는 3일 무료 체험 뒤 평생권으로 계속 써요.</p>
      </SectionHeading>
      <div className="grid gap-6 md:grid-cols-2">
        <RecordTile feature={first} wide />
        {rest.map((f) => (
          <RecordTile key={f.key} feature={f} />
        ))}
      </div>
    </section>
  )
}
