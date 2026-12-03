import { PhoneFrame } from "@/components/landing/phone-frame"
import { SectionHeading } from "@/components/landing/section-heading"
import { RECORDS, type Feature, type RecordKey } from "@/lib/landing-data"
import { cn } from "@/lib/utils"

const SCREENS: Record<RecordKey, { label: string; src: string }> = {
  calendar: {
    label: "순공 캘린더 화면: 이번 달 누적 순공시간과 날짜별 집중 기록",
    src: "/screenshots/calendar.png",
  },
  review: {
    label:
      "주간 회고 화면: 한 주 동안 마친 집중과 다음 주의 나에게 남기는 한마디",
    src: "/screenshots/review.png",
  },
  widgets: {
    label: "온:공 위젯 추가 화면: 오늘 집중 위젯의 시간과 횟수 미리보기",
    src: "/screenshots/widgets.png",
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
        <PhoneFrame
          label={SCREENS[feature.key].label}
          src={SCREENS[feature.key].src}
          className="w-60"
        />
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
