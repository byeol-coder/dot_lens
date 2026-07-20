"use client";

import Link from "next/link";
import { DotPadSimulator } from "@/components/DotPadSimulator";
import { WATER_CYCLE_ASSIGNMENT } from "@/lib/constants";
import { useLang } from "@/lib/i18n";

const STEPS = [
  {
    en: "Connect Dot Pad",
    ko: "Dot Pad 연결",
    bodyEn: "The device bridge checks for a real Dot Pad and keeps the simulator ready as a fallback.",
    bodyKo: "실기기 연결기를 먼저 확인하고, 없을 때는 시뮬레이터로 바로 연습합니다.",
  },
  {
    en: "Explore by Touch",
    ko: "손끝으로 탐색",
    bodyEn: "Move through the water cycle with the arrow keys and feel each shape on the tactile grid.",
    bodyKo: "방향키로 물의 순환을 따라가며 촉각 격자의 형태를 손끝으로 확인합니다.",
  },
  {
    en: "Ask for Help",
    ko: "도움 요청",
    bodyEn: "Use F1 to hear an explanation, F2 for a hint, F3 for a quiz, and F4 for braille.",
    bodyKo: "F1 설명, F2 힌트, F3 퀴즈, F4 점자 요약으로 스스로 확인합니다.",
  },
];

export function StudentHome() {
  const { lang } = useLang();
  const L = (en: string, ko: string) => (lang === "ko" ? ko : en);
  const title = lang === "ko" && WATER_CYCLE_ASSIGNMENT.title.ko
    ? WATER_CYCLE_ASSIGNMENT.title.ko
    : WATER_CYCLE_ASSIGNMENT.title.en;

  return (
    <div className="bg-paper">
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.86fr_1.14fr] lg:items-start lg:py-12">
        <div className="pt-2">
          <p className="eyebrow">{L("Learning path", "배움 길")}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {L("Today’s Learning", "오늘의 학습")}
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-8 text-muted">
            {L(
              "Start a tactile science lesson made for independent student practice with Dot Pad, braille, and audio guidance.",
              "Dot Pad 촉각 출력, 점자, 음성 안내로 학생이 스스로 연습할 수 있는 과학 수업을 시작합니다."
            )}
          </p>

          <div className="mt-7 rounded-lg border border-line bg-surface p-5 shadow-card">
            <p className="text-[13px] font-semibold text-muted">{L("Ready now", "바로 학습 가능")}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">{title}</h2>
            <p className="mt-3 text-[14px] leading-6 text-muted">
              {L(WATER_CYCLE_ASSIGNMENT.instructions.en, WATER_CYCLE_ASSIGNMENT.instructions.ko)}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-verify-tint px-3 py-1 font-mono text-[11px] text-verify">
                tactile-ready
              </span>
              <span className="rounded-full bg-accent-tint px-3 py-1 font-mono text-[11px] text-accent">
                Dot Pad 60x40
              </span>
              <span className="rounded-full bg-pin-soft px-3 py-1 font-mono text-[11px] text-ink">
                20-cell braille
              </span>
            </div>
            <Link
              href="/student"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-[14px] font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 focus-visible:outline-accent"
            >
              {L("Start Learning", "오늘의 학습 시작")}
            </Link>
          </div>
        </div>

        <div aria-label={L("Current tactile lesson preview", "현재 촉각 수업 미리보기")}>
          <DotPadSimulator />
        </div>
      </section>

      <section className="border-t border-line bg-surface/70">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <article key={step.en} className="rounded-lg border border-line bg-paper p-5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-tint font-mono text-[12px] font-semibold text-accent">
                {index + 1}
              </span>
              <h2 className="mt-4 font-display text-[18px] font-semibold text-ink">
                {L(step.en, step.ko)}
              </h2>
              <p className="mt-2 text-[13.5px] leading-6 text-muted">
                {L(step.bodyEn, step.bodyKo)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
