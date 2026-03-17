"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { REPORTS, ALERTS } from "@/lib/mock-data";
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
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FileText, Download, AlertTriangle } from "lucide-react";

const fetchReportsData = async () => {
  await new Promise((r) => setTimeout(r, 200));
  return {
    reports: REPORTS,
    alerts: ALERTS,
  };
};

export default function ReportsPage() {
  const { data } = useQuery({
    queryKey: ["reports"],
    queryFn: fetchReportsData,
  });

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold text-foreground">
          月度GEO报告
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          导出PDF / 预警列表
        </p>
      </motion.div>

      {data?.alerts && data.alerts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Card className="glass-card border-amber-500/30 bg-amber-500/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-500">
                <AlertTriangle className="size-5" />
                红点预警
              </CardTitle>
              <CardDescription>需要关注的异常指标</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {data.alerts.map((alert) => (
                <Alert
                  key={alert.id}
                  variant="destructive"
                  className="border-amber-500/30 bg-amber-500/10"
                >
                  <AlertTriangle className="size-4" />
                  <AlertTitle>预警</AlertTitle>
                  <AlertDescription>{alert.text}</AlertDescription>
                </Alert>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
      >
        <Card className="glass-card border-white/10 bg-card/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="size-5" />
              报告列表
            </CardTitle>
            <CardDescription>2026年3月GEO月报（提及率趋势 + 竞品对比）</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-muted-foreground">报告名称</TableHead>
                  <TableHead className="text-muted-foreground">描述</TableHead>
                  <TableHead className="text-muted-foreground">日期</TableHead>
                  <TableHead className="text-muted-foreground w-32">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.reports.map((report) => (
                  <TableRow key={report.id} className="border-white/10">
                    <TableCell className="font-medium">{report.title}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {report.desc}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {report.date}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1 border-white/10"
                      >
                        <Download className="size-4" />
                        导出 PDF
                      </Button>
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
