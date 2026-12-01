import type { LucideIcon } from "lucide-react"
import {
  ChartBar,
  CloudOff,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  UserX,
} from "lucide-react"

// In the order of the sections on the page.
export const NAV_LINKS = [
  { href: "#how-it-works", label: "작동 방식" },
  { href: "#features", label: "기능" },
  { href: "#records", label: "기록" },
  { href: "#privacy", label: "개인정보" },
  { href: "#contact", label: "문의" },
] as const

// The last two lines follow the App Store promotional text of 1.1.0: from that
// version crash and problem reports leave the device, so "서버 없이" and
// "내 iPhone 안에서만" no longer hold; the chosen apps and usage still stay.
export const PROMISES: { icon: LucideIcon; text: string }[] = [
  { icon: LockKeyhole, text: "내가 고른 앱과 웹사이트만" },
  { icon: ShieldCheck, text: "계정 없이" },
  { icon: Smartphone, text: "고른 앱과 사용량은 iPhone에만" },
]

export type Step = { title: string; description: string }

export const STEPS: Step[] = [
  {
    title: "스크린 타임 권한 허용하기",
    description:
      "앱을 제한하고 사용 보고서를 보여 주려면 iPhone의 스크린 타임 권한이 필요해요.",
  },
  {
    title: "집중을 방해하는 앱과 웹사이트 고르기",
    description:
      "공부할 때 자꾸 손이 가는 앱과 웹사이트를 직접 골라요. 고른 것만 잠가요.",
  },
  {
    title: "집중 시간을 정하고 시작하기",
    description:
      "25분부터 50분까지 5분 단위로 정하고 시작해요. 설정에서 언제든 바꿀 수 있어요.",
  },
]

export const FOCUS_LENGTHS = [25, 30, 35, 40, 45, 50] as const

export type FeatureKey = "break" | "everyday" | "focusMode"
export type RecordKey = "calendar" | "review" | "widgets"

export type Feature<K extends string = FeatureKey> = {
  key: K
  /** The feature's name, shown above the headline. */
  label: string
  /** Benefit headline, one entry per line. */
  headline: [string, string]
  body: string
  note: string
}

export const FEATURES: Feature[] = [
  {
    key: "break",
    label: "짧게 쉬기",
    headline: ["잠깐 쉬어도,", "흐름은 그대로."],
    body: "한 번의 집중에서 3분씩 최대 3번 쉴 수 있어요. 쉬는 시간은 짧은 대기 화면 뒤에 시작되고, 쉬는 동안에는 타이머가 멈추고 제한이 잠깐 풀려요.",
    note: "무작정 참기보다, 다시 돌아올 수 있게.",
  },
  {
    key: "everyday",
    label: "매일 제한",
    headline: ["매일 같은 시간,", "따로 신경 쓰지 않도록."],
    body: "학교 시간처럼 매일 반복되는 시간대에 따로 고른 앱을 막아요. 점심시간처럼 제한을 잠시 풀어 둘 시간도 3개까지 정할 수 있어요.",
    note: "앱을 열지 않아도 매일 적용돼요.",
  },
  {
    key: "focusMode",
    label: "집중 모드와 함께",
    headline: ["집중 모드를 켜면,", "온:공도 함께."],
    body: "iOS에서 “공부” 같은 집중 모드를 켜면 집중이 시작돼요. 알림은 그 집중 모드에 설정한 대로 iOS가 걸러 줘요.",
    note: "그렇게 시작한 집중은 집중 모드를 끄면 끝나요.",
  },
]

// The paid features of 1.1.0, in the order of the App Store description.
export const RECORDS: Feature<RecordKey>[] = [
  {
    key: "calendar",
    label: "순공 캘린더",
    headline: ["끝까지 마친 집중만,", "한 달을 달력으로."],
    body: "끝까지 마친 집중 시간만 날짜별로 모아 보여 줘요. 이번 달 누적 순공시간과 기록한 날, 며칠째 이어서 집중했는지도 함께 볼 수 있어요. 기록한 날마다 도장을 찍은 한 달 달력은 이미지로 공유할 수 있어요.",
    note: "쉬는 시간과 일반 스크린타임은 더하지 않아요.",
  },
  {
    key: "review",
    label: "주간 회고",
    headline: ["한 주를 돌아보고,", "다음 주의 나에게 한마디."],
    body: "한 주 동안 며칠에 걸쳐 몇 번 집중했는지와 다시 꺼내 볼 순간을 보여 줘요. 다음 주에 어디서 다시 시작할지 남겨 두면, 다음 회고에서 다시 보여 줘요.",
    note: "회고 알림을 받을 요일과 시간은 직접 정해요.",
  },
  {
    key: "widgets",
    label: "홈 화면 위젯",
    headline: ["앱을 열지 않아도,", "오늘이 한눈에."],
    body: "“오늘 집중” 위젯은 오늘 마친 집중 시간과 횟수를, “오늘의 제한 계획” 위젯은 매일 제한에 정해 둔 오늘의 시간표와 다음 해제 시간을 보여 줘요.",
    note: "위젯은 정해 둔 계획을 보여 줄 뿐, 제한을 바꾸지 않아요.",
  },
]

export type PrivacyPoint = { icon: LucideIcon; text: string }

export const PRIVACY_POINTS: PrivacyPoint[] = [
  { icon: UserX, text: "계정이 없어요" },
  { icon: CloudOff, text: "고른 앱 목록과 사용량을 서버로 보내지 않아요" },
  {
    icon: ChartBar,
    text: "사용량은 iPhone의 스크린 타임 보고서 안에서만 보여요",
  },
]

export type Faq = { question: string; answer: string }

export const FAQS: Faq[] = [
  {
    question: "무료인가요?",
    answer:
      "매일 제한은 계속 무료예요. 집중 타이머와 쉬는 시간, 집중 모드로 시작하기, 순공 캘린더, 주간 회고, 공유 이미지는 3일 동안 무료로 써 보고, 평생권을 한 번 구매하면 계속 쓸 수 있어요. 구독이 아니고, 체험이 끝나도 자동으로 결제되지 않아요. 유료 기능이 생기기 전에 온:공을 내려받았다면 모든 기능을 계속 무료로 쓸 수 있어요.",
  },
  {
    question: "모든 브라우저에서 사이트가 막히나요?",
    answer:
      "사이트(도메인) 단위로 막고, 주소의 세부 경로별로 막지는 않아요. 브라우저별 동작은 확인한 범위만 안내할 예정이에요.",
  },
  {
    question: "공부했다는 증명이 되나요?",
    answer: "아니요. 스스로 정한 약속을 지키도록 돕는 도구예요.",
  },
  {
    question: "일시정지가 있나요?",
    answer: "쉬기(3분, 최대 3번)만 있어요.",
  },
  {
    question: "Android나 iPad도 되나요?",
    answer: "지금은 iPhone만 지원해요.",
  },
  {
    question: "부모님이 관리하는 기능이 있나요?",
    answer: "없어요. 본인이 본인의 iPhone에서 쓰는 앱이에요.",
  },
  {
    question: "문제가 생기면 어떻게 알리나요?",
    answer:
      "iPhone을 흔들거나 설정에서 “문제 신고하기”를 누르면, 지금 화면과 함께 문제를 보낼 수 있어요. 화면 캡처는 빼고 보낼 수도 있어요.",
  },
]

// Mock screen data. Labels follow the shipped app strings in focus-study/App.

// November 2026 starts on a Sunday and has 30 days. Minutes of completed
// focus per day; the month total, recorded days and streak are derived from
// these in the screen, so the numbers on the mock always agree.
export const CALENDAR_MOCK = {
  year: 2026,
  month: 11,
  firstWeekday: 0,
  days: 30,
  today: 26,
  selected: 24,
  minutes: {
    2: 75,
    3: 100,
    5: 50,
    6: 125,
    9: 90,
    10: 75,
    12: 150,
    13: 50,
    16: 100,
    17: 125,
    19: 75,
    20: 90,
    22: 50,
    23: 150,
    24: 125,
    25: 100,
    26: 75,
  } as Record<number, number>,
} as const

// A week of five recorded days and 8 completed sessions of 50 minutes. The
// sentence and moment follow the rules of focus-study/Shared/WeeklyReview.swift.
export const REVIEW_MOCK = {
  sentence: "이번 주 닷새에 걸쳐 8번 집중했어요.",
  totalMinutes: 400,
  days: [
    { name: "월", recorded: true },
    { name: "화", recorded: true },
    { name: "수", recorded: true },
    { name: "목", recorded: false },
    { name: "금", recorded: true },
    { name: "토", recorded: true },
    { name: "일", recorded: false },
  ],
  moment:
    "수요일 오후 7시 10분, 금요일 오후 7시 40분에 그날 첫 집중을 시작했어요.",
  note: "월요일 아침, 오답 노트부터",
} as const

// The widgets at 10:40 on a weekday, with the schedule of EVERYDAY_MOCK and
// the 26th of CALENDAR_MOCK (75 minutes in 2 sessions). The block texts follow
// EverydayPlanFile.today in focus-study/Shared/EverydayPlan.swift.
export const WIDGET_MOCK = {
  today: { lines: ["1시간", "15분"], count: 2 },
  plan: {
    days: "평일",
    rangeStart: "08:30",
    rangeEnd: "16:30",
    // Minutes after the range start: restricted, unblocked, restricted.
    spans: [
      { minutes: 230, restricted: true },
      { minutes: 50, restricted: false },
      { minutes: 200, restricted: true },
    ],
    now: 130,
    left: { label: "지금 10:40", value: "제한", detail: "08:30–12:20" },
    right: {
      label: "다음 해제",
      value: "12:20부터 50분",
      detail: "그다음 제한 13:10–16:30",
    },
  },
} as const

export const EVERYDAY_MOCK = {
  rangeStart: "08:30",
  rangeEnd: "16:30",
  windows: [{ label: "점심시간", start: "12:20", end: "13:10" }],
  apps: 6,
  websites: 3,
} as const
