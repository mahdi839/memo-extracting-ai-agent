import { Suspense } from "react";
import Link from "next/link";
import NavLinks, { NavList } from "./nav-links";
import { ReceiptIcon } from "./icons";

export default function Sidebar() {
  return (
    <aside className="bg-linear-to-b from-indigo-950 via-[#1e1b4b] to-slate-950 text-white shadow-xl shadow-indigo-950/20 md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col">
      <Link href="/products" className="flex h-16 items-center gap-3 px-5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-linear-to-br from-indigo-400 to-violet-500 text-white shadow-lg shadow-violet-500/30 ring-1 ring-white/20">
          <ReceiptIcon className="size-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-white">Memo Agent</span>
          <span className="block text-xs text-indigo-200/60">Admin dashboard</span>
        </span>
      </Link>

      <div className="mx-5 hidden h-px bg-linear-to-r from-white/0 via-white/15 to-white/0 md:block" />

      <nav className="px-3 pb-3 md:flex-1 md:py-5">
        <p className="mb-2 hidden px-3 text-[11px] font-semibold tracking-widest text-indigo-300/50 uppercase md:block">
          Catalog
        </p>
        <Suspense fallback={<NavList pathname={null} />}>
          <NavLinks />
        </Suspense>
      </nav>

      <div className="hidden p-4 md:block">
        <div className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
          <p className="text-xs font-semibold text-white">AI memo reader</p>
          <p className="mt-1 text-xs leading-relaxed text-indigo-200/60">
            Coming soon: add products by uploading a memo image.
          </p>
        </div>
      </div>
    </aside>
  );
}
