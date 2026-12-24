import React from "react";
import { useInterview } from "../context/InterviewContext";
import { cats } from "../content";
import { icon, logo } from "../components/Icons";
import { Languages } from "../components/InterviewCards";

import { useLayoutEffect, useRef } from "react";

export default function ConfirmDialog() {
  const { dialog, update, t, locale, close } = useInterview();
  const modal = useRef(null);
  useLayoutEffect(() => {
    if (dialog && !modal.current.open) modal.current.showModal();
    else if (!dialog) modal.current.close();
  }, [dialog]);
  return (
    <dialog ref={modal} aria-labelledby="dialog-title" onCancel={close}>
      {dialog && (
        <>
          <h2 id="dialog-title">{cats[dialog.category] ?? t(dialog.title)}</h2>
          <p>
            {t(dialog.body)}
            {dialog.warning && (
              <>
                <br />
                <br />
                <b>{t(dialog.warning)}</b>
              </>
            )}
          </p>
          <div className="tools flex items-center gap-3.5 max-[980px]:gap-2 max-[620px]:flex-wrap">
            <Languages
              locale={locale}
              label={t("language")}
              change={(locale) => update({ locale })}
            />
            <button
              className="ghost rounded-full border border-line bg-soft px-[19px] py-[13px] text-sm text-ink max-[620px]:px-4 max-[620px]:py-3"
              onClick={close}
            >
              {t("cancel")}
            </button>
            <button
              className="primary gap-4 rounded-full bg-gradient-to-r from-[#2565ff] to-[#485bfa] px-6 py-[15px] text-[15px] text-white max-[620px]:px-4 max-[620px]:py-3 max-[620px]:text-sm"
              onClick={() => {
                close();
                dialog.action();
              }}
            >
              {t(dialog.label)}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
