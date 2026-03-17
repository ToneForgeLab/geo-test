"use client";

import { useQuery } from "@tanstack/react-query";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { motion } from "framer-motion";
import {
  VECTOR_TREND,
  PLATFORM_HEATMAP,
  TOP_QUESTIONS,
} from "@/lib/mock-data";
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
import { cn } from "@/lib/utils";

const getHeatColor = (score: number) => {
  if (score >= 90) return "#0ea5e9";
  if (score >= 80) return "#22c55e";
  if (score >= 70) return "#f59e0b";
  return "#94a3b8";
};

const fetchVisibilityData = async () => {
  await new Promise((r) => setTimeout(r, 200));
  return {
    vectorTrend: VECTOR_TREND,
    platformHeat: PLATFORM_HEATMAP.map((p) => ({
      ...p,
      fill: getHeatColor(p.score),
    })),
    topQuestions: TOP_QUESTIONS,
  };
};

export default function VisibilityPage() {
  const { data } = useQuery({
    queryKey: ["visibility"],
    queryFn: fetchVisibilityData,
  });

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold text-foreground">
          品牌AI可见度全景
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          向量分数趋势 / 平台适配热力图 / 引用路径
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
              <CardTitle>向量分数趋势</CardTitle>
              <CardDescription>30天曲线</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                {data && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.vectorTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} domain={[60, 100]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10,10,10,0.9)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="score"
                        name="向量分数"
                        stroke="#0ea5e9"
                        strokeWidth={2}
                        dot={{ fill: "#0ea5e9" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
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
              <CardTitle>平台适配热力图</CardTitle>
              <CardDescription>各平台适配分数（颜色越深分数越高）</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                {data && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={data.platformHeat}
                      layout="vertical"
                      margin={{ left: 20, right: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={false} />
                      <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
                      <YAxis type="category" dataKey="platform" stroke="#94a3b8" fontSize={12} width={80} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10,10,10,0.9)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: "8px",
                        }}
                        formatter={(value) => [`${value ?? 0} 分`, "适配分数"]}
                      />
                      <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                        {data.platformHeat.map((entry, i) => (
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
            <CardTitle>引用路径（Sankey 示意）</CardTitle>
            <CardDescription>品牌知识库 → 豆包（45%） → 竞品引用（12%）</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 rounded-lg border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#0ea5e9]/30 px-3 py-1 text-sm">品牌知识库</span>
                <span className="text-muted-foreground">→</span>
                <span className="rounded bg-[#22c55e]/30 px-3 py-1 text-sm">豆包 45%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#22c55e]/30 px-3 py-1 text-sm">DeepSeek 28%</span>
                <span className="text-muted-foreground">→</span>
                <span className="rounded bg-amber-500/30 px-3 py-1 text-sm">竞品引用 12%</span>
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
            <CardTitle>每日 Top 问题</CardTitle>
            <CardDescription>前10条问题 + 排名变化</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-muted-foreground w-20">排名</TableHead>
                  <TableHead className="text-muted-foreground">问题</TableHead>
                  <TableHead className="text-muted-foreground w-24">变化</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.topQuestions.map((q) => (
                  <TableRow key={q.rank} className="border-white/10">
                    <TableCell className="font-medium">{q.rank}</TableCell>
                    <TableCell>{q.question}</TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "font-medium",
                          q.change > 0 && "text-[#22c55e]",
                          q.change < 0 && "text-destructive",
                          q.change === 0 && "text-muted-foreground"
                        )}
                      >
                        {q.change > 0 ? `↑${q.change}` : q.change < 0 ? `↓${Math.abs(q.change)}` : "—"}
                      </span>
                    </TableCell>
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
