import { Suspense } from "react";
import Link from "next/link";
import NavLinks, { NavList } from "./nav-links";
import { ReceiptIcon } from "./icons";

export default function Sidebar() {
  return (
    <aside className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:border-r md:border-b-0">
      <Link href="/products" className="flex h-16 items-center gap-3 px-5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
          <ReceiptIcon className="size-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-zinc-900 dark:text-white">
            Memo Agent
          </span>
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">Admin dashboard</span>
        </span>
      </Link>

      <nav className="px-3 pb-3 md:flex-1 md:py-4">
        <p className="mb-2 hidden px-3 text-xs font-medium tracking-wider text-zinc-400 uppercase md:block dark:text-zinc-500">
          Catalog
        </p>
        <Suspense fallback={<NavList pathname={null} />}>
          <NavLinks />
        </Suspense>
      </nav>
    </aside>
  );
}
