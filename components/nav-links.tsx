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
                  ? "bg-white/10 text-white shadow-inner ring-1 ring-white/10"
                  : "text-indigo-200/70 hover:bg-white/5 hover:text-white"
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
