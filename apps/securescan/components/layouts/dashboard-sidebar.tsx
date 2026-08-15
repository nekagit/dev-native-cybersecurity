"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ExternalLink, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  APP_NAVIGATION,
  countAppNavItems,
  findActiveAppNav,
  getActiveAppHref,
} from "@/lib/app-navigation";
import type { DocCatalog } from "@/lib/project-docs";

type Props = {
  catalog: DocCatalog;
};

function docHref(docPath: string) {
  return `/dashboard/docs/${docPath.split("/").map(encodeURIComponent).join("/")}`;
}

function isDocActive(pathname: string, docPath: string) {
  return pathname === docHref(docPath);
}

function isAppItemActive(pathname: string, href: string) {
  return getActiveAppHref(pathname) === href;
}

function findActiveDocKeys(catalog: DocCatalog, pathname: string) {
  for (const group of catalog.groups) {
    for (const sub of group.subcategories) {
      if (sub.docs.some((d) => isDocActive(pathname, d.path))) {
        return { categoryId: group.category.id, subcategoryId: sub.id };
      }
    }
  }
  return null;
}

function SectionLabel({ children, count }: { children: React.ReactNode; count?: number }) {
  return (
    <div className="mb-1.5 flex items-center justify-between px-2">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
        {children}
      </span>
      {count !== undefined && (
        <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
          {count}
        </span>
      )}
    </div>
  );
}

function NavLink({
  href,
  active,
  children,
  external,
  indent = false,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  external?: boolean;
  indent?: boolean;
}) {
  const className = cn(
    "flex items-center gap-1 truncate rounded-md px-2.5 py-1.5 text-xs leading-snug transition-colors",
    indent && "pl-6",
    active
      ? "bg-zinc-900 font-medium text-white"
      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        <span className="truncate">{children}</span>
        <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function AccordionTrigger({
  open,
  onClick,
  label,
  count,
  dotClass,
  size = "md",
}: {
  open: boolean;
  onClick: () => void;
  label: string;
  count?: number;
  dotClass?: string;
  size?: "md" | "sm";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-zinc-50",
        size === "sm" ? "text-[11px] font-medium text-zinc-600" : "text-xs font-medium text-zinc-800"
      )}
    >
      {dotClass ? (
        <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dotClass)} />
      ) : (
        <ChevronDown
          className={cn(
            "h-3 w-3 shrink-0 text-zinc-400 transition-transform",
            open && "rotate-180"
          )}
        />
      )}
      <span className="flex-1 truncate">{label}</span>
      {count !== undefined && (
        <span className="text-[10px] tabular-nums text-zinc-400">{count}</span>
      )}
      {dotClass && (
        <ChevronDown
          className={cn(
            "h-3 w-3 shrink-0 text-zinc-400 transition-transform",
            open && "rotate-180"
          )}
        />
      )}
    </button>
  );
}

export function DashboardSidebar({ catalog }: Props) {
  const pathname = usePathname();
  const activeApp = useMemo(() => findActiveAppNav(pathname), [pathname]);
  const activeDoc = useMemo(() => findActiveDocKeys(catalog, pathname), [catalog, pathname]);
  const isDocsRoute = pathname.startsWith("/dashboard/docs");

  const [openAppCategories, setOpenAppCategories] = useState<Record<string, boolean>>(() => ({
    dashboard: true,
    scanning: true,
  }));

  const [openAppSubs, setOpenAppSubs] = useState<Record<string, boolean>>({});

  const [openDocCategories, setOpenDocCategories] = useState<Record<string, boolean>>(() => ({
    a: true,
  }));

  const [openDocSubs, setOpenDocSubs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeApp) return;
    setOpenAppCategories((s) => ({ ...s, [activeApp.categoryId]: true }));
    setOpenAppSubs((s) => ({
      ...s,
      [`app:${activeApp.categoryId}:${activeApp.subcategoryId}`]: true,
    }));
  }, [activeApp]);

  useEffect(() => {
    if (!activeDoc) return;
    setOpenDocCategories((s) => ({ ...s, [activeDoc.categoryId]: true }));
    setOpenDocSubs((s) => ({
      ...s,
      [`doc:${activeDoc.categoryId}:${activeDoc.subcategoryId}`]: true,
    }));
  }, [activeDoc]);

  return (
    <aside className="flex h-screen w-72 shrink-0 flex-col border-r border-zinc-200 bg-white">
      <div className="flex items-center gap-2 border-b border-zinc-100 px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
          <LayoutDashboard className="h-4 w-4" />
        </div>
        <span className="text-sm font-semibold text-zinc-900">SecureScan</span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        {/* Application navigation */}
        <SectionLabel count={countAppNavItems()}>Application</SectionLabel>
        <div className="mb-4 space-y-0.5">
          {APP_NAVIGATION.map((cat) => {
            const catOpen = openAppCategories[cat.id] ?? false;
            const itemCount = cat.subcategories.reduce((n, s) => n + s.items.length, 0);

            return (
              <div key={cat.id} className="rounded-md">
                <AccordionTrigger
                  open={catOpen}
                  onClick={() =>
                    setOpenAppCategories((s) => ({ ...s, [cat.id]: !catOpen }))
                  }
                  label={cat.label}
                  count={itemCount}
                  dotClass={cat.dot}
                />

                {catOpen && (
                  <div className="ml-1 space-y-0.5 border-l border-zinc-100 pl-2">
                    {cat.subcategories.map((sub) => {
                      const subKey = `app:${cat.id}:${sub.id}`;
                      const subOpen = openAppSubs[subKey] ?? true;

                      return (
                        <div key={subKey}>
                          <AccordionTrigger
                            open={subOpen}
                            onClick={() =>
                              setOpenAppSubs((s) => ({ ...s, [subKey]: !subOpen }))
                            }
                            label={sub.label}
                            count={sub.items.length}
                            size="sm"
                          />

                          {subOpen && (
                            <ul className="mb-1 space-y-0.5">
                              {sub.items.map((item) => (
                                <li key={item.href}>
                                  <NavLink
                                    href={item.href}
                                    external={item.external}
                                    active={
                                      !item.external && isAppItemActive(pathname, item.href)
                                    }
                                    indent
                                  >
                                    {item.label}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mb-3 border-t border-zinc-100" />

        {/* Project docs */}
        <SectionLabel count={catalog.total}>Project docs</SectionLabel>
        <div className="space-y-0.5">
          {catalog.groups.map((group) => {
            const catOpen = openDocCategories[group.category.id] ?? false;

            return (
              <div key={group.category.id} className="rounded-md">
                <AccordionTrigger
                  open={catOpen}
                  onClick={() =>
                    setOpenDocCategories((s) => ({
                      ...s,
                      [group.category.id]: !catOpen,
                    }))
                  }
                  label={group.category.label}
                  count={group.total}
                  dotClass={group.category.dot}
                />

                {catOpen && (
                  <div className="ml-1 space-y-0.5 border-l border-zinc-100 pl-2">
                    {group.subcategories.map((sub) => {
                      const subKey = `doc:${group.category.id}:${sub.id}`;
                      const subOpen = openDocSubs[subKey] ?? sub.docs.length <= 3;

                      return (
                        <div key={subKey}>
                          <AccordionTrigger
                            open={subOpen}
                            onClick={() =>
                              setOpenDocSubs((s) => ({ ...s, [subKey]: !subOpen }))
                            }
                            label={sub.label}
                            count={sub.docs.length}
                            size="sm"
                          />

                          {subOpen && (
                            <ul className="mb-1 space-y-0.5">
                              {sub.docs.map((doc) => (
                                <li key={doc.path}>
                                  <NavLink
                                    href={docHref(doc.path)}
                                    active={isDocActive(pathname, doc.path)}
                                    indent
                                  >
                                    {doc.title}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {isDocsRoute && (
        <div className="shrink-0 border-t border-zinc-100 px-4 py-2">
          <p className="text-[10px] text-zinc-400">Reading project documentation</p>
        </div>
      )}
    </aside>
  );
}
