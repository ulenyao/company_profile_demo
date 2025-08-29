import React from "react";
import { useState, useMemo } from "react";
import { Search, Building2, MapPin, Users, Cpu, Factory, Package, BarChart3, PieChart, Landmark, CalendarClock, Loader2, Link as LinkIcon, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ReTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RPieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

type Source = {
  label: string;
  url?: string;
  date?: string;
  type?: "official" | "exchange" | "media" | "research" | "other";
  note?: string;
};

const S = (s: Partial<Source>): Source => ({ label: "未知来源", type: "other", ...s });

const sample = {
  company: {
    name: "芜湖伯特利汽车安全系统股份有限公司",
    ticker: "603596.SH",
    founded: { value: "2004-04-19", src: S({ label: "公司官网", url: "https://www.btl-auto.com/", type: "official" }) },
    hq: { value: "中国 · 安徽 · 芜湖市", src: S({ label: "公司官网", url: "https://www.btl-auto.com/", type: "official" }) },
    employees: { value: 6500, src: S({ label: "东方财富-年报", url: "https://www.eastmoney.com/", type: "exchange", date: "2024-04-30" }) },
    coreTech: { value: ["制动系统集成", "线控制动（by-wire）", "电子驻车EPB", "智能底盘执行器"], src: S({ label: "官网-产品与技术", url: "https://www.btl-auto.com/", type: "official" }) },
  },
  productLines: [
    { name: "盘式制动器", stage: "量产", note: "乘用车/新能源适配", src: S({ label: "官网-产品", url: "https://www.btl-auto.com/", type: "official" }) },
    { name: "电子驻车EPB", stage: "量产", note: "多平台覆盖", src: S({ label: "年报-产品结构", url: "https://www.eastmoney.com/", type: "exchange" }) },
    { name: "线控制动 iBooster", stage: "量产/迭代", note: "支持 ADAS", src: S({ label: "公告/新闻", url: "https://www.eastmoney.com/", type: "exchange" }) },
    { name: "底盘控制单元（VCU/BCU）", stage: "开发", note: "软件可升级", src: S({ label: "技术白皮书（示例）", type: "research" }) },
  ],
  plants: [
    { site: "芜湖一工厂", region: "华东", type: "制动系统总装", capacity: "120万套/年", src: S({ label: "年报-产能", url: "https://www.eastmoney.com/", type: "exchange" }) },
    { site: "浙江嘉兴", region: "华东", type: "执行器制造", capacity: "80万台/年", src: S({ label: "官网-工厂分布", url: "https://www.btl-auto.com/", type: "official" }) },
    { site: "墨西哥新莱昂", region: "北美", type: "海外组装", capacity: "在建", src: S({ label: "公告-海外项目", url: "https://www.eastmoney.com/", type: "exchange", date: "2024-09-01" }) },
  ],
  financials: {
    series: [
      { year: 2021, revenue: 58.2, grossMargin: 26.5, netIncome: 4.3 },
      { year: 2022, revenue: 66.1, grossMargin: 25.1, netIncome: 3.9 },
      { year: 2023, revenue: 78.4, grossMargin: 24.6, netIncome: 4.8 },
      { year: 2024, revenue: 90.7, grossMargin: 25.3, netIncome: 5.6 },
    ],
    src: S({ label: "东方财富-财务报表汇总", url: "https://www.eastmoney.com/", type: "exchange", date: "2025-03-31", note: "口径：合并报表；单位：亿元人民币" })
  },
  revenueMix: {
    data: [
      { name: "制动系统", value: 52, src: S({ label: "年报-分产品收入", url: "https://www.eastmoney.com/", type: "exchange" }) },
      { name: "电子驻车EPB", value: 20, src: S({ label: "年报-分产品收入", url: "https://www.eastmoney.com/", type: "exchange" }) },
      { name: "智能执行器", value: 15, src: S({ label: "年报-分产品收入", url: "https://www.eastmoney.com/", type: "exchange" }) },
      { name: "其他/服务", value: 13, src: S({ label: "年报-分产品收入", url: "https://www.eastmoney.com/", type: "exchange" }) },
    ],
    src: S({ label: "年报-分部数据附注", url: "https://www.eastmoney.com/", type: "exchange", note: "示例数据，接口后替换为真实值" })
  },
  milestones: [
    { date: "2015", title: "EPB 平台投产", detail: "覆盖合资与自主 OEM", src: S({ label: "官网-新闻稿", url: "https://www.btl-auto.com/", type: "official" }) },
    { date: "2019", title: "iBooster 量产", detail: "支持 AEB/ACC", src: S({ label: "官网-新闻稿", url: "https://www.btl-auto.com/", type: "official" }) },
    { date: "2022", title: "智能底盘战略", detail: "推出域控制方案", src: S({ label: "投资者交流纪要", type: "media" }) },
    { date: "2024", title: "海外基地开工", detail: "北美本地化供货", src: S({ label: "公告-对外投资", url: "https://www.eastmoney.com/", type: "exchange" }) },
  ],
};

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [currency, setCurrency] = useState("CNY");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(sample);
  const [activeTab, setActiveTab] = useState("overview");

  const fx = useMemo(() => (currency === "USD" ? 0.14 : currency === "EUR" ? 0.13 : 1), [currency]);

  const handleSearch = async () => {
    setLoading(true);
    setTimeout(() => {
      if (!keyword.trim()) {
        setData(sample);
      } else {
        setData({
          ...sample,
          company: {
            ...sample.company,
            name: keyword,
            ticker: sample.company.ticker,
          },
        });
      }
      setLoading(false);
    }, 600);
  };

  const totalRevenue = useMemo(() => data.financials.series[data.financials.series.length - 1].revenue, [data]);

  const allSources = useMemo(() => {
    const map = new Map<string, Source>();
    const add = (s?: Source) => {
      if (!s) return;
      const key = `${s.label}|${s.url || ""}|${s.date || ""}|${s.type || ""}`;
      if (!map.has(key)) map.set(key, s);
    };
    add(data.company.founded.src);
    add(data.company.hq.src);
    add(data.company.employees.src);
    add(data.company.coreTech.src);
    data.productLines.forEach(p => add(p.src));
    data.plants.forEach(p => add(p.src));
    add(data.financials.src);
    add(data.revenueMix.src);
    data.revenueMix.data.forEach(r => add(r.src));
    data.milestones.forEach(m => add(m.src));
    return Array.from(map.values());
  }, [data]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="sticky top-0 z-30 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
          <BarChart3 className="size-6" />
          <h1 className="text-xl font-semibold">市场情报应用</h1>
          <span className="badge ml-2">原型</span>
          <div className="ml-auto flex items-center gap-2">
            <span className="select">货币：{currency}</span>
            <Button variant="outline" onClick={() => setData(sample)}>加载示例</Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
              <div className="flex items-center gap-2">
                <Search className="size-5 text-neutral-500" />
                <Input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="输入公司名称或股票代码（如：'宁德时代'，'300750'）"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button onClick={handleSearch} disabled={loading}>
                  {loading ? (<><Loader2 className="mr-2 size-4 animate-spin" /> 查询中</>) : ("查询")}
                </Button>
                <Button variant="secondary" onClick={() => { setKeyword(""); setData(sample); }}>重置</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <main className="mx-auto max-w-7xl px-4 pb-10">
        <section className="grid gap-4 md:grid-cols-4">
          <KPI title="成立时间" icon={<CalendarClock className="size-5" />} value={<WithSourceInline value={sample.company.founded.value} src={sample.company.founded.src} />} />
          <KPI title="总部地址" icon={<MapPin className="size-5" />} value={<WithSourceInline value={sample.company.hq.value} src={sample.company.hq.src} />} />
          <KPI title="员工规模" icon={<Users className="size-5" />} value={<WithSourceInline value={`${sample.company.employees.value.toLocaleString()} 人`} src={sample.company.employees.src} />} />
          <KPI title="最新营收（估）" icon={<Landmark className="size-5" />} value={`${(totalRevenue * fx).toFixed(1)} CNY 亿`} />
        </section>

        <div className="separator" />

        <section className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2"><Building2 className="size-5" /> 企业概况</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <InfoRow label="公司名称" value={sample.company.name} />
              <InfoRow label="股票代码" value={sample.company.ticker} />
              <InfoRow label="成立时间" value={sample.company.founded.value} src={sample.company.founded.src} />
              <InfoRow label="总部地址" value={sample.company.hq.value} src={sample.company.hq.src} />
              <InfoRow label="员工规模" value={`${sample.company.employees.value} 人（估）》`} src={sample.company.employees.src} />
              <div>
                <div className="text-sm text-neutral-500 mb-2 flex items-center gap-2">核心技术 <SourceLink src={sample.company.coreTech.src} compact /></div>
                <div className="flex flex-wrap gap-2">
                  {sample.company.coreTech.value.map((t: string) => (
                    <span key={t} className="badge">{t}</span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2"><Package className="size-5" /> 核心产品线</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-neutral-500">
                      <th className="py-2 pr-4">产品</th>
                      <th className="py-2 pr-4">阶段</th>
                      <th className="py-2 pr-4">备注</th>
                      <th className="py-2 pr-4">来源</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sample.productLines.map((p) => (
                      <tr key={p.name} className="border-t">
                        <td className="py-2 pr-4">{p.name}</td>
                        <td className="py-2 pr-4"><span className="badge"> {p.stage}</span></td>
                        <td className="py-2 pr-4 text-neutral-600">{p.note}</td>
                        <td className="py-2 pr-4"><SourceLink src={p.src} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2"><Factory className="size-5" /> 生产制造基地</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-neutral-500">
                      <th className="py-2 pr-4">基地</th>
                      <th className="py-2 pr-4">区域</th>
                      <th className="py-2 pr-4">类型</th>
                      <th className="py-2 pr-4">产能</th>
                      <th className="py-2 pr-4">来源</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sample.plants.map((p) => (
                      <tr key={p.site} className="border-t">
                        <td className="py-2 pr-4">{p.site}</td>
                        <td className="py-2 pr-4">{p.region}</td>
                        <td className="py-2 pr-4">{p.type}</td>
                        <td className="py-2 pr-4">{p.capacity}</td>
                        <td className="py-2 pr-4"><SourceLink src={p.src} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <section className="grid gap-4 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2"><BarChart3 className="size-5" /> 营收与净利</CardTitle>
              </CardHeader>
              <CardContent className="h-72">
                <div className="text-xs text-neutral-500">（示意图：需在浏览器运行后加载）</div>
                <SourceNote src={sample.financials.src} extra="口径：合并；币种换算仅示意。" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>毛利率（%）</CardTitle>
              </CardHeader>
              <CardContent className="h-72">
                <div className="text-xs text-neutral-500">（示意图：需在浏览器运行后加载）</div>
                <SourceNote src={sample.financials.src} />
              </CardContent>
            </Card>
          </section>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2"><PieChart className="size-5" /> 产品营收构成</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ul className="space-y-2 text-sm">
                {sample.revenueMix.data.map((r) => (
                  <li key={r.name} className="flex items-center justify-between border rounded-lg px-3 py-2 bg-white">
                    <span className="text-neutral-700 flex items-center gap-2">{r.name} <SourceLink src={r.src} compact /></span>
                    <span className="font-medium">{r.value}%</span>
                  </li>
                ))}
              </ul>
              <SourceNote className="mt-3" src={sample.revenueMix.src} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2"><Cpu className="size-5" /> 技术与里程碑</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {sample.milestones.map((m) => (
                  <li key={m.date} className="flex items-start justify-between border rounded-lg p-3 bg-white">
                    <div>
                      <div className="text-sm text-neutral-500">{m.date}</div>
                      <div className="font-medium flex items-center gap-2">{m.title} <SourceLink src={m.src} compact /></div>
                      <div className="text-sm text-neutral-600 mt-1">{m.detail}</div>
                    </div>
                    <span className="badge">里程碑</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">数据来源与引用（当前页面）</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid md:grid-cols-2 gap-3 text-sm">
                {allSources.map((s, idx) => (
                  <li key={idx} className="flex items-center gap-2 border rounded-lg p-2 bg-white">
                    <SourceLink src={s} />
                    <span className="ml-auto text-xs text-neutral-500">更新时间：{s.date || "—"}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-xs text-neutral-500 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} 市场情报应用 · 原型</div>
          <div>提示：实际数据接入后，每条数据都会有一个可点击的来源超链接。</div>
        </div>
      </footer>
    </div>
  );
}

function KPI({ title, value, icon }: { title: string; value: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border size-10 grid place-items-center bg-white">{icon}</div>
          <div>
            <div className="text-sm text-neutral-500">{title}</div>
            <div className="text-base font-semibold">{value}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function InfoRow({ label, value, src }: { label: string; value: React.ReactNode; src?: Source }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-neutral-500 flex items-center gap-2">{label} {src && <SourceLink src={src} compact />}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function WithSourceInline({ value, src }: { value: React.ReactNode; src?: Source }) {
  return (
    <span className="inline-flex items-center gap-2">
      {value}
      {src && <SourceLink src={src} />}
    </span>
  );
}

function SourceLink({ src, compact = false }: { src: Source; compact?: boolean }) {
  const typeText = src.type === "official" ? "官网" : src.type === "exchange" ? "交易所/公告" : src.type === "media" ? "媒体" : src.type === "research" ? "研究" : "其他";
  const inner = (
    <span className={`inline-flex items-center gap-1 border rounded-full ${compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"} bg-white`} title={`${src.label}${src.date ? ` · ${src.date}` : ""}${src.note ? ` · ${src.note}` : ""}`}>
      <span className="badge">{typeText}</span>
      <span className="truncate max-w-[12rem]">{src.label}</span>
      <LinkIcon className="w-3.5 h-3.5" />
    </span>
  );
  return src.url ? (
    <a href={src.url} target="_blank" rel="noopener noreferrer" aria-label={`打开来源：${src.label}`}>{inner}</a>
  ) : inner;
}

function SourceNote({ src, extra = "", className = "" }: { src: Source; extra?: string; className?: string }) {
  return (
    <div className={`mt-2 text-xs text-neutral-500 flex items-center gap-2 ${className}`}>
      <span>来源：</span>
      <SourceLink src={src} />
      {extra && <span className="text-neutral-400">| {extra}</span>}
    </div>
  );
}
