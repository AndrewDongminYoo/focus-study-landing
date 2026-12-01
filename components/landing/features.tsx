import { FeatureRow } from "@/components/landing/feature-row"
import {
  BreakWaitScreen,
  EverydayScreen,
  FocusModeScreen,
} from "@/components/landing/phone-screens"
import { SectionHeading } from "@/components/landing/section-heading"
import { FEATURES, type FeatureKey } from "@/lib/landing-data"

const SCREENS: Record<FeatureKey, { label: string; screen: React.ReactNode }> =
  {
    break: {
      label: "쉬는 시간 대기 화면 예시: 7초 뒤에 쉬는 시간이 시작돼요",
      screen: <BreakWaitScreen />,
    },
    everyday: {
      label: "매일 제한 설정 예시: 8시 30분부터 16시 30분까지, 점심시간 해제",
      screen: <EverydayScreen />,
    },
    focusMode: {
      label: "iOS 집중 모드 설정 예시: 공부 집중 모드에 온:공 필터 추가",
      screen: <FocusModeScreen />,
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
            screen={SCREENS[f.key].screen}
            cropped={f.key !== "break"}
          />
        ))}
      </div>
    </section>
  )
}
