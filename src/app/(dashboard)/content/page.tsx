"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, Database, CheckCircle } from "lucide-react";

const fetchContentData = async () => {
  await new Promise((r) => setTimeout(r, 200));
  return {
    schemaProgress: 92,
    schemaTypes: ["Product", "FAQ", "HowTo"],
    knowledgeCoverage: 78,
  };
};

export default function ContentPage() {
  const [simulatorInput, setSimulatorInput] = useState("小米15 Pro AI评测");
  const { data } = useQuery({
    queryKey: ["content"],
    queryFn: fetchContentData,
  });

  const predictedRate = 76;
  const suggestion = "增加DSS数据支持段落";

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold text-foreground">
          内容优化实验室
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Schema扫描进度 / 知识库覆盖率 / AI引用模拟器
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="space-y-6"
        >
          <Card className="glass-card border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="size-5" />
                Schema 扫描进度
              </CardTitle>
              <CardDescription>已覆盖类型</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={data?.schemaProgress ?? 0} className="h-3" />
              <p className="text-2xl font-semibold text-[#22c55e]">
                {data?.schemaProgress}%
              </p>
              <div className="flex flex-wrap gap-2">
                {data?.schemaTypes.map((type) => (
                  <span
                    key={type}
                    className="inline-flex items-center gap-1 rounded-full bg-[#22c55e]/20 px-3 py-1 text-sm text-[#22c55e]"
                  >
                    <CheckCircle className="size-4" />
                    {type}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="size-5" />
                知识库覆盖率
              </CardTitle>
              <CardDescription>实体覆盖率</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative size-32">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="3"
                    strokeDasharray={`${data?.knowledgeCoverage ?? 0}, 100`}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold">
                  {data?.knowledgeCoverage}%
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          <Card className="glass-card h-full border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="size-5" />
                AI 引用模拟器
              </CardTitle>
              <CardDescription>
                输入问题 → 实时预测引用率
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-muted-foreground">
                  输入问题
                </label>
                <Textarea
                  placeholder="输入要模拟的AI问题..."
                  value={simulatorInput}
                  onChange={(e) => setSimulatorInput(e.target.value)}
                  className="min-h-[100px] border-white/10 bg-white/5"
                />
              </div>
              <Button
                className="w-full bg-[#0ea5e9] hover:bg-[#0ea5e9]/90"
                onClick={() => {}}
              >
                预测引用率
              </Button>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-muted-foreground">预测结果</p>
                <p className="mt-2 text-2xl font-bold text-[#22c55e]">
                  引用率 {predictedRate}%
                </p>
              </div>
              <Alert className="border-[#0ea5e9]/30 bg-[#0ea5e9]/10">
                <Lightbulb className="size-4" />
                <AlertTitle>优化建议</AlertTitle>
                <AlertDescription>
                  {suggestion}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
