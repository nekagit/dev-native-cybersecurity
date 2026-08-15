"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import type { DocCategoryId } from "@/lib/project-docs/category-meta";
import { DOC_CATEGORIES } from "@/lib/project-docs/category-meta";
import { DocPathProvider, useMarkdownComponents } from "@/components/docs/markdown-components";

type Props = {
  content: string;
  docPath: string;
  categoryId: DocCategoryId;
};

function MarkdownBody({ content }: { content: string }) {
  const components = useMarkdownComponents();
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}

export function MarkdownViewer({ content, docPath, categoryId }: Props) {
  const cat = DOC_CATEGORIES[categoryId];
  const fileName = docPath.split("/").pop() ?? docPath;

  return (
    <article className="mx-auto max-w-3xl pb-12">
      <div
        className={cn(
          "mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
          cat.header
        )}
      >
        <span className={cn("h-1.5 w-1.5 rounded-full", cat.dot)} />
        <span className="font-medium">{cat.label}</span>
        <span className="opacity-40">·</span>
        <span className="font-mono opacity-70">{fileName}</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm ring-1 ring-zinc-950/5">
        <div className="border-b border-zinc-100 bg-zinc-50/50 px-8 py-3">
          <p className="font-mono text-[11px] text-zinc-400">{docPath}</p>
        </div>

        <div className="px-8 py-10 md:px-10">
          <DocPathProvider docPath={docPath}>
            <MarkdownBody content={content} />
          </DocPathProvider>
        </div>
      </div>
    </article>
  );
}
