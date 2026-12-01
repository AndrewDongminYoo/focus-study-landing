import { PhoneFrame } from "@/components/landing/phone-frame"
import type { Feature } from "@/lib/landing-data"
import { cn } from "@/lib/utils"

// One feature: copy and a small phone screen, side by side on md and
// alternating sides by index; stacked on mobile with the copy first.
export function FeatureRow({
  feature,
  index,
  screenLabel,
  screen,
  cropped = true,
}: {
  feature: Feature<string>
  index: number
  screenLabel: string
  screen: React.ReactNode
  /** Screens whose content ends early are cropped at the tile edge. */
  cropped?: boolean
}) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <div
        className={cn("flex flex-col gap-4", index % 2 === 1 && "md:order-2")}
      >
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
      <div
        className={cn(
          "flex justify-center rounded-3xl bg-secondary px-6",
          cropped ? "h-112 items-start overflow-hidden pt-10" : "py-10 md:py-12"
        )}
      >
        <PhoneFrame label={screenLabel} className="w-60">
          {screen}
        </PhoneFrame>
      </div>
    </article>
  )
}
