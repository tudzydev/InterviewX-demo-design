import React from "react";
import { useInterview } from "../context/InterviewContext";
import { icon } from "./Icons";

export default function ProgressSteps({ current = 0 }) {
  const { t } = useInterview();
  return (
    <ol className="progress-steps" aria-label={t("progress")}>
      {["stepAnswer", "review", "result"].map((label, index) => (
        <li
          key={label}
          className={index <= current ? "active" : ""}
          aria-current={index === current ? "step" : undefined}
        >
          <span>{index < current ? icon("check") : index + 1}</span>
          <small>{t(label)}</small>
        </li>
      ))}
    </ol>
  );
}
