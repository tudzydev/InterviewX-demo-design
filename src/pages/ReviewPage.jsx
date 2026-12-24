import ProgressSteps from "../components/ProgressSteps";
import React from "react";
import { useInterview } from "../context/InterviewContext";
import { cats } from "../content";
import { icon, logo } from "../components/Icons";
import { AnswerCards } from "../components/InterviewCards";

export default function ReviewPage() {
  const { d, t, wait, edit } = useInterview();
  return (
    <div className="narrow mx-auto max-w-[790px]">
      <ProgressSteps current={1} />
      <h1>{t("reviewTitle")}</h1>
      <p>
        {cats[d.c]} · {t("reviewHelp")}
      </p>
      <AnswerCards record={d} editable />
      <div className="tools flex items-center gap-3.5 max-[980px]:gap-2 max-[620px]:flex-wrap actions">
        <button
          className="ghost rounded-full border border-line bg-soft px-[19px] py-[13px] text-sm text-ink max-[620px]:px-4 max-[620px]:py-3"
          onClick={() => edit(1)}
        >
          {t("back")}
        </button>
        <button
          className="primary gap-4 rounded-full bg-gradient-to-r from-[#2565ff] to-[#485bfa] px-6 py-[15px] text-[15px] text-white max-[620px]:px-4 max-[620px]:py-3 max-[620px]:text-sm"
          onClick={() => wait("analyzing", 3300)}
        >
          {t("submit")}
          {icon("go")}
        </button>
      </div>
    </div>
  );
}
