import React from "react";
import { useInterview } from "../context/InterviewContext";

import { icon, logo } from "../components/Icons";
import { Languages } from "../components/InterviewCards";

export default function AppHeader() {
  const {
    db,
    page,
    navigate,
    name,
    update,
    t,
    locale,
    light,
    session,
    theme,
    leave,
  } = useInterview();
  return (
    <header>
      <div className="bar">
        <button
          className="brand"
          onClick={session ? leave : () => navigate("Home")}
        >
          {logo}
        </button>
        {session ? (
          <b className="sessionTitle">{t("session")}</b>
        ) : (
          <nav aria-label={t("title")}>
            {["Home", "Practice", "History", "Account"].map((k) => (
              <button
                key={k}
                aria-current={page === k ? "page" : undefined}
                className={page === k ? "on" : ""}
                onClick={() => navigate(k)}
              >
                {icon(k)}
                {t(k)}
              </button>
            ))}
          </nav>
        )}
        <div className="tools flex items-center gap-3.5 max-[980px]:gap-2 max-[620px]:flex-wrap">
          <Languages
            locale={locale}
            label={t("language")}
            change={(locale) => update({ locale })}
          />
          <button
            className="round size-[41px] rounded-full border border-line bg-soft text-ink max-[620px]:size-[33px]"
            aria-label={t("theme")}
            onClick={theme}
          >
            {icon(light ? "moon" : "sun")}
          </button>
          {session ? (
            <button
              className="ghost rounded-full border border-line bg-soft px-[19px] py-[13px] text-sm text-ink max-[620px]:px-4 max-[620px]:py-3"
              onClick={leave}
            >
              {t("exit")}
            </button>
          ) : (
            <button
              className="avatar size-[41px] rounded-full border-2 border-white/30 bg-gradient-to-br from-[#9cbdff] to-[#cdbeff] text-[#17295b] max-[620px]:size-[33px]"
              aria-label={t("Account")}
              onClick={() => navigate("Account")}
            >
              {db.name
                .split(/\s+/)
                .map((x) => x[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
