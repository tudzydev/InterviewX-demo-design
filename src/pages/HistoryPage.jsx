import React from "react";
import { useInterview } from "../context/InterviewContext";
import { cats } from "../content";
import { icon, logo } from "../components/Icons";
import { ResumeCard, InterviewList } from "../components/InterviewCards";

export default function HistoryPage() {
  const { select, search, setSearch, filter, setFilter, t, input } =
    useInterview();
  return (
    <>
      <h1>{t("historyTitle")}</h1>
      <ResumeCard />
      <section className="tools flex items-center gap-3.5 max-[980px]:gap-2 max-[620px]:flex-wrap filters">
        <input
          id="search"
          aria-label={t("search")}
          placeholder={t("searchPlaceholder")}
          style={{ flex: 1, minWidth: 180 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          id="category"
          aria-label={t("category")}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">{t("all")}</option>
          {cats.map((c, i) => (
            <option key={c} value={i}>
              {c}
            </option>
          ))}
        </select>
      </section>
      <div id="list">
        <InterviewList />
      </div>
    </>
  );
}
