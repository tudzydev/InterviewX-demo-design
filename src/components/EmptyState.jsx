import React from "react";
import { useInterview } from "../context/InterviewContext";
import { icon } from "./Icons";

export default function EmptyState({ filtered = false }) {
  const { t, navigate, setSearch, setFilter } = useInterview();
  return (
    <div
      className="empty-state mt-[18px] rounded-[22px] border border-dashed border-line bg-soft px-5 py-10 text-center"
      role="status"
    >
      <span className="empty-icon">
        {icon(filtered ? "History" : "Practice")}
      </span>
      <h3>{t(filtered ? "noMatch" : "empty")}</h3>
      <p>{t(filtered ? "searchHelp" : "emptyHelp")}</p>
      <button
        className="ghost rounded-full border border-line bg-soft px-[19px] py-[13px] text-sm text-ink max-[620px]:px-4 max-[620px]:py-3"
        onClick={() => {
          if (filtered) {
            setSearch("");
            setFilter("");
          } else navigate("Practice");
        }}
      >
        {t(filtered ? "clearFilters" : "start")}
      </button>
    </div>
  );
}
