import React from "react";
import { useInterview } from "../context/InterviewContext";
import { icon } from "./Icons";

export default function PracticeStats() {
  const { records, d, t } = useInterview();
  const stats = [
    ["check", records.length, "sessionsLabel"],
    [
      "Practice",
      records.reduce((count, record) => count + record.a.length, 0),
      "answersLabel",
    ],
    ["bag", new Set(records.map((record) => record.c)).size, "categoriesLabel"],
    [
      "History",
      d ? `${d.a.filter((answer) => answer.trim()).length}/2` : "—",
      "draftLabel",
    ],
  ];
  return (
    <div className="stats-grid mt-[22px] grid grid-cols-4 gap-[15px] max-[980px]:grid-cols-2 max-[620px]:gap-2.5">
      {stats.map(([symbol, value, label]) => (
        <div
          className="stat-card flex items-center gap-3.5 rounded-[19px] border border-line bg-card p-5 max-[620px]:gap-2.5 max-[620px]:p-3.5"
          key={label}
        >
          <span className="stat-icon">{icon(symbol)}</span>
          <div>
            <strong>{value}</strong>
            <small>{t(label)}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
