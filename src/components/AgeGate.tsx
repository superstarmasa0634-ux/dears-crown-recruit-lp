"use client";

import { useEffect, useRef, useState } from "react";

type AgeGateProps = {
  brandName: string;
};

export function AgeGate({ brandName }: AgeGateProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);
  const enterButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isVisible) return;

    document.documentElement.classList.add("age-gate-active");
    enterButtonRef.current?.focus({ preventScroll: true });

    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        event.preventDefault();
        enterButtonRef.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", keepFocusInside);

    return () => {
      document.documentElement.classList.remove("age-gate-active");
      document.removeEventListener("keydown", keepFocusInside);
    };
  }, [isVisible]);

  const enterSite = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    window.setTimeout(() => setIsVisible(false), 400);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-heading"
      aria-describedby="age-gate-description"
      className={`age-gate fixed inset-0 z-[100] flex min-h-dvh items-center justify-center overflow-y-auto bg-black/[0.58] px-6 py-10 text-white ${isLeaving ? "is-leaving" : ""}`}
    >
      <div className="mx-auto flex w-full max-w-[480px] flex-col items-center text-center">
        <p className="font-editorial text-sm tracking-[0.32em] text-white sm:text-base">{brandName}</p>
        <div className="mt-6 h-px w-12 bg-[#b99b68]/80" aria-hidden="true" />

        <p id="age-gate-heading" className="font-editorial mt-10 text-[1.7rem] font-normal leading-[1.65] tracking-[0.08em] text-white sm:mt-12 sm:text-[2rem]">
          18歳以上の方のみ
          <br />
          ご覧いただけます
        </p>

        <p id="age-gate-description" className="mt-7 text-[13px] leading-[2] tracking-[0.06em] text-white/78 sm:text-sm">
          本サイトは18歳以上の方を対象とした
          <br />
          求人サイトです。
          <br />
          <br />
          下のボタンよりお進みください。
        </p>

        <button
          ref={enterButtonRef}
          type="button"
          onClick={enterSite}
          className="age-gate-enter mt-10 flex min-h-[58px] w-full max-w-[340px] items-center justify-center border border-[#b99b68] bg-black/70 px-8 text-xs tracking-[0.34em] text-white sm:mt-12"
          aria-label="18歳以上であることを確認してサイトへ入る"
        >
          ENTER
        </button>

        <p className="mt-7 text-[10px] leading-[1.8] tracking-[0.05em] text-white/50">
          ※18歳未満の方はご利用いただけません。
        </p>
      </div>
    </div>
  );
}
