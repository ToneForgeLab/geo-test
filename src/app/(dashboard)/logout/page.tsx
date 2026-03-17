"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    // 模拟登出逻辑
    const timer = setTimeout(() => {
      router.push("/");
    }, 1500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="glass-card w-[320px] border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle>已退出登录</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              您已成功退出，正在跳转至首页...
            </p>
            <Button
              variant="outline"
              className="w-full border-white/10"
              onClick={() => router.push("/")}
            >
              立即返回首页
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
