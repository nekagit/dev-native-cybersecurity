import { notFound, redirect } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { MarkdownViewer } from "@/components/docs/markdown-viewer";
import { assignCategory, readDocContent } from "@/lib/project-docs";

type Props = {
  params: Promise<{ slug?: string[] }>;
};

export default async function DocPage({ params }: Props) {
  const { slug } = await params;

  if (!slug?.length) {
    redirect("/dashboard/docs/PROJECT.md");
  }

  const docPath = slug.map((s) => decodeURIComponent(s)).join("/");
  const doc = readDocContent(docPath);

  if (!doc) {
    notFound();
  }

  const categoryId = assignCategory(doc.path);

  return (
    <DashboardShell>
      <MarkdownViewer
        content={doc.content}
        docPath={doc.path}
        categoryId={categoryId}
      />
    </DashboardShell>
  );
}
