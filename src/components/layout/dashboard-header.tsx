"use client";

import { Bell, Search, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMerchantStore } from "@/store/use-merchant-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const DashboardHeader = () => {
  const router = useRouter();
  const { selectedId, setSelected, merchants } = useMerchantStore();

  const handleNav = (path: string) => () => router.push(path);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-white/10 bg-[#0a0a0a]/80 px-4 backdrop-blur-xl">
      <Link
        href="/"
        className="flex items-center gap-2 font-semibold text-[#0ea5e9]"
        aria-label="GEO AI 首页"
      >
        <span className="text-lg">GEO AI</span>
      </Link>

      <Select
        value={selectedId}
        onValueChange={(v) => v && setSelected(v)}
      >
        <SelectTrigger className="w-[140px] border-white/10 bg-white/5">
          <SelectValue placeholder="选择商户" />
        </SelectTrigger>
        <SelectContent>
          {merchants.map((m) => (
            <SelectItem key={m.id} value={m.id}>
              {m.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex flex-1 items-center justify-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="AI问题模糊搜索..."
            className="pl-9 border-white/10 bg-white/5"
            aria-label="全局搜索"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="通知">
          <Bell className="size-5" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button variant="ghost" size="icon" className="rounded-full" aria-label="用户菜单">
              <Avatar className="size-8">
                <AvatarFallback>
                  <User className="size-4" />
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onSelect={handleNav("/settings")}>设置</DropdownMenuItem>
            <DropdownMenuItem onSelect={handleNav("/logout")}>退出</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
