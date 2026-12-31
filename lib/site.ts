import { existsSync } from "node:fs"
import { join } from "node:path"

export const SITE_URL = "https://focus.donminzzi.kr"
export const CONTACT_EMAIL = "ydm2790@gmail.com"
// The Korea storefront: the app is sold in Korea only, so a link to another
// storefront can show that the app is unavailable there.
export const APP_STORE_HREF = "https://apps.apple.com/kr/app/id6837627720"
export const SIBLING_APP = {
  name: "온음(WarmWake)",
  href: "https://warmwake.donminzzi.kr",
}
// A free mutual introduction, not a paid ad: gradecal.kr introduces this app
// for the same period. Remove it when the partnership ends.
export const PARTNER = {
  name: "성적 계산기",
  href: "https://gradecal.kr",
  description:
    "수행평가, 내신, 학점, 수능 최저를 가입 없이 계산해요. 목표 점수까지 몇 점이 필요한지도 알려 줘요.",
}
export const STUDIO = "donminzzi lab"

// The app icon is supplied as public/icon.png.
// Until that file exists, the brand components render a labelled placeholder
// instead of a broken image.
export const APP_ICON_SRC = "/icon.png"
export const hasAppIcon = existsSync(join(process.cwd(), "public", "icon.png"))
