import React from "react";
import { useInterview } from "../context/InterviewContext";

import { icon, logo } from "../components/Icons";
import Art from "../Art";
import PracticeStats from "../components/PracticeStats";
import {
  ResumeCard,
  CategoryGrid,
  InterviewList,
} from "../components/InterviewCards";

export default function HomePage() {
  const { db, page, navigate, name, t, light, records, start } = useInterview();
  return (
    <>
      <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2 welcome">
        <h1>{t("welcome", { name: db.name.split(" ")[0] })}</h1>
        <small>{t("completed", { n: records.length })}</small>
      </div>
      <div className="hero">
        <Art page={page} light={light} />
        <div className="tag flex items-center gap-2 text-[11px] font-bold uppercase text-accent max-[620px]:text-[10px]">
          {icon("star")}
          {t("ai")}
        </div>
        <h2>
          {t("hero")}
          <br />
          <span className="gradient">{t("hero2")}</span>
        </h2>
        <p>{t("intro")}</p>
        <div className="tools flex items-center gap-3.5 max-[980px]:gap-2 max-[620px]:flex-wrap">
          <button
            className="primary gap-4 rounded-full bg-gradient-to-r from-[#2565ff] to-[#485bfa] px-6 py-[15px] text-[15px] text-white max-[620px]:px-4 max-[620px]:py-3 max-[620px]:text-sm"
            onClick={() => navigate("Practice")}
          >
            {t("start")}
            {icon("go")}
          </button>
          <small>
            {icon("Practice")}
            {t("text")}
          </small>
        </div>
      </div>
      <PracticeStats />
      <ResumeCard />
      <section>
        <h2>{t("explore")}</h2>
        <CategoryGrid />
      </section>
      <section>
        <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2">
          <h2>{t("recent")}</h2>
          <button
            className="link text-sm text-accent"
            onClick={() => navigate("History")}
          >
            {t("history")}
            {icon("go")}
          </button>
        </div>
        {/* <InterviewList recent /> */}
      </section>
    </>
  );
}
