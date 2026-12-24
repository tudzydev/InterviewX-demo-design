import React from "react";
import { useInterview } from "../context/InterviewContext";

import { icon, logo } from "../components/Icons";
import { Languages } from "../components/InterviewCards";

export default function AccountPage() {
  const {
    db,
    locale,
    light,
    navigate,
    name,
    setName,
    update,
    t,
    input,
    theme,
  } = useInterview();
  return (
    <div className="narrow mx-auto max-w-[790px]">
      <h1>{t("Account")}</h1>
      <section className="panel rounded-[22px] border border-line bg-card p-[25px] max-[620px]:p-4">
        <div className="profile-summary mb-6 flex items-center gap-[18px] border-b border-line pb-6">
          <span className="profile-avatar grid size-[70px] shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-[#9cbdff] to-[#cdbeff] text-2xl font-bold text-[#17295b] max-[620px]:size-[55px] max-[620px]:rounded-[18px]">
            {db.name
              .split(/\s+/)
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
          <div>
            <h2>{db.name}</h2>
            <small>{t("practiceProfile")}</small>
          </div>
        </div>
        <label htmlFor="name">{t("name")}</label>
        <input
          id="name"
          ref={input}
          style={{ marginTop: 10 }}
          maxLength={32}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p>{t("profileHelp")}</p>
        <button
          className="primary gap-4 rounded-full bg-gradient-to-r from-[#2565ff] to-[#485bfa] px-6 py-[15px] text-[15px] text-white max-[620px]:px-4 max-[620px]:py-3 max-[620px]:text-sm"
          onClick={() => {
            const clean = name.trim().replace(/\s+/g, " ");
            if (!clean) return input.current.focus();
            update({ name: clean });
            setName(clean);
            navigate("Home");
          }}
        >
          {t("saveProfile")}
        </button>
      </section>
      <section className="panel rounded-[22px] border border-line bg-card p-[25px] max-[620px]:p-4">
        <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2">
          <h3>{t("appearance")}</h3>
          <button
            className="ghost rounded-full border border-line bg-soft px-[19px] py-[13px] text-sm text-ink max-[620px]:px-4 max-[620px]:py-3"
            onClick={theme}
          >
            {icon(light ? "sun" : "moon")}
            {t(light ? "lightMode" : "darkMode")}
          </button>
        </div>
        <p>{t("appearanceHelp")}</p>
        <div className="theme-preview" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>
      <section className="panel rounded-[22px] border border-line bg-card p-[25px] max-[620px]:p-4">
        <div className="row flex items-center justify-between gap-3.5 max-[620px]:gap-2">
          <h3>{t("language")}</h3>
          <Languages
            locale={locale}
            label={t("language")}
            change={(locale) => update({ locale })}
          />
        </div>
        <p>{t("languageHelp")}</p>
      </section>
    </div>
  );
}
