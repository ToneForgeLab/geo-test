"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold text-foreground">设置</h1>
        <p className="mt-1 text-sm text-muted-foreground">系统设置与偏好</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card className="glass-card border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle>账户设置</CardTitle>
            <CardDescription>修改您的账户信息</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-muted-foreground">
                邮箱
              </label>
              <Input
                type="email"
                placeholder="your@email.com"
                className="border-white/10 bg-white/5"
              />
            </div>
            <Button className="bg-[#0ea5e9] hover:bg-[#0ea5e9]/90">
              保存更改
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
