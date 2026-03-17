"use client";

import {
  LayoutDashboard,
  MessageSquare,
  Eye,
  FileEdit,
  Target,
  FileText,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useSidebarStore } from "@/store/use-sidebar-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MENU_ITEMS = [
  { href: "/", label: "概览", icon: LayoutDashboard },
  { href: "/ai-monitor", label: "AI问答监控", icon: MessageSquare },
  { href: "/visibility", label: "可见度分析", icon: Eye },
  { href: "/content", label: "内容优化", icon: FileEdit },
  { href: "/strategy", label: "投放策略", icon: Target },
  { href: "/reports", label: "报告中心", icon: FileText },
];

const BOTTOM_ITEMS = [
  { href: "/settings", label: "设置", icon: Settings },
  { href: "/logout", label: "退出", icon: LogOut },
];

export const DashboardSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { collapsed, toggle } = useSidebarStore();

  const handleLogout = () => router.push("/logout");

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl transition-all duration-300",
        collapsed ? "w-16" : "w-56"
      )}
    >
      <div className="flex h-14 items-center justify-between border-b border-white/10 px-3">
        {!collapsed && (
          <span className="font-semibold text-[#0ea5e9]">GEO AI</span>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggle}
          aria-label={collapsed ? "展开侧边栏" : "折叠侧边栏"}
        >
          {collapsed ? (
            <PanelLeft className="size-4" />
          ) : (
            <PanelLeftClose className="size-4" />
          )}
        </Button>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-2">
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-[#0ea5e9]/20 text-[#0ea5e9]"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="size-5 shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-2">
        {BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={item.href === "/logout" ? handleLogout : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground",
                pathname === item.href && "bg-white/5 text-foreground"
              )}
              aria-label={item.label}
            >
              <Icon className="size-5 shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </div>
    </aside>
  );
};
