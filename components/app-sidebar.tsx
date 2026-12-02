import { Suspense } from "react";
import Link from "next/link";
import { ReceiptText, Sparkles } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import NavMain, { NavMainList } from "./nav-main";

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/products">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-white text-primary shadow-sm">
                  <ReceiptText className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold text-white">Memo Agent</span>
                  <span className="truncate text-xs text-sidebar-foreground/70">
                    Admin dashboard
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Catalog</SidebarGroupLabel>
          <SidebarGroupContent>
            <Suspense fallback={<NavMainList pathname={null} />}>
              <NavMain />
            </Suspense>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/15 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2 text-sm font-medium text-white">
            <Sparkles className="size-4" />
            AI memo reader
          </div>
          <p className="mt-1 text-xs leading-relaxed text-sidebar-foreground/70">
            Coming soon: add products by uploading a memo image.
          </p>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
