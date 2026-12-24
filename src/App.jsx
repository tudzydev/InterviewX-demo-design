import React, { useState, useLayoutEffect, useEffect, useRef } from "react";
import { messages, content } from "./content";
import { InterviewContext } from "./context/InterviewContext";
import AppHeader from "./components/AppHeader";
import ConfirmDialog from "./components/ConfirmDialog";
import HomePage from "./pages/HomePage";
import PracticePage from "./pages/PracticePage";
import SessionPage from "./pages/SessionPage";
import BusyPage from "./pages/BusyPage";
import ReviewPage from "./pages/ReviewPage";
import ResultPage from "./pages/ResultPage";
import HistoryPage from "./pages/HistoryPage";
import AccountPage from "./pages/AccountPage";

const pages = {
  Home: HomePage,
  Practice: PracticePage,
  Session: SessionPage,
  Busy: BusyPage,
  Review: ReviewPage,
  Result: ResultPage,
  History: HistoryPage,
  Account: AccountPage,
};

function loadProfile() {
  let db = {
    name: "Jamie Davis",
    light: false,
    locale: "th",
    records: [0, 1, 3, 2].map((c, i) => ({
      c,
      date: [29, 26, 23, 20][i] + " Nov 2026",
      a: content.en.samples.map((a) => a[c]),
      questionLocales: ["en", "en"],
    })),
  };
  try {
    const old = JSON.parse(localStorage.getItem("ix-demo-v1"));
    if (old && typeof old === "object") db = { ...db, ...old };
  } catch {}
  db.locale = ["th", "en"].includes(db.locale) ? db.locale : "th";
  for (const r of [...db.records, ...(db.draft ? [db.draft] : [])])
    r.questionLocales ??= ["en", "en"];
  return db;
}
export function App() {
  const [db, setDb] = useState(loadProfile);
  const [saved, setSaved] = useState(true);
  const [page, navigate] = useState("Home");
  const [cat, select] = useState(0);
  const [idx, setIndex] = useState(0);
  const [dialog, ask] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [name, setName] = useState(db.name);
  const [job, setJob] = useState(null);
  const d = db.draft;
  const update = (patch) => setDb((prev) => ({ ...prev, ...patch }));
  const draft = (patch) => update({ draft: { ...d, ...patch } });
  const t = (key, params = {}) =>
    String(messages[db.locale][key]).replace(
      /\{(\w+)\}/g,
      (_, k) => params[k] ?? "",
    );
  const question = (c, i, l = db.locale) =>
    i ? content[l].questions[1][c] : content[l].questions[0];
  const sample = (c, i) => content[db.locale].samples[i][c];
  function date(value) {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime())
      ? String(value)
      : new Intl.DateTimeFormat(
          db.locale === "th"
            ? "th-TH-u-ca-gregory-nu-latn"
            : "en-GB-u-ca-gregory-nu-latn",
          { day: "numeric", month: "short", year: "numeric" },
        ).format(parsed);
  }

  const { locale, light, records } = db;
  const copy = content[locale];
  const input = useRef(null);
  const session = ["Session", "Review", "Busy"].includes(page);
  const theme = () => update({ light: !light });
  const close = () => ask(null);

  useLayoutEffect(() => {
    try {
      localStorage.setItem("ix-demo-v1", JSON.stringify(db));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [db]);
  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages[locale].title;
    document.body.classList.toggle("light", light);
  }, [locale, light]);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [page, d?.i]);

  function leave() {
    ask({
      title: "leaveTitle",
      body: saved ? "leaveHelp" : "leaveTab",
      label: "saveExit",
      action: () => {
        setJob(null);
        navigate("Home");
      },
    });
  }
  function start() {
    ask({
      category: cat,
      body: "startHelp",
      warning: d ? "replaceDraftHelp" : null,
      label: d ? "replaceDraft" : "startInterview",
      action: () => {
        update({
          draft: { c: cat, i: 0, a: ["", ""], questionLocales: [null, null] },
        });
        navigate("Session");
      },
    });
  }
  function wait(key, ms) {
    setJob({ key, end: Date.now() + ms });
    navigate("Busy");
  }
  useEffect(() => {
    if (!job || dialog) return;
    const timer = setTimeout(
      () => {
        setJob(null);
        if (job.key === "preparing") edit(1);
        else {
          update({
            records: [{ ...d, date: new Date().toISOString() }, ...records],
            draft: undefined,
          });
          setIndex(0);
          navigate("Result");
        }
      },
      Math.max(0, job.end - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [job, dialog]);
  function edit(i) {
    draft({ i });
    navigate("Session");
  }
  function next() {
    if (dialog || !d.a[d.i].trim()) return;
    const questionLocales = [...d.questionLocales];
    questionLocales[d.i] ||= locale;
    draft({ questionLocales });
    if (d.i) navigate("Review");
    else wait("preparing", 1350);
  }
  function answer(value) {
    const a = [...d.a];
    a[d.i] = value;
    draft({ a });
  }
  function fill() {
    const action = () => {
      answer(sample(d.c, d.i));
      input.current.focus();
    };
    if (d.a[d.i])
      ask({
        title: "replaceTitle",
        body: "replaceHelp",
        label: "replace",
        action,
      });
    else action();
  }
  const Screen = pages[page] || HomePage;
  const value = {
    db,
    saved,
    page,
    navigate,
    cat,
    select,
    idx,
    setIndex,
    dialog,
    ask,
    search,
    setSearch,
    filter,
    setFilter,
    name,
    setName,
    job,
    d,
    update,
    draft,
    t,
    question,
    sample,
    date,
    locale,
    light,
    records,
    copy,
    input,
    session,
    theme,
    close,
    leave,
    start,
    wait,
    edit,
    next,
    answer,
    fill,
  };
  return (
    <InterviewContext.Provider value={value}>
      <AppHeader />
      <main key={page}>
        <Screen />
        <div className="foot mt-[30px] text-center text-xs text-muted">
          {t("footer")}
        </div>
      </main>
      <ConfirmDialog />
    </InterviewContext.Provider>
  );
}
