import type { Metadata } from "next"

import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { CONTACT_EMAIL, STUDIO } from "@/lib/site"

// No page-level openGraph: it would replace the root one, and the build then
// drops og:image from this page. Shares of /privacy use the site card.
export const metadata: Metadata = {
  title: "개인정보처리방침 · 온:공",
  description:
    "온:공은 계정이 없고, 고른 앱 목록과 사용량을 서버로 보내지 않아요. iPhone 안에 저장하는 정보와 오류 보고, 권한을 안내해요.",
}

// Every statement below traces to the focus-study repository: the design
// contract docs/specs/2026-10-26-focus-study-design.md ("타깃과 데이터 경계" and
// its amendments), docs/specs/2026-11-29-diagnostics-report-design.md and
// docs/notes/store-privacy-declarations.md, whose checks of 1.1.0 (4) on
// 2026-12-01 found Sentry as the only network code. The fields that a report
// carries were read from a stored Sentry event on 2026-12-01; the processor,
// storage location and retention come from Sentry's DPA, data storage location
// and data retention pages, read the same day. Re-check all of them when the
// app's data boundary changes, and change EFFECTIVE_DATE with any change of
// this text.
const EFFECTIVE_DATE = "2026년 12월 1일"
const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "계정과 서버",
    items: [
      "온:공에는 계정이 없어요. 가입이나 로그인 없이 써요.",
      "온:공은 자체 서버를 두지 않고, 고른 앱 목록과 사용량을 어디로도 보내지 않아요.",
      "광고를 보여 주지 않고, 사용자를 추적하거나 앱 사용을 분석하는 도구를 쓰지 않아요.",
      "1.1.0부터는 앱이 갑자기 꺼졌을 때의 오류 보고와 직접 보낸 문제 신고만 iPhone 밖으로 나가요. 아래 '오류 보고와 문제 신고'에서 자세히 안내해요.",
    ],
  },
  {
    title: "iPhone 안에 저장하는 정보",
    items: [
      "제한할 앱과 웹사이트는 이름이나 주소가 아니라, iOS가 항목마다 주는 식별 값으로만 저장해요.",
      "집중 기록으로는 집중마다 시작한 시각, 끝날 예정이던 시각, 실제로 끝난 시각과 끝난 이유를 저장해요.",
      "설정으로는 집중 시간, 매일 제한의 요일과 시간대, 제한을 잠시 풀어 두는 시간을 저장해요.",
      "집중 모드로 시작한 집중인지만 기록하고, 집중 모드의 이름은 저장하지 않아요.",
      "주간 회고에 남긴 메모와 회고 알림을 받을 요일과 시간을 저장해요.",
      "구매와 결제는 Apple이 처리해요. 온:공은 체험을 시작했는지와 평생권을 샀는지를 iPhone 안에서 확인하고, 그 결과만 저장해요.",
      "홈 화면 위젯을 위해 오늘 마친 집중의 횟수와 시간, 매일 제한의 오늘 계획을 저장해요.",
      "공유 이미지는 직접 공유하거나 사진 앱에 저장할 때만 iPhone 밖으로 나가요.",
      "앱을 지우면 iPhone에 저장한 정보도 모두 지워져요.",
    ],
  },
  {
    title: "사용량",
    items: [
      "사용량은 iPhone의 스크린 타임 보고서 안에서만 보여요.",
      "보고서에 나온 사용량을 온:공이 따로 옮기거나 저장하지 않아요.",
      "제한 화면에는 iOS가 알려 주는 앱 이름이나 사이트 주소를 보여 주기만 하고, 저장하지 않아요.",
    ],
  },
  {
    title: "오류 보고와 문제 신고 (1.1.0부터)",
    items: [
      "앱이 예기치 않게 꺼지면, 오류가 난 위치와 그때의 앱과 기기 상태를 담은 오류 보고를 자동으로 보내요. 지금은 앱 안에서 오류 보고를 끄는 설정이 없어요.",
      "iPhone을 흔들거나 설정에서 '문제 신고하기'를 누르면 문제 신고를 쓸 수 있어요. 문제 신고는 '보내기'를 직접 눌렀을 때만 보내요.",
      "문제 신고에는 직접 쓴 설명, 지금 화면의 캡처, 그리고 앱이 이미 저장한 상태가 담겨요. 저장한 상태는 진행 중인 집중의 상태, 최근 집중 기록 50개의 시각과 끝난 이유, 매일 제한의 설정과 현재 상태, 스크린 타임 권한 상태, 집중 시간 설정이에요. 화면 캡처는 빼고 보낼 수 있어요.",
      "오류 보고와 문제 신고에는 앱과 iOS의 버전, 기기 모델, 언어와 시간대, 그때 열려 있던 화면, 배터리와 메모리와 네트워크 연결 같은 기기 상태가 함께 담겨요.",
      "고른 앱과 웹사이트, 사용량, 집중 모드의 이름, 결제 정보, 주간 회고 메모는 담지 않아요. 이름, 계정, 기기를 알아볼 수 있는 식별 값도 담지 않고, IP 주소와 위치는 저장하지 않도록 설정해 두었어요.",
      "설명과 화면 캡처에는 직접 쓰거나 화면에 있던 내용이 그대로 담겨요. 보내기 전에 남기고 싶지 않은 정보가 없는지 확인해 주세요.",
    ],
  },
  {
    title: "처리를 맡기는 곳과 국외 이전",
    items: [
      "받는 곳: Functional Software, Inc. d/b/a Sentry (45 Fremont Street, 8th Floor, San Francisco, CA 94105, USA, compliance@sentry.io)",
      "맡기는 일: 오류 보고와 문제 신고를 받아 저장하고, 개발자가 문제의 원인을 찾을 수 있게 보여 주는 일",
      "보내는 항목: 위 '오류 보고와 문제 신고'에 적은 항목",
      "보내는 나라와 방법: 미국. Sentry의 미국 데이터 지역(아이오와)에 저장해요. 오류가 나거나 문제 신고를 보낼 때 암호화된 인터넷 연결(HTTPS)로 보내요.",
      "보관 기간: 받은 날부터 최대 90일 동안 보관한 뒤 지워요.",
      "거부하는 방법과 그 결과: 문제 신고는 보내지 않으면 돼요. 오류 보고는 지금 앱 안에서 끌 수 없어요. 문제 신고를 보내지 않아도 앱의 기능은 그대로 쓸 수 있어요.",
    ],
  },
  {
    title: "권한",
    items: [
      "스크린 타임 권한은 고른 앱과 웹사이트를 제한하고 사용 보고서를 보여 주는 데에만 써요.",
      "알림 권한은 주간 회고 알림을 보내는 데에만 써요.",
      "사진 권한은 공유 이미지를 사진 앱에 추가할 때만 쓰고, 저장된 사진을 읽지 않아요.",
      "권한은 iPhone의 설정 앱에서 언제든 끌 수 있어요.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="flex max-w-2xl flex-col gap-12">
          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              온:공 · 시행일 {EFFECTIVE_DATE}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              개인정보처리방침
            </h1>
            <p className="leading-relaxed text-pretty text-muted-foreground">
              온:공은 {STUDIO}에서 만드는 iPhone 집중 타이머예요. 내용이 바뀌면
              이 페이지에 새 시행일과 함께 알려 드릴게요.
            </p>
          </div>
          {SECTIONS.map((s) => (
            <section key={s.title} className="flex flex-col gap-4">
              <h2 className="text-xl font-semibold tracking-tight">
                {s.title}
              </h2>
              <ul className="flex flex-col divide-y divide-border border-y border-border">
                {s.items.map((item) => (
                  <li key={item} className="py-4 leading-relaxed text-pretty">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold tracking-tight">문의</h2>
            <p className="leading-relaxed">
              개인정보와 관련한 문의는{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-block py-2 break-all underline underline-offset-4 hover:decoration-2"
              >
                {CONTACT_EMAIL}
              </a>
              로 보내 주세요.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
