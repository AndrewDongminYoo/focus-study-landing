import { Download } from "lucide-react"

import { AppIcon } from "@/components/brand/app-icon"
import { Button } from "@/components/ui/button"
import { APP_STORE_HREF } from "@/lib/site"

export function FinalCta() {
  return (
    <section
      aria-labelledby="notify-title"
      className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center md:px-6 md:py-28"
    >
      <AppIcon size={64} />
      <h2
        id="notify-title"
        className="text-3xl font-semibold tracking-tight text-balance md:text-4xl"
      >
        오늘의 집중부터 시작해요.
      </h2>
      <p className="max-w-md leading-relaxed text-pretty text-muted-foreground">
        매일 제한은 무료예요. 집중 타이머와 기록은 3일 동안 무료로 써 보고,
        평생권으로 계속 쓸 수 있어요.
      </p>
      <Button asChild size="lg" className="h-12 px-6 text-base">
        <a href={APP_STORE_HREF}>
          <Download />
          App Store에서 받기
        </a>
      </Button>
    </section>
  )
}
