import Image from "next/image"
import { ArrowDown } from "lucide-react"

import { AppIcon } from "@/components/brand/app-icon"
import { PhoneFrame } from "@/components/landing/phone-frame"
import { APP_STORE_HREF } from "@/lib/site"

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-16 pb-12 md:px-6 md:pt-24 md:pb-16 lg:grid-cols-[1fr_auto] lg:gap-20">
      <div className="flex flex-col items-start gap-8">
        <AppIcon size={64} />
        <div className="flex flex-col gap-5">
          <h1 className="text-4xl leading-tight font-semibold tracking-tight md:text-5xl md:leading-tight">
            공부할 땐,
            <br />
            온전히 공부만.
          </h1>
          <p className="max-w-prose text-lg leading-relaxed text-pretty text-muted-foreground">
            집중하는 동안 방해되는 앱과 웹사이트를 잠가 두는 iPhone 집중
            타이머예요.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={APP_STORE_HREF}
            className="inline-flex shrink-0 rounded-md p-3 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <Image
              src="/app-store-badge-ko.svg"
              alt="App Store에서 다운로드하기"
              width={130}
              height={40}
              className="h-12 w-auto"
              unoptimized
            />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-1.5 rounded-md py-2 text-base font-medium underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            어떻게 작동하나요
            <ArrowDown className="size-4" />
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          iOS 17 이상 · iPhone 전용 · 매일 제한은 무료
        </p>
      </div>
      <PhoneFrame
        label="온:공 집중 화면: 남은 시간을 보여 주는 다이얼과 쉬는 시간 갖기 버튼"
        src="/screenshots/focus-timer.png"
        className="mx-auto w-64 md:w-72 lg:w-80"
      />
    </section>
  )
}
