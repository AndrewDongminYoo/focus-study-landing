import { FeatureRow } from "@/components/landing/feature-row"
import { SectionHeading } from "@/components/landing/section-heading"
import { FEATURES, type FeatureKey } from "@/lib/landing-data"

const SCREENS: Record<FeatureKey, { label: string; src: string }> = {
  break: {
    label: "쉬기 전 대기 화면: 남은 대기 시간과 집중으로 돌아가기 버튼",
    src: "/screenshots/break-wait.png",
  },
  everyday: {
    label:
      "매일 제한 설정 화면: 제한 시간과 잠시 풀어 둘 시간을 보여 주는 일정",
    src: "/screenshots/everyday.png",
  },
  focusMode: {
    label: "온:공의 집중 모드 연결 안내 화면",
    src: "/screenshots/focus-mode.png",
  },
}

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="mx-auto flex w-full max-w-6xl scroll-mt-20 flex-col gap-16 px-4 py-16 md:px-6 md:py-24"
    >
      <SectionHeading
        id="features-title"
        label="기능"
        title={["나의 속도로, 나의 집중."]}
      >
        <p>너무 엄격하지 않게. 그렇다고 쉽게 흐트러지지 않게.</p>
      </SectionHeading>
      <div className="flex flex-col gap-16 md:gap-24">
        {FEATURES.map((f, i) => (
          <FeatureRow
            key={f.key}
            feature={f}
            index={i}
            screenLabel={SCREENS[f.key].label}
            screenSrc={SCREENS[f.key].src}
            cropped={f.key !== "break"}
          />
        ))}
      </div>
    </section>
  )
}
