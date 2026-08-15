export type DocCategoryId =
  | "root"
  | "a"
  | "b"
  | "c"
  | "d"
  | "e"
  | "f"
  | "g"
  | "h"
  | "i"
  | "j"
  | "k";

export type DocCategory = {
  id: DocCategoryId;
  label: string;
  dot: string;
  badge: string;
  header: string;
};

export const DOC_CATEGORIES: Record<DocCategoryId, DocCategory> = {
  root: {
    id: "root",
    label: "Overview",
    dot: "bg-violet-500",
    badge: "bg-violet-100 text-violet-800",
    header: "border-violet-200 bg-violet-50 text-violet-900",
  },
  a: {
    id: "a",
    label: "A — Start Here",
    dot: "bg-emerald-500",
    badge: "bg-emerald-100 text-emerald-800",
    header: "border-emerald-200 bg-emerald-50 text-emerald-900",
  },
  b: {
    id: "b",
    label: "B — Business",
    dot: "bg-blue-500",
    badge: "bg-blue-100 text-blue-800",
    header: "border-blue-200 bg-blue-50 text-blue-900",
  },
  c: {
    id: "c",
    label: "C — Services",
    dot: "bg-cyan-500",
    badge: "bg-cyan-100 text-cyan-800",
    header: "border-cyan-200 bg-cyan-50 text-cyan-900",
  },
  d: {
    id: "d",
    label: "D — Products",
    dot: "bg-teal-500",
    badge: "bg-teal-100 text-teal-800",
    header: "border-teal-200 bg-teal-50 text-teal-900",
  },
  e: {
    id: "e",
    label: "E — Learning",
    dot: "bg-green-500",
    badge: "bg-green-100 text-green-800",
    header: "border-green-200 bg-green-50 text-green-900",
  },
  f: {
    id: "f",
    label: "F — Certifications",
    dot: "bg-lime-500",
    badge: "bg-lime-100 text-lime-800",
    header: "border-lime-200 bg-lime-50 text-lime-900",
  },
  g: {
    id: "g",
    label: "G — Tools",
    dot: "bg-amber-500",
    badge: "bg-amber-100 text-amber-800",
    header: "border-amber-200 bg-amber-50 text-amber-900",
  },
  h: {
    id: "h",
    label: "H — Go-To-Market",
    dot: "bg-orange-500",
    badge: "bg-orange-100 text-orange-800",
    header: "border-orange-200 bg-orange-50 text-orange-900",
  },
  i: {
    id: "i",
    label: "I — Team",
    dot: "bg-rose-500",
    badge: "bg-rose-100 text-rose-800",
    header: "border-rose-200 bg-rose-50 text-rose-900",
  },
  j: {
    id: "j",
    label: "J — SecureScan",
    dot: "bg-indigo-500",
    badge: "bg-indigo-100 text-indigo-800",
    header: "border-indigo-200 bg-indigo-50 text-indigo-900",
  },
  k: {
    id: "k",
    label: "K — Sales",
    dot: "bg-pink-500",
    badge: "bg-pink-100 text-pink-800",
    header: "border-pink-200 bg-pink-50 text-pink-900",
  },
};

export const CATEGORY_ORDER: DocCategoryId[] = [
  "root",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
];
