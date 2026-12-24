import React from "react";
import { useInterview } from "../context/InterviewContext";
import { cats } from "../content";
import { icon, logo } from "../components/Icons";
import { ResumeCard, CategoryGrid } from "../components/InterviewCards";

export default function PracticePage() {
  const { cat, t, start } = useInterview();
  return (
    <>
      <h1>{t("choose")}</h1>
      <p>{t("chooseHelp")}</p>
      <div className="split [&>.category-grid]:grid-cols-2 [&>.category-grid]:mt-0 grid grid-cols-[1.65fr_1fr] items-start gap-6 max-[980px]:grid-cols-1">
        <CategoryGrid />
        <div className="panel rounded-[22px] border border-line bg-card p-[25px] max-[620px]:p-4">
          <div className="tag flex items-center gap-2 text-[11px] font-bold uppercase text-accent max-[620px]:text-[10px]">
            {t("yourInterview")}
          </div>
          <h2 style={{ marginTop: 15 }}>{cats[cat]}</h2>
          {[
            ["format", "text"],
            ["length", "two"],
            ["feedback", "rubric"],
          ].map(([k, v]) => (
            <div
              key={k}
              className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2"
            >
              <small>{t(k)}</small>
              {t(v)}
            </div>
          ))}
          <button
            className="primary gap-4 rounded-full bg-gradient-to-r from-[#2565ff] to-[#485bfa] px-6 py-[15px] text-[15px] text-white max-[620px]:px-4 max-[620px]:py-3 max-[620px]:text-sm"
            onClick={start}
          >
            {t("reviewInterview")}
            {icon("go")}
          </button>
        </div>
      </div>
      <ResumeCard />
    </>
  );
}
