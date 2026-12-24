import React from "react";
import {
  House,
  MessagesSquare,
  History,
  UserRound,
  Sun,
  Moon,
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Megaphone,
  ChartNoAxesColumnIncreasing,
  BriefcaseBusiness,
  Sparkles,
  Check,
  AudioLines,
} from "lucide-react";

const icons = {
  Home: House,
  Practice: MessagesSquare,
  History,
  Account: UserRound,
  sun: Sun,
  moon: Moon,
  go: ArrowRight,
  up: ArrowUpRight,
  code: CodeXml,
  market: Megaphone,
  chart: ChartNoAxesColumnIncreasing,
  bag: BriefcaseBusiness,
  star: Sparkles,
  check: Check,
};

export function icon(name) {
  const Icon = icons[name];
  return Icon ? (
    <Icon size={20} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
  ) : null;
}

export const logo = (
  <>
    <AudioLines
      size={34}
      strokeWidth={2.5}
      aria-hidden="true"
      className="text-[#4786ff]"
    />
    <span>
      Interview<b className="text-[#5089ff]">X</b>
    </span>
  </>
);
