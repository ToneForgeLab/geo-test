"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";
import {
  AI_QA_LIST,
  SENTIMENT_DISTRIBUTION,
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
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SENTIMENT_VARIANT: Record<string, "default" | "secondary" | "destructive"> = {
  积极: "default",
  中性: "secondary",
  消极: "destructive",
};

const fetchAIMonitorData = async () => {
  await new Promise((r) => setTimeout(r, 200));
  return {
    list: AI_QA_LIST,
    sentiment: SENTIMENT_DISTRIBUTION,
    total: 12847,
    todayNew: 312,
  };
};

export default function AIMonitorPage() {
  const [selectedRow, setSelectedRow] = useState<typeof AI_QA_LIST[0] | null>(null);
  const [platformFilter, setPlatformFilter] = useState<string>("all");
  const [sentimentFilter, setSentimentFilter] = useState<string>("all");

  const { data } = useQuery({
    queryKey: ["ai-monitor"],
    queryFn: fetchAIMonitorData,
  });

  const filteredList =
    data?.list.filter((row) => {
      if (platformFilter !== "all" && row.platform !== platformFilter) return false;
      if (sentimentFilter !== "all" && row.sentiment !== sentimentFilter) return false;
      return true;
    }) ?? [];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold text-foreground">
          实时AI问答监控
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          总监控回答数：{data?.total.toLocaleString()} 条（今日新增 {data?.todayNew} 条）
        </p>
      </motion.div>

      <div className="flex flex-wrap gap-4">
        <Select value={platformFilter} onValueChange={(v) => v && setPlatformFilter(v)}>
          <SelectTrigger className="w-[140px] border-white/10 bg-white/5">
            <SelectValue placeholder="平台" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部平台</SelectItem>
            <SelectItem value="豆包">豆包</SelectItem>
            <SelectItem value="DeepSeek">DeepSeek</SelectItem>
            <SelectItem value="通义千问">通义千问</SelectItem>
            <SelectItem value="Kimi">Kimi</SelectItem>
            <SelectItem value="文心一言">文心一言</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sentimentFilter} onValueChange={(v) => v && setSentimentFilter(v)}>
          <SelectTrigger className="w-[140px] border-white/10 bg-white/5">
            <SelectValue placeholder="情感倾向" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部情感</SelectItem>
            <SelectItem value="积极">积极</SelectItem>
            <SelectItem value="中性">中性</SelectItem>
            <SelectItem value="消极">消极</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm" className="border-white/10">
          导出 CSV
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="glass-card h-full border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle>情感分布</CardTitle>
              <CardDescription>AI回答情感倾向占比</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                {data && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.sentiment}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={2}
                        dataKey="value"
                        nameKey="name"
                      >
                        {data.sentiment.map((entry, i) => (
                          <Cell key={i} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10,10,10,0.9)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: "8px",
                        }}
                        formatter={(value) => [`${value ?? 0}%`, "占比"]}
                      />
                    </PieChart>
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
          className="lg:col-span-2"
        >
          <Card className="glass-card h-full border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle>高频问题列表</CardTitle>
              <CardDescription>点击行查看完整AI回答 + 一键优化建议</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="max-h-[320px] overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10 hover:bg-transparent">
                      <TableHead className="text-muted-foreground">问题</TableHead>
                      <TableHead className="text-muted-foreground">平台</TableHead>
                      <TableHead className="text-muted-foreground">引用分数</TableHead>
                      <TableHead className="text-muted-foreground">情感</TableHead>
                      <TableHead className="text-muted-foreground">时间</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredList.map((row) => (
                      <TableRow
                        key={row.id}
                        className="cursor-pointer border-white/10 hover:bg-white/5"
                        onClick={() => setSelectedRow(row)}
                      >
                        <TableCell className="max-w-[200px] truncate font-medium">
                          {row.question}
                        </TableCell>
                        <TableCell>{row.platform}</TableCell>
                        <TableCell>{row.score}</TableCell>
                        <TableCell>
                          <Badge
                            variant={SENTIMENT_VARIANT[row.sentiment] ?? "secondary"}
                            className={cn(
                              row.sentiment === "积极" && "bg-[#22c55e]/20 text-[#22c55e]",
                              row.sentiment === "消极" && "bg-destructive/20"
                            )}
                          >
                            {row.sentiment}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{row.time}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Dialog open={!!selectedRow} onOpenChange={(open) => !open && setSelectedRow(null)}>
        <DialogContent className="max-w-2xl border-white/10 bg-[#0a0a0a]">
          <DialogHeader>
            <DialogTitle>完整AI回答 + 一键优化建议</DialogTitle>
          </DialogHeader>
          {selectedRow && (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">问题</p>
                <p className="mt-1">{selectedRow.question}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">平台</p>
                <p className="mt-1">{selectedRow.platform}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">AI回答示例</p>
                <p className="mt-1 rounded-lg border border-white/10 bg-white/5 p-4 text-sm">
                  根据最新评测，{selectedRow.platform}在该问题上给出了较高引用分数（{selectedRow.score}分）。
                  建议优化知识库中相关FAQ内容，增加具体数据支撑，以提升在{selectedRow.platform}平台的引用率。
                </p>
              </div>
              <Button className="w-full bg-[#0ea5e9] hover:bg-[#0ea5e9]/90">
                一键生成优化建议
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
