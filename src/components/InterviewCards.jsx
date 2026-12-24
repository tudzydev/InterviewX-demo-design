import React from "react";
import { useInterview } from "../context/InterviewContext";
import { cats, colors, content } from "../content";
import { icon } from "../components/Icons";
import EmptyState from "./EmptyState";

export function Languages({ label, locale, change }) {
  return (
    <div className="languages" role="group" aria-label={label}>
      {["th", "en"].map((l) => (
        <button
          key={l}
          lang={l}
          aria-pressed={locale === l}
          onClick={() => change(l)}
        >
          {l === "th" ? "ไทย" : "English"}
        </button>
      ))}
    </div>
  );
}

export function Badge({ c }) {
  return (
    <span className="ico" style={{ color: colors[c] }}>
      {icon(["code", "market", "chart", "bag"][c])}
    </span>
  );
}

export function ResumeCard() {
  const { navigate, d, t, question } = useInterview();
  return (
    d && (
      <section>
        <button className="item" onClick={() => navigate("Session")}>
          <Badge c={d.c} />
          <div>
            {t("resume")}
            <small>
              {cats[d.c]} · {t("question", { n: d.i + 1, total: 2 })}
            </small>
          </div>
          {icon("go")}
        </button>
      </section>
    )
  );
}

export function CategoryGrid() {
  const { page, navigate, cat, select, name, copy } = useInterview();
  return (
    <div className="category-grid grid grid-cols-4 gap-[15px] mt-[17px] max-[980px]:grid-cols-2 max-[620px]:gap-2.5">
      {cats.map((name, i) => {
        const selected = page === "Practice" && cat === i;
        return (
          <button
            key={name}
            aria-pressed={page === "Practice" ? selected : undefined}
            className={
              selected
                ? "tile block min-w-0 rounded-[19px] border border-line bg-card p-5 text-left hover:border-accent aria-pressed:border-accent max-[620px]:p-3.5 selected"
                : "tile block min-w-0 rounded-[19px] border border-line bg-card p-5 text-left hover:border-accent aria-pressed:border-accent max-[620px]:p-3.5"
            }
            onClick={() => {
              select(i);
              navigate("Practice");
            }}
          >
            <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2">
              <Badge c={i} />
              {icon(selected ? "check" : "up")}
            </div>
            <h3>{name}</h3>
            <small>{copy.sub[i]}</small>
          </button>
        );
      })}
    </div>
  );
}

export function InterviewList({ recent = false }) {
  const { navigate, setIndex, search, filter, t, date, records } =
    useInterview();

  if (!records.length) return <EmptyState />;
  const rows = records
    .slice(0, recent ? 2 : records.length)
    .map(({ c, date: stamp }, i) => {
      const when = date(stamp);
      const text = [
        cats[c],
        ...["th", "en"].flatMap((l) => [
          content[l].aliases[c],
          content[l].sub[c],
        ]),
        when,
        t("text"),
        t("done"),
        "82/100",
      ]
        .join(" ")
        .toLowerCase();
      if (
        !recent &&
        ((filter && c !== Number(filter)) ||
          !text.includes(search.trim().toLowerCase()))
      )
        return null;
      return (
        <button
          key={i}
          data-category={c}
          className="item"
          onClick={() => {
            setIndex(i);
            navigate("Result");
          }}
        >
          <Badge c={c} />
          <div>
            {cats[c]}
            <small>
              {when} · {t("text")}
            </small>
          </div>
          <span className="badge">{t("done")}</span>
          <b>
            82<small>/100</small>
          </b>
          {icon("go")}
        </button>
      );
    });
  return rows.some(Boolean) ? rows : <EmptyState filtered />;
}

export function AnswerCards({ record, editable = false }) {
  const { t, question, edit, answer } = useInterview();

  return record.a.map((a, i) => (
    <section
      key={i}
      className="panel rounded-[22px] border border-line bg-card p-[25px] max-[620px]:p-4"
    >
      <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2">
        <div className="tag flex items-center gap-2 text-[11px] font-bold uppercase text-accent max-[620px]:text-[10px]">
          {t("question", { n: i + 1, total: 2 })}
        </div>
        {editable && (
          <button className="link text-sm text-accent" onClick={() => edit(i)}>
            {t("edit")}
          </button>
        )}
      </div>
      <h3>{question(record.c, i, record.questionLocales[i] || "en")}</h3>
      <div className="answer mt-3.5 whitespace-pre-wrap break-words rounded-[14px] bg-soft p-[15px] text-ink">
        {a}
      </div>
    </section>
  ));
}
