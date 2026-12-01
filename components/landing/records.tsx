import { FeatureRow } from "@/components/landing/feature-row"
import {
  CalendarScreen,
  HomeWidgetsScreen,
  ReviewScreen,
} from "@/components/landing/phone-screens"
import { SectionHeading } from "@/components/landing/section-heading"
import { RECORDS, type RecordKey } from "@/lib/landing-data"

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

export function Records() {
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
      <div className="flex flex-col gap-16 md:gap-24">
        {RECORDS.map((f, i) => (
          <FeatureRow
            key={f.key}
            feature={f}
            // Continue the alternation of the features section above, whose
            // last row has its phone on the right.
            index={i + 1}
            screenLabel={SCREENS[f.key].label}
            screen={SCREENS[f.key].screen}
            // The review's last card is its most important one, so its
            // screen is shown whole instead of cropped at the tile edge.
            cropped={f.key !== "review"}
          />
        ))}
      </div>
    </section>
  )
}
