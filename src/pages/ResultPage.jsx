import ProgressSteps from "../components/ProgressSteps";
import React from "react";
import { useInterview } from "../context/InterviewContext";
import { cats, scores } from "../content";
import { icon } from "../components/Icons";
import { AnswerCards } from "../components/InterviewCards";

export default function ResultPage() {
  const { navigate, select, idx, ask, filter, update, t, date, records, copy } =
    useInterview();

  const r = records[idx];
  const remove = () =>
    ask({
      title: "deleteTitle",
      body: "deleteHelp",
      label: "delete",
      action: () => {
        update({ records: records.filter((_, i) => i !== idx) });
        navigate("History");
      },
    });
  return (
    <div className="narrow mx-auto max-w-[790px]">
      <ProgressSteps current={2} />
      <h1>{t("result")}</h1>
      <p>
        {cats[r.c]} · {date(r.date)} · {t("sampleResult")}
      </p>
      <div className="panel rounded-[22px] border border-line bg-card p-[25px] max-[620px]:p-4 center text-center">
        <div className="tag flex items-center gap-2 text-[11px] font-bold uppercase text-accent max-[620px]:text-[10px]">
          {t("overall")}
        </div>
        <div className="ring">
          <b>
            82<small>{t("outOf")}</small>
          </b>
        </div>
        <h2>{t("resultTitle")}</h2>
        <p>{t("resultHelp")}</p>
        <small>{t("disclaimer")}</small>
      </div>
      <section className="panel rounded-[22px] border border-line bg-card p-[25px] max-[620px]:p-4">
        <h2>{t("breakdown")}</h2>
        <p>{t("breakdownHelp")}</p>
        {copy.criteria.map((k, i) => (
          <details key={i}>
            <summary>
              {k}
              <span style={{ float: "right" }}>{scores[i]}/100</span>
              <div className="track">
                <div style={{ width: scores[i] + "%" }} />
              </div>
            </summary>
            <p>{copy.tips[i]}</p>
          </details>
        ))}
      </section>
      <section>
        <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2">
          <h2>{t("responses")}</h2>
          <button
            className="primary gap-4 rounded-full bg-gradient-to-r from-[#2565ff] to-[#485bfa] px-6 py-[15px] text-[15px] text-white max-[620px]:px-4 max-[620px]:py-3 max-[620px]:text-sm"
            onClick={() => {
              select(r.c);
              navigate("Practice");
            }}
          >
            {t("again")}
          </button>
        </div>
        <AnswerCards record={r} />
      </section>
      <div className="tools flex items-center gap-3.5 max-[980px]:gap-2 max-[620px]:flex-wrap actions">
        <button
          className="ghost rounded-full border border-line bg-soft px-[19px] py-[13px] text-sm text-ink max-[620px]:px-4 max-[620px]:py-3"
          onClick={remove}
        >
          {t("deleteSession")}
        </button>
        <button
          className="ghost rounded-full border border-line bg-soft px-[19px] py-[13px] text-sm text-ink max-[620px]:px-4 max-[620px]:py-3"
          onClick={() => navigate("History")}
        >
          {t("history")}
        </button>
      </div>
    </div>
  );
}
