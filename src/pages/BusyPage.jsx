import React from "react";
import { useInterview } from "../context/InterviewContext";

import { icon, logo } from "../components/Icons";
import Art from "../Art";

export default function BusyPage() {
  const { page, job, t, light } = useInterview();
  return (
    <div className="room relative isolate text-center busy" role="status">
      <div className="stage relative h-[clamp(175px,30dvh,315px)] max-[620px]:h-[190px]">
        <Art page={page} light={light} />
      </div>
      <h1>{t(job.key)}</h1>
      <small>{t("processing")}</small>
    </div>
  );
}
