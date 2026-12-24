import ProgressSteps from "../components/ProgressSteps";
import React from "react";
import { useInterview } from "../context/InterviewContext";
import { cats } from "../content";
import { icon, logo } from "../components/Icons";
import Art from "../Art";

export default function SessionPage() {
  const {
    saved,
    page,
    d,
    t,
    question,
    sample,
    locale,
    light,
    input,
    edit,
    next,
    answer,
    fill,
  } = useInterview();

  const value = d.a[d.i];
  return (
    <div className="room relative isolate text-center">
      <ProgressSteps current={0} />
      <div
        className="track"
        role="progressbar"
        aria-label={t("progress")}
        aria-valuemin={0}
        aria-valuemax={2}
        aria-valuenow={d.i}
      >
        <div style={{ width: `${(d.i / 2) * 100}%` }} />
      </div>
      <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2">
        <small>{cats[d.c]}</small>
        <small>{t("question", { n: d.i + 1, total: 2 })}</small>
      </div>
      <div className="stage relative h-[clamp(175px,30dvh,315px)] max-[620px]:h-[190px]">
        <Art page={page} light={light} />
      </div>
      <div className="tag flex items-center gap-2 text-[11px] font-bold uppercase text-accent max-[620px]:text-[10px]">
        {icon("star")}
        {t("interviewer")}
      </div>
      <h1>{question(d.c, d.i, d.questionLocales[d.i] || locale)}</h1>
      <div className="narrow mx-auto max-w-[790px]">
        <button className="link text-sm text-accent" onClick={fill}>
          {icon("star")}
          {t("sample")}
        </button>
        <div className="compose">
          <textarea
            ref={input}
            id="answer"
            aria-label={t("answer")}
            maxLength={3000}
            placeholder={t("placeholder")}
            value={value}
            onChange={(e) => answer(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                e.preventDefault();
                next();
              }
            }}
          />
          <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2">
            <small id="status" role="status">
              {value.length} / 3000
              {value && " · " + t(saved ? "saved" : "inTab")}
            </small>
            <button
              className="primary gap-4 rounded-full bg-gradient-to-r from-[#2565ff] to-[#485bfa] px-6 py-[15px] text-[15px] text-white max-[620px]:px-4 max-[620px]:py-3 max-[620px]:text-sm"
              disabled={!value.trim()}
              onClick={next}
            >
              {t(d.i ? "review" : "send")}
              {icon("go")}
            </button>
          </div>
        </div>
        {d.i ? (
          <button className="link text-sm text-accent" onClick={() => edit(0)}>
            {t("previous")}
          </button>
        ) : (
          <small>{t("shortcut")}</small>
        )}
      </div>
    </div>
  );
}
