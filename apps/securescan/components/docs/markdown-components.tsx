"use client";

import { createContext, useContext } from "react";
import type { Components } from "react-markdown";
import Link from "next/link";
import { cn } from "@/lib/utils";

const DocPathContext = createContext("");

export function DocPathProvider({
  docPath,
  children,
}: {
  docPath: string;
  children: React.ReactNode;
}) {
  return <DocPathContext.Provider value={docPath}>{children}</DocPathContext.Provider>;
}

function isInternalDocLink(href: string) {
  return (
    !href.startsWith("http") &&
    !href.startsWith("mailto:") &&
    (href.endsWith(".md") || href.includes(".md#"))
  );
}

function resolveDocHref(href: string, currentDocPath: string): string {
  const [filePart, hash] = href.split("#");
  const parts = currentDocPath.replace(/\\/g, "/").split("/");
  parts.pop();
  for (const segment of filePart.split("/")) {
    if (segment === "..") parts.pop();
    else if (segment !== "." && segment !== "") parts.push(segment);
  }
  const resolved = parts.join("/");
  const encoded = `/dashboard/docs/${resolved.split("/").map(encodeURIComponent).join("/")}`;
  return hash ? `${encoded}#${hash}` : encoded;
}

export function useMarkdownComponents(): Components {
  const currentDocPath = useContext(DocPathContext);

  return {
    h1: ({ children }) => (
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-zinc-900">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-3 mt-10 border-b border-zinc-100 pb-2 text-xl font-semibold text-zinc-900 first:mt-0">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-2 mt-8 text-base font-semibold text-zinc-800">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-2 mt-6 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p className="mb-4 text-[15px] leading-7 text-zinc-600">{children}</p>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-zinc-900">{children}</strong>
    ),
    em: ({ children }) => <em className="italic text-zinc-700">{children}</em>,
    hr: () => <hr className="my-8 border-zinc-200" />,
    ul: ({ children, className }) => (
      <ul
        className={cn(
          "mb-4 space-y-1.5 text-[15px] leading-7 text-zinc-600",
          className?.includes("contains-task-list")
            ? "list-none pl-0"
            : "list-disc pl-6"
        )}
      >
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mb-4 list-decimal space-y-1.5 pl-6 text-[15px] leading-7 text-zinc-600">
        {children}
      </ol>
    ),
    li: ({ children, className }) => (
      <li
        className={cn(
          "pl-1",
          className?.includes("task-list-item") && "flex items-start gap-2"
        )}
      >
        {children}
      </li>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-4 rounded-r-lg border-l-4 border-zinc-300 bg-zinc-50 px-4 py-3 text-[15px] text-zinc-600">
        {children}
      </blockquote>
    ),
    a: ({ href, children }) => {
      if (!href) return <span>{children}</span>;
      const className =
        "font-medium text-blue-600 underline decoration-blue-200 underline-offset-2 hover:decoration-blue-500";

      if (isInternalDocLink(href)) {
        return (
          <Link href={resolveDocHref(href, currentDocPath)} className={className}>
            {children}
          </Link>
        );
      }
      return (
        <a href={href} className={className} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    },
    code: ({ className, children }) => {
      const isBlock = className?.includes("language-");
      if (isBlock) {
        return (
          <code className={cn("font-mono text-[13px] leading-6 text-zinc-100", className)}>
            {children}
          </code>
        );
      }
      return (
        <code className="rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[13px] text-zinc-800">
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre className="my-5 overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-[13px] leading-6 text-zinc-100">
        {children}
      </pre>
    ),
    table: ({ children }) => (
      <div className="my-6 overflow-x-auto rounded-lg border border-zinc-200 shadow-sm">
        <table className="w-full min-w-[480px] border-collapse text-sm">{children}</table>
      </div>
    ),
    thead: ({ children }) => <thead className="bg-zinc-50">{children}</thead>,
    tbody: ({ children }) => (
      <tbody className="divide-y divide-zinc-100 bg-white">{children}</tbody>
    ),
    tr: ({ children }) => (
      <tr className="transition-colors hover:bg-zinc-50/80">{children}</tr>
    ),
    th: ({ children }) => (
      <th className="border-b border-zinc-200 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-4 py-3 align-top text-[14px] leading-relaxed text-zinc-700">
        {children}
      </td>
    ),
    input: ({ checked, disabled }) => {
      if (!disabled) return null;
      return (
        <input
          type="checkbox"
          checked={checked}
          disabled
          readOnly
          className="mt-1 h-4 w-4 shrink-0 rounded border-zinc-300 accent-zinc-900"
        />
      );
    },
  };
}
