"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { FUNNEL_DATA } from "@/lib/mock-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Slider } from "@/components/ui/slider";
import { Target, TrendingUp } from "lucide-react";

const MEDIA_MATRIX = [
  { platform: "豆包", budget: "42%", priority: "高", roi: "8.2x" },
  { platform: "DeepSeek", budget: "31%", priority: "高", roi: "7.1x" },
  { platform: "通义千问", budget: "15%", priority: "中", roi: "5.4x" },
  { platform: "Kimi", budget: "8%", priority: "中", roi: "4.2x" },
  { platform: "文心一言", budget: "4%", priority: "低", roi: "3.1x" },
];

const fetchStrategyData = async () => {
  await new Promise((r) => setTimeout(r, 200));
  return {
    funnel: FUNNEL_DATA,
    suggestion: {
      primary: "豆包",
      primaryPercent: 42,
      secondary: "DeepSeek",
      secondaryPercent: 31,
    },
  };
};

export default function StrategyPage() {
  const [budget, setBudget] = useState(10000);
  const { data } = useQuery({
    queryKey: ["strategy"],
    queryFn: fetchStrategyData,
  });

  const estimatedReturn = Math.round(budget * 8.74);
  const roiPercent = 774;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold text-foreground">
          智能投放策略中心
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          动态分发建议 / 归因漏斗 / ROI模拟器
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="glass-card border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="size-5" />
                动态分发建议
              </CardTitle>
              <CardDescription>预算占比推荐</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-4">
                <div>
                  <p className="text-sm text-muted-foreground">优先投放</p>
                  <p className="text-xl font-bold text-[#0ea5e9]">
                    {data?.suggestion.primary}
                  </p>
                  <p className="text-sm text-[#22c55e]">
                    预算占比 {data?.suggestion.primaryPercent}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">次之</p>
                  <p className="text-lg font-medium">
                    {data?.suggestion.secondary}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {data?.suggestion.secondaryPercent}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          <Card className="glass-card border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle>归因漏斗</CardTitle>
              <CardDescription>AI曝光 → 点击 → 线索 → 转化</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[240px]">
                {data && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={data.funnel}
                      layout="vertical"
                      margin={{ left: 60, right: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                      <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
                      <YAxis type="category" dataKey="stage" stroke="#94a3b8" fontSize={12} width={50} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10,10,10,0.9)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: "8px",
                        }}
                        formatter={(value) => [`${value ?? 0}%`, "转化率"]}
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                        {data.funnel.map((entry, i) => (
                          <Cell key={i} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card className="glass-card border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-5" />
              ROI 模拟器
            </CardTitle>
            <CardDescription>预算拖拽模拟预计回报</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-muted-foreground">
                投入预算：¥{budget.toLocaleString()}
              </label>
              <Slider
                value={[budget]}
                onValueChange={(v) => {
                  const n = Array.isArray(v) ? v[0] : v;
                  if (typeof n === "number") setBudget(n);
                }}
                min={1000}
                max={100000}
                step={1000}
                className="w-full"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#22c55e]/30 bg-[#22c55e]/10 p-4">
                <p className="text-sm text-muted-foreground">预计回报</p>
                <p className="text-2xl font-bold text-[#22c55e]">
                  ¥{estimatedReturn.toLocaleString()}
                </p>
              </div>
              <div className="rounded-lg border border-[#0ea5e9]/30 bg-[#0ea5e9]/10 p-4">
                <p className="text-sm text-muted-foreground">ROI</p>
                <p className="text-2xl font-bold text-[#0ea5e9]">+{roiPercent}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.25 }}
      >
        <Card className="glass-card border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle>媒体矩阵</CardTitle>
            <CardDescription>各平台预算分配与ROI</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-muted-foreground">平台</TableHead>
                  <TableHead className="text-muted-foreground">预算占比</TableHead>
                  <TableHead className="text-muted-foreground">优先级</TableHead>
                  <TableHead className="text-muted-foreground">ROI</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MEDIA_MATRIX.map((row) => (
                  <TableRow key={row.platform} className="border-white/10">
                    <TableCell className="font-medium">{row.platform}</TableCell>
                    <TableCell>{row.budget}</TableCell>
                    <TableCell>{row.priority}</TableCell>
                    <TableCell className="text-[#22c55e]">{row.roi}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
