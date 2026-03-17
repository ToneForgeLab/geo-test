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
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from "recharts";
import { motion } from "framer-motion";
import {
  TREND_DATA,
  PLATFORM_DISTRIBUTION,
  RADAR_DATA,
} from "@/lib/mock-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const KPI_CARDS = [
  { title: "AI提及率", value: "23.45%", change: "+4.2%", changeLabel: "本周" },
  { title: "引用率", value: "14.80%", change: "+2.1%", changeLabel: "本周" },
  { title: "Top1占比", value: "37.2%", change: null, changeLabel: null },
  { title: "可见度分数", value: "84", change: null, changeLabel: "/100" },
  { title: "AI流量贡献", value: "287,400", change: null, changeLabel: "次" },
];

const fetchOverviewData = async () => {
  await new Promise((r) => setTimeout(r, 300));
  return {
    trend: TREND_DATA,
    platform: PLATFORM_DISTRIBUTION,
    radar: RADAR_DATA,
  };
};

export default function OverviewPage() {
  const { data } = useQuery({
    queryKey: ["overview"],
    queryFn: fetchOverviewData,
  });

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold text-foreground">
          欢迎回来，您的GEO AI投放概况
        </h1>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {KPI_CARDS.map((kpi, i) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Card className="glass-card border-white/10 bg-card/80">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs">{kpi.title}</CardDescription>
                <CardTitle className="flex items-baseline gap-2 text-2xl">
                  {kpi.value}
                  {kpi.changeLabel && !kpi.change && (
                    <span className="text-sm font-normal text-muted-foreground">
                      {kpi.changeLabel}
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              {kpi.change && (
                <CardContent className="pt-0">
                  <span className="text-sm font-medium text-[#22c55e]">
                    {kpi.change}
                  </span>
                  {kpi.changeLabel && (
                    <span className="ml-1 text-xs text-muted-foreground">
                      {kpi.changeLabel}
                    </span>
                  )}
                </CardContent>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card className="glass-card border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle>30天趋势</CardTitle>
              <CardDescription>AI提及率 vs 引用率</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                {data && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.trend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(10,10,10,0.9)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: "8px",
                        }}
                        labelStyle={{ color: "#94a3b8" }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="mentionRate"
                        name="提及率%"
                        stroke="#0ea5e9"
                        strokeWidth={2}
                        dot={{ fill: "#0ea5e9" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="citationRate"
                        name="引用率%"
                        stroke="#22c55e"
                        strokeWidth={2}
                        dot={{ fill: "#22c55e" }}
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
          transition={{ duration: 0.3, delay: 0.25 }}
        >
          <Card className="glass-card border-white/10 bg-card/80">
            <CardHeader>
              <CardTitle>平台分布</CardTitle>
              <CardDescription>各AI平台引用占比</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                {data && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.platform}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={2}
                        dataKey="value"
                        nameKey="name"
                        label={({ name, value }) => `${name} ${value}%`}
                      >
                        {data.platform.map((entry, i) => (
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
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <Card className="glass-card border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle>竞品雷达对比</CardTitle>
            <CardDescription>提及率维度</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              {data && (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={data.radar}>
                    <PolarGrid stroke="rgba(255,255,255,0.2)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: "#94a3b8", fontSize: 12 }}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tick={{ fill: "#94a3b8", fontSize: 10 }}
                    />
                    <Radar
                      name="小米"
                      dataKey="小米"
                      stroke="#0ea5e9"
                      fill="#0ea5e9"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <Radar
                      name="华为"
                      dataKey="华为"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                    <Radar
                      name="OPPO"
                      dataKey="OPPO"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
