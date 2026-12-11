"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  FileText,
  LayoutDashboard,
  Menu,
  Users,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Dasbor", icon: LayoutDashboard },
  { href: "/mahasiswa", label: "Mahasiswa", icon: Users },
  { href: "/matakuliah", label: "Mata Kuliah", icon: BookOpen },
  { href: "/laporan", label: "Laporan", icon: FileText },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="flex min-h-screen bg-[#FAFAFA] text-[#111111]">
      <aside className="hidden w-60 shrink-0 border-r border-neutral-200 bg-white lg:flex lg:flex-col">
        <div className="flex h-16 flex-col justify-center border-b border-neutral-200 px-6">
          <p className="text-sm font-semibold tracking-tight text-neutral-950">
            EduPulse Analytics
          </p>
          <p className="text-xs text-neutral-500">S1 Sains Data</p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-neutral-900 font-medium text-white"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-neutral-200 px-6 py-4">
          <p className="text-xs font-medium text-neutral-700">Telkom University</p>
          <p className="mt-0.5 text-xs text-neutral-500">Semester Ganjil 2026</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden"
              aria-label="Menu navigasi"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <span className="text-sm font-semibold text-neutral-950 lg:hidden">
              EduPulse Analytics
            </span>
            <span className="hidden text-xs font-medium text-neutral-500 lg:inline">
              Pemantauan Performa Akademik
            </span>
          </div>
          <span className="text-xs text-neutral-500">
            Semester Ganjil 2026
          </span>
        </header>

        {mobileOpen && (
          <nav className="border-b border-neutral-200 bg-white px-4 py-3 lg:hidden">
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm ${
                      active
                        ? "bg-neutral-900 font-medium text-white"
                        : "text-neutral-600 hover:bg-neutral-100"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 lg:px-8 lg:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
