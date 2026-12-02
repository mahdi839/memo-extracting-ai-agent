"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PackageIcon } from "./icons";

const links = [{ href: "/products", label: "Products", icon: PackageIcon }];

export function NavList({ pathname }: { pathname: string | null }) {
  return (
    <ul className="flex gap-1 md:flex-col">
      {links.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || Boolean(pathname?.startsWith(`${href}/`));

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              }`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function NavLinks() {
  const pathname = usePathname();
  return <NavList pathname={pathname} />;
}
