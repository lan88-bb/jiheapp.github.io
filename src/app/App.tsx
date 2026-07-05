import { useState, useRef, useCallback, useEffect } from "react";
import {
  Sparkles, ArrowLeftRight, Bookmark, MessageSquare, User,
  MapPin, X, Zap, ChevronRight, ChevronLeft, FileText, Edit3,
  Lock, Unlock, Send, Navigation, Home, Search, Check, RefreshCw,
  Hourglass, SlidersHorizontal, Phone, Mail, Globe, GraduationCap,
  Award, Code2, Wifi, Battery, Signal, Loader2, BriefcaseBusiness,
  Star, Filter, ChevronDown, Train, Bus, Footprints, Bike, Car,
  Building, Clock, ExternalLink, Heart, ChevronUp, Calendar,
  PhoneCall, MessageCircle, XCircle, MoreHorizontal, Image, Mic,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Job {
  id: string;
  title: string;
  company: string;
  salary: string;
  commute: string;
  location: string;
  image: string;
  tags: string[];
  desc: string;
  req: string;
  coreReqs: string[];
  companyIntro: string;
  companySize: string;
  companyStage: string;
  companyFounded: string;
  companyWebsite: string;
  hrNote: string;
}

interface HRCandidate {
  id: string;
  status: string;
  matchPct: number;
  targetRole: string;
  salary: string;
  prevCompany: string;
  prevPosition: string;
  yearsExp: string;
  education: string;
  skills: string[];
  statement: string;
}

type TabId = "feed" | "saved" | "match" | "chat" | "profile";
type HRTabId = "discover" | "talent" | "intent" | "messages" | "me";
type TransportMode = "subway" | "bus" | "walk" | "bike" | "drive";
type AppMode = "onboarding" | "candidate" | "hr";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const INITIAL_JOBS: Job[] = [
  {
    id: "job-1",
    title: "高级全栈开发工程师",
    company: "米哈游 (miHoYo)",
    salary: "28K – 40K",
    commute: "22 分钟",
    location: "徐汇区 · 漕河泾",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=600&auto=format&fit=crop&q=80",
    tags: ["游戏大厂", "React/Node", "Hybrid 办公", "16薪", "扁平管理"],
    desc: "负责下一代游戏社区全栈核心业务及高并发中台演进开发。",
    req: "1. 熟练掌握 React / Node.js 生产架构生态；\n2. 具备优秀的前端工程化治理及组件沉淀思维；\n3. 熟悉高复杂交互动效及性能指标极致调优。",
    coreReqs: ["3年+ 经验", "本科及以上", "React / Node.js"],
    companyIntro: "全球顶级游戏开发商，旗下《原神》《崩坏》系列累计用户超5亿。",
    companySize: "5000 – 10000 人",
    companyStage: "已上市 / 独立游戏厂商",
    companyFounded: "2012 年",
    companyWebsite: "mihoyo.com",
    hrNote: "我们团队技术氛围很好，大家都是游戏爱好者。希望找到一个不只会写代码、也对产品体验有强烈追求的人一起把社区做得更好。简历超过两年经验的都欢迎聊聊！",
  },
  {
    id: "job-2",
    title: "AI 创新场景产品经理",
    company: "小红书 (RED)",
    salary: "25K – 38K",
    commute: "35 分钟",
    location: "黄浦区 · 新天地",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80",
    tags: ["社交内容", "大模型落地", "5天工作制", "年终分红", "成长迅速"],
    desc: "探索下一代大模型在原生社区中的可交互式与生成式社交工具场景。",
    req: "1. 具有大模型相关 Agent、对话产品线 1 年以上核心落地实操经验；\n2. 能够独立输出高质量的交互 PRD，并具有敏锐的数据驱动闭环意识。",
    coreReqs: ["1年+ AI 产品经验", "本科及以上", "大模型落地"],
    companyIntro: "中国领先的生活方式社区平台，月活用户超 3 亿，内容电商核心阵地。",
    companySize: "3000 – 5000 人",
    companyStage: "Pre-IPO / D 轮",
    companyFounded: "2013 年",
    companyWebsite: "xiaohongshu.com",
    hrNote: "我们正在用 AI 重新定义内容发现体验，这个岗位直接对接 CEO 汇报线。如果你有 AI 产品 sense 又不满足于只做功能堆砌，这里是最好的舞台。",
  },
  {
    id: "job-3",
    title: "资深前端架构师",
    company: "哔哩哔哩 (Bilibili)",
    salary: "35K – 50K",
    commute: "15 分钟",
    location: "杨浦区 · 五角场",
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=600&auto=format&fit=crop&q=80",
    tags: ["视频文化", "WebGL", "混合办公", "福利食堂", "六险一金"],
    desc: "主导核心 Web 播放器及中后台数据可视化渲染性能攻坚。",
    req: "1. 对浏览器底层光栅化、渲染管线有全面深刻的技术领悟；\n2. 负责大型 Monorepo 多包依赖的持续链路重构治理。",
    coreReqs: ["5年+ 前端经验", "WebGL / Canvas", "架构设计能力"],
    companyIntro: "中国最大的年轻人文化社区与视频平台，以弹幕文化与二次元内容闻名全球。",
    companySize: "10000 人以上",
    companyStage: "已上市 (NASDAQ: BILI)",
    companyFounded: "2009 年",
    companyWebsite: "bilibili.com",
    hrNote: "B站的技术团队非常有情怀，我们做的是真正影响几亿年轻人每天生活的产品。这个架构师岗位有很大的自主空间，期待有深度技术品味的朋友加入。",
  },
];

const HR_CANDIDATES: HRCandidate[] = [
  {
    id: "c-1",
    status: "积极求职中",
    matchPct: 92,
    targetRole: "产品经理 / 增长方向",
    salary: "25K–35K",
    prevCompany: "字节跳动",
    prevPosition: "高级运营",
    yearsExp: "2年",
    education: "复旦大学 · 本科 · 新闻传播",
    skills: ["用户增长", "数据分析", "A/B测试", "产品策略", "ROI优化"],
    statement: "擅长用数据驱动产品决策，曾主导增长实验使DAU提升23%，期待加入有产品温度的团队。",
  },
  {
    id: "c-2",
    status: "在职看机会",
    matchPct: 87,
    targetRole: "高级前端工程师",
    salary: "30K–45K",
    prevCompany: "阿里巴巴",
    prevPosition: "资深工程师",
    yearsExp: "5年",
    education: "浙江大学 · 本科 · 软件工程",
    skills: ["React", "TypeScript", "性能优化", "微前端", "WebGL"],
    statement: "对前端性能和用户体验有极致追求，主导过多个核心业务从0到1架构，代码质量高。",
  },
  {
    id: "c-3",
    status: "积极求职中",
    matchPct: 78,
    targetRole: "数据分析师 / BI方向",
    salary: "18K–28K",
    prevCompany: "小红书",
    prevPosition: "数据分析师",
    yearsExp: "3年",
    education: "上海交通大学 · 硕士 · 统计学",
    skills: ["SQL", "Python", "Tableau", "用户行为分析"],
    statement: "数据驱动型思维，熟悉电商与社区产品的核心指标体系，能将数据洞察转化为可执行策略。",
  },
];

const OLIVE = "#7A9A00";
const OLIVE_LIGHT = "#EEF4CC";
const OLIVE_DARK = "#3A4A00";
const BRAT = "#D2FF00";

interface HRJob {
  id: string;
  title: string;
  salary: string;
  headcount: number;
  status: "招募中" | "急招" | "暂停";
  jd: string;
}

const INITIAL_HR_JOBS: HRJob[] = [
  { id: "hrj-1", title: "产品经理/增长方向", salary: "25K–40K", headcount: 2, status: "招募中", jd: "负责用户增长产品线的核心迭代，推动 DAU 与留存的持续提升，具备 A/B 实验方法论及数据驱动产品决策能力。" },
  { id: "hrj-2", title: "高级全栈工程师", salary: "28K–45K", headcount: 1, status: "急招", jd: "主导核心业务全栈开发，需熟练掌握 React / Node.js 生态，具备高并发架构设计经验。" },
  { id: "hrj-3", title: "AI 产品经理", salary: "30K–50K", headcount: 1, status: "暂停", jd: "探索大模型在社区场景的应用落地，需具备 Agent/对话产品线 1年以上核心落地经验。" },
];

// ─── Match Analysis Panel ─────────────────────────────────────────────────────

function MatchAnalysisPanel({ job, onClose }: { job: Job; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<"match" | "job" | "compete">("match");

  const matchDimensions = [
    { label: "技能匹配", pct: 92, desc: "React / Node.js 完全契合" },
    { label: "经验年限", pct: 85, desc: "要求3年+，你有4年" },
    { label: "学历要求", pct: 100, desc: "本科及以上 ✓" },
    { label: "地理位置", pct: 78, desc: `单程 ${job.commute}，略高于偏好` },
  ];

  const jobDimensions = [
    { req: "3年+ 经验", met: true },
    { req: "本科及以上", met: true },
    { req: job.coreReqs[2] ?? "技术栈匹配", met: true },
    { req: "熟悉高并发场景", met: false },
  ];

  const competeDimensions = [
    { label: "简历完整度", val: "95%", note: "高于平均 82%", good: true },
    { label: "技能丰富度", val: "10项", note: "高于平均 6项", good: true },
    { label: "投递竞争度", val: "较高", note: "已有 34 人投递", good: false },
    { label: "HR 活跃度", val: "高", note: "今日活跃，回复率 91%", good: true },
  ];

  return (
    <div className="absolute inset-x-0 bottom-0 z-50 flex flex-col rounded-t-[24px] overflow-hidden shadow-2xl" style={{ background: "#FFFFFF", maxHeight: "78%" }}>
      {/* Handle */}
      <div className="w-10 h-1 bg-neutral-200 rounded-full mx-auto mt-3 mb-2 shrink-0" />

      {/* Header */}
      <div className="flex items-center justify-between px-5 pb-3 shrink-0">
        <div>
          <div className="text-[11px] font-medium" style={{ color: "#888780" }}>AI 匹配报告</div>
          <div className="text-[17px] font-bold mt-0.5 leading-tight" style={{ color: "#1A1A1A" }}>{job.title}</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-14 h-14 rounded-full flex items-center justify-center border-[3px]" style={{ borderColor: BRAT, background: "#F9FFD6" }}>
            <span className="text-[18px] font-black" style={{ color: "#1A1A1A" }}>90%</span>
          </div>
          <span className="text-[9px] mt-0.5 font-medium" style={{ color: "#888780" }}>综合匹配度</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex px-5 gap-1 shrink-0 border-b" style={{ borderColor: "#F0EDE6" }}>
        {([["match", "匹配度分析"], ["job", "岗位分析"], ["compete", "竞争力分析"]] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className="flex-1 py-2.5 text-[12px] font-semibold transition-all relative"
            style={activeTab === id ? { color: "#1A1A1A" } : { color: "#888780" }}
          >
            {label}
            {activeTab === id && <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full" style={{ background: BRAT }} />}
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3" style={{ scrollbarWidth: "none" }}>
        {activeTab === "match" && (
          <>
            {matchDimensions.map((d) => (
              <div key={d.label}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[12px] font-medium" style={{ color: "#1A1A1A" }}>{d.label}</span>
                  <span className="text-[12px] font-bold" style={{ color: "#1A1A1A" }}>{d.pct}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "#F0EDE6" }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${d.pct}%`, background: d.pct >= 90 ? BRAT : d.pct >= 70 ? OLIVE : "#E0DDD6" }} />
                </div>
                <div className="text-[10px] mt-1" style={{ color: "#888780" }}>{d.desc}</div>
              </div>
            ))}
            <div className="mt-2 p-3 rounded-xl border text-[11px] leading-relaxed" style={{ background: "#F9FFD6", borderColor: "#D2FF00", color: "#3A4A00" }}>
              <strong>AI 建议：</strong>你的技能栈与此岗位高度吻合，重点突出增长类项目经验，投递成功率更高。
            </div>
          </>
        )}
        {activeTab === "job" && (
          <>
            <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 text-[12px] text-neutral-700 leading-relaxed">
              <div className="font-semibold text-neutral-900 mb-1.5">{job.company}</div>
              {job.desc}
            </div>
            <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: "#888780" }}>核心要求匹配情况</div>
            {jobDimensions.map((item) => (
              <div key={item.req} className="flex items-center gap-3 py-2.5 border-b last:border-0" style={{ borderColor: "#F0EDE6" }}>
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: item.met ? "#D2FF00" : "#FEE2E2" }}>
                  {item.met
                    ? <Check className="w-3 h-3" style={{ color: "#1A1A1A" }} />
                    : <X className="w-3 h-3 text-red-500" />}
                </div>
                <span className="text-[12px]" style={{ color: item.met ? "#1A1A1A" : "#888780" }}>{item.req}</span>
                {!item.met && <span className="text-[10px] ml-auto font-medium" style={{ color: "#DC2626" }}>待提升</span>}
              </div>
            ))}
          </>
        )}
        {activeTab === "compete" && (
          <>
            <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: "#888780" }}>你的竞争力概况</div>
            {competeDimensions.map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2.5 border-b last:border-0" style={{ borderColor: "#F0EDE6" }}>
                <div>
                  <div className="text-[12px] font-medium" style={{ color: "#1A1A1A" }}>{item.label}</div>
                  <div className="text-[10px] mt-0.5" style={{ color: "#888780" }}>{item.note}</div>
                </div>
                <span className="text-[12px] font-bold" style={{ color: item.good ? OLIVE_DARK : "#888780" }}>{item.val}</span>
              </div>
            ))}
            <div className="p-3 rounded-xl border text-[11px] leading-relaxed" style={{ background: "#F9F7F2", borderColor: "#E0DDD6", color: "#555555" }}>
              <strong>竞争建议：</strong>投递竞争较激烈，建议尽快发出信号，同时完善作品集链接提升简历差异化。
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="shrink-0 px-5 py-4 border-t" style={{ borderColor: "#F0EDE6" }}>
        <button onClick={onClose} className="w-full py-3 rounded-[14px] font-bold text-sm" style={{ background: BRAT, color: "#1A1A1A" }}>
          关闭报告
        </button>
      </div>
    </div>
  );
}

// ─── Job Management Page ──────────────────────────────────────────────────────

function JobManagementPage({ jobs, onClose }: { jobs: HRJob[]; onClose: () => void }) {
  const [list, setList] = useState(jobs);
  const [editTarget, setEditTarget] = useState<HRJob | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [draft, setDraft] = useState<Partial<HRJob>>({});

  const statusColors: Record<HRJob["status"], { bg: string; text: string }> = {
    "招募中": { bg: OLIVE_LIGHT, text: OLIVE_DARK },
    "急招": { bg: "#FFF3CD", text: "#A07000" },
    "暂停": { bg: "#F3F3F3", text: "#888780" },
  };

  const openEdit = (job: HRJob) => { setEditTarget(job); setDraft({ ...job }); };
  const saveEdit = () => {
    if (!editTarget) return;
    setList((l) => l.map((j) => j.id === editTarget.id ? { ...j, ...draft } as HRJob : j));
    setEditTarget(null);
  };
  const deleteJob = (id: string) => setList((l) => l.filter((j) => j.id !== id));

  return (
    <div className="absolute inset-0 flex flex-col z-50" style={{ background: "#F6F3EE" }}>
      {/* Header */}
      <div className="px-5 pt-4 pb-3 bg-white border-b flex items-center justify-between shrink-0" style={{ borderColor: "#E0DDD6" }}>
        <button onClick={onClose} className="p-1.5 rounded-lg">
          <ChevronLeft className="w-5 h-5" style={{ color: "#1A1A1A" }} />
        </button>
        <h2 className="font-bold text-[16px]" style={{ color: "#1A1A1A" }}>管理岗位</h2>
        <button
          onClick={() => { setDraft({ title: "", salary: "", headcount: 1, status: "招募中", jd: "" }); setShowAdd(true); }}
          className="text-[13px] font-bold"
          style={{ color: OLIVE }}
        >
          + 发布
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ scrollbarWidth: "none" }}>
        {list.map((job) => {
          const sc = statusColors[job.status];
          return (
            <div key={job.id} className="bg-white rounded-2xl border p-4 shadow-sm" style={{ borderColor: "#E0DDD6" }}>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex-1">
                  <div className="font-bold text-[14px]" style={{ color: "#1A1A1A" }}>{job.title}</div>
                  <div className="text-[12px] mt-0.5" style={{ color: "#888780" }}>{job.salary} · 招募 {job.headcount} 人</div>
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0" style={{ background: sc.bg, color: sc.text }}>{job.status}</span>
              </div>
              <p className="text-[11px] leading-relaxed mb-3 line-clamp-2" style={{ color: "#888780" }}>{job.jd}</p>
              <div className="flex gap-2">
                <button onClick={() => openEdit(job)} className="flex-1 py-2 rounded-xl text-xs font-medium border" style={{ borderColor: "#E0DDD6", color: "#1A1A1A" }}>编辑</button>
                <button onClick={() => deleteJob(job.id)} className="py-2 px-4 rounded-xl text-xs font-medium border" style={{ borderColor: "#FECACA", color: "#DC2626", background: "#FEF2F2" }}>删除</button>
              </div>
            </div>
          );
        })}
        {list.length === 0 && (
          <div className="text-center pt-16">
            <BriefcaseBusiness className="w-10 h-10 mx-auto mb-3" style={{ color: "#E0DDD6" }} />
            <p className="text-sm" style={{ color: "#888780" }}>暂无在招岗位</p>
          </div>
        )}
      </div>

      {/* Edit / Add Sheet */}
      {(editTarget || showAdd) && (
        <>
          <div className="absolute inset-0 bg-black/40 z-10" onClick={() => { setEditTarget(null); setShowAdd(false); }} />
          <div className="absolute bottom-0 inset-x-0 z-20 rounded-t-[24px] px-5 pt-4 pb-8 space-y-3" style={{ background: "#FFFFFF" }}>
            <div className="w-10 h-1 bg-neutral-200 rounded-full mx-auto mb-4" />
            <h3 className="font-bold text-[16px]" style={{ color: "#1A1A1A" }}>{showAdd ? "发布新岗位" : "编辑岗位"}</h3>
            <div>
              <label className="text-[11px] font-semibold block mb-1" style={{ color: "#888780" }}>岗位名称</label>
              <input
                value={draft.title ?? ""}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                className="w-full h-10 px-3 rounded-xl border text-[13px] focus:outline-none"
                style={{ borderColor: "#E0DDD6", background: "#FAFAF8" }}
                placeholder="e.g. 高级产品经理"
              />
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-[11px] font-semibold block mb-1" style={{ color: "#888780" }}>薪资范围</label>
                <input
                  value={draft.salary ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, salary: e.target.value }))}
                  className="w-full h-10 px-3 rounded-xl border text-[13px] focus:outline-none"
                  style={{ borderColor: "#E0DDD6", background: "#FAFAF8" }}
                  placeholder="25K–40K"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold block mb-1" style={{ color: "#888780" }}>招募人数</label>
                <input
                  type="number" min={1} max={99}
                  value={draft.headcount ?? 1}
                  onChange={(e) => setDraft((d) => ({ ...d, headcount: Number(e.target.value) }))}
                  className="w-20 h-10 px-3 rounded-xl border text-[13px] focus:outline-none"
                  style={{ borderColor: "#E0DDD6", background: "#FAFAF8" }}
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-semibold block mb-1" style={{ color: "#888780" }}>JD 简介</label>
              <textarea
                value={draft.jd ?? ""}
                onChange={(e) => setDraft((d) => ({ ...d, jd: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 rounded-xl border text-[13px] focus:outline-none resize-none"
                style={{ borderColor: "#E0DDD6", background: "#FAFAF8" }}
                placeholder="简要描述岗位职责与要求..."
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button onClick={() => { setEditTarget(null); setShowAdd(false); }} className="flex-1 py-3 rounded-xl border text-sm font-medium" style={{ borderColor: "#E0DDD6", color: "#1A1A1A" }}>取消</button>
              <button
                onClick={() => {
                  if (showAdd) {
                    setList((l) => [...l, { id: `hrj-${Date.now()}`, title: draft.title ?? "新岗位", salary: draft.salary ?? "面议", headcount: draft.headcount ?? 1, status: "招募中", jd: draft.jd ?? "" }]);
                    setShowAdd(false);
                  } else {
                    saveEdit();
                  }
                }}
                className="flex-[2] py-3 rounded-xl text-sm font-bold"
                style={{ background: OLIVE, color: "#FFFFFF" }}
              >
                保存
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Onboarding Screen ────────────────────────────────────────────────────────

function OnboardingScreen({ onSelect }: { onSelect: (mode: "candidate" | "hr") => void }) {
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: "#F6F3EE" }}>
      <div className="flex-1 flex flex-col px-6 pt-20">
        <h1 className="text-[24px] text-center font-bold" style={{ color: "#1A1A1A" }}>选择你的身份</h1>
        <p className="text-[13px] text-center mt-2" style={{ color: "#888780" }}>同一账号随时可切换</p>

        <div className="mt-10 space-y-4">
          {/* 求职者 */}
          <button
            onClick={() => onSelect("candidate")}
            className="w-full text-left p-6 rounded-[20px] border-[1.5px] flex flex-col relative transition-all hover:border-[#1A1A1A] hover:scale-[1.01]"
            style={{ background: "#FFFFFF", borderColor: "#E0DDD6" }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ background: BRAT }}>
              <User className="w-5 h-5" style={{ color: "#1A1A1A" }} />
            </div>
            <div className="text-[17px] font-bold" style={{ color: "#1A1A1A" }}>我在找工作</div>
            <div className="text-[13px] mt-1.5 leading-relaxed" style={{ color: "#888780" }}>发现适合我的机会，像刷动态一样找工作</div>
            <ChevronRight className="absolute right-5 bottom-6 w-4 h-4" style={{ color: "#1A1A1A" }} />
          </button>

          {/* 招聘方 */}
          <button
            onClick={() => onSelect("hr")}
            className="w-full text-left p-6 rounded-[20px] border-[1.5px] flex flex-col relative transition-all hover:border-[#1A1A1A] hover:scale-[1.01]"
            style={{ background: "#FFFFFF", borderColor: "#E0DDD6" }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3" style={{ background: OLIVE_LIGHT }}>
              <Building className="w-5 h-5" style={{ color: OLIVE_DARK }} />
            </div>
            <div className="text-[17px] font-bold" style={{ color: "#1A1A1A" }}>我在招人</div>
            <div className="text-[13px] mt-1.5 leading-relaxed" style={{ color: "#888780" }}>快速发现匹配的候选人，告别简历堆</div>
            <ChevronRight className="absolute right-5 bottom-6 w-4 h-4" style={{ color: "#1A1A1A" }} />
          </button>
        </div>
      </div>

      <div className="pb-12 px-6 text-center">
        <p className="text-[11px]" style={{ color: "#888780" }}>即合招聘 · 滑到即合</p>
      </div>
    </div>
  );
}

// ─── Mode Switch Confirmation Modal ──────────────────────────────────────────

function SwitchModeModal({
  targetMode,
  onConfirm,
  onCancel,
}: {
  targetMode: "candidate" | "hr";
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const toHR = targetMode === "hr";
  return (
    <div className="absolute inset-0 z-[70] flex items-center justify-center px-8" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="w-full rounded-[20px] p-6" style={{ background: "#FFFFFF" }}>
        <h3 className="text-[16px] font-bold" style={{ color: "#1A1A1A" }}>
          {toHR ? "切换至招聘方视角" : "切换至求职者视角"}
        </h3>
        <p className="text-[13px] mt-2 leading-relaxed" style={{ color: "#888780" }}>
          {toHR
            ? "求职相关数据将暂时隐藏，切换回来时恢复"
            : "招聘相关数据将暂时隐藏，切换回来时恢复"}
        </p>
        <div className="mt-5 space-y-2.5">
          <button
            onClick={onConfirm}
            className="w-full h-12 rounded-xl text-white font-bold text-[15px] flex items-center justify-center"
            style={{ background: toHR ? OLIVE : "#1A1A1A" }}
          >
            确认切换
          </button>
          <button
            onClick={onCancel}
            className="w-full h-12 rounded-xl font-medium text-[15px] border"
            style={{ background: "#FFFFFF", borderColor: "#E0DDD6", color: "#1A1A1A" }}
          >
            取消
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── HR Swipe Card ────────────────────────────────────────────────────────────

function HRSwipeCard({
  candidate,
  zIndex,
  stackIndex,
  onSwipe,
  onTap,
}: {
  candidate: HRCandidate;
  zIndex: number;
  stackIndex: number;
  onSwipe: (a: "pass" | "interested") => void;
  onTap: (c: HRCandidate) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0), startY = useRef(0);
  const moveX = useRef(0);
  const dragging = useRef(false), dragMoved = useRef(false);
  const [ov, setOv] = useState({ pass: 0, interested: 0 });
  const [starred, setStarred] = useState(false);

  const baseTransform = stackIndex > 0
    ? `scale(${1 - stackIndex * 0.04}) translateY(${stackIndex * 12}px)`
    : "scale(1) translateY(0)";

  const fireSwipe = useCallback((action: "pass" | "interested") => {
    const card = cardRef.current!;
    card.style.transition = "transform 0.3s ease, opacity 0.3s ease";
    card.style.transform = action === "pass"
      ? "translate(-500px,60px) rotate(-30deg)"
      : "translate(500px,60px) rotate(30deg)";
    card.style.opacity = "0";
    setTimeout(() => onSwipe(action), 280);
  }, [onSwipe]);

  const onDown = useCallback((e: React.PointerEvent) => {
    if (stackIndex !== 0) return;
    dragging.current = true; dragMoved.current = false;
    startX.current = e.clientX; startY.current = e.clientY;
    moveX.current = 0;
    cardRef.current!.style.transition = "none";
    cardRef.current!.setPointerCapture(e.pointerId);
  }, [stackIndex]);

  const onMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    const mx = e.clientX - startX.current;
    moveX.current = mx;
    if (Math.abs(mx) > 4) dragMoved.current = true;
    cardRef.current!.style.transform = `translate(${mx}px,${(e.clientY - startY.current) * 0.3}px) rotate(${mx / 18}deg)`;
    if (mx > 0) setOv({ pass: 0, interested: Math.min(mx / 100, 1) });
    else if (mx < 0) setOv({ pass: Math.min(Math.abs(mx) / 100, 1), interested: 0 });
    else setOv({ pass: 0, interested: 0 });
  }, []);

  const onUp = useCallback(() => {
    if (!dragging.current) return;
    dragging.current = false;
    const mx = moveX.current, th = 90;
    cardRef.current!.style.transition = "transform 0.25s cubic-bezier(0.175,0.885,0.32,1.275),opacity 0.25s";
    if (mx > th) {
      cardRef.current!.style.transform = "translate(500px,60px) rotate(30deg)";
      cardRef.current!.style.opacity = "0";
      setTimeout(() => onSwipe("interested"), 220);
    } else if (mx < -th) {
      cardRef.current!.style.transform = "translate(-500px,60px) rotate(-30deg)";
      cardRef.current!.style.opacity = "0";
      setTimeout(() => onSwipe("pass"), 220);
    } else {
      cardRef.current!.style.transform = baseTransform;
      setOv({ pass: 0, interested: 0 });
    }
    moveX.current = 0;
  }, [baseTransform, onSwipe]);

  return (
    <div
      ref={cardRef}
      onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
      onClick={() => { if (!dragMoved.current && stackIndex === 0) onTap(candidate); }}
      style={{ zIndex, transform: baseTransform, opacity: 1 - stackIndex * 0.2, touchAction: "none", border: "0.5px solid #E0DDD6", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", background: "#FFFFFF" }}
      className="absolute inset-0 rounded-[20px] overflow-hidden flex flex-col cursor-grab active:cursor-grabbing select-none"
    >
      {/* Swipe overlays */}
      <div style={{ opacity: ov.pass, background: "rgba(220,38,38,0.12)" }} className="absolute inset-0 z-20 rounded-[20px] pointer-events-none" />
      <div style={{ opacity: ov.interested, background: `${OLIVE}20` }} className="absolute inset-0 z-20 rounded-[20px] pointer-events-none" />

      {/* Swipe labels */}
      {ov.interested > 0.25 && (
        <div className="absolute top-5 left-4 z-30 rotate-[-22deg] border-[2.5px] rounded-xl px-3 py-1" style={{ borderColor: OLIVE, background: "rgba(0,0,0,0.55)" }}>
          <span className="font-black text-base tracking-widest" style={{ color: OLIVE }}>感兴趣!</span>
        </div>
      )}
      {ov.pass > 0.25 && (
        <div className="absolute top-5 right-4 z-30 rotate-[22deg] border-[2.5px] rounded-xl px-3 py-1" style={{ borderColor: "#DC2626", background: "rgba(0,0,0,0.55)" }}>
          <span className="font-black text-base tracking-widest text-red-400">跳过</span>
        </div>
      )}

      {/* Card top band (cream, replaces photo) */}
      <div className="h-[56px] px-4 flex items-center justify-between shrink-0" style={{ background: "#F6F3EE" }}>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px]" style={{ background: "#FFFFFF", borderColor: "#E0DDD6", color: "#1A1A1A" }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: OLIVE }} />
          {candidate.status}
        </div>
        <div className="px-2.5 py-1 rounded-full text-[11px] font-bold" style={{ background: OLIVE, color: "#FFFFFF" }}>
          {candidate.matchPct}% 匹配
        </div>
      </div>

      {/* Card body */}
      <div className="flex-1 px-4 pt-3 pb-1 flex flex-col gap-2 overflow-hidden">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[18px] font-bold leading-tight flex-1" style={{ color: "#1A1A1A" }}>{candidate.targetRole}</h3>
          <span className="text-[16px] font-bold shrink-0 mt-0.5" style={{ color: "#1A1A1A" }}>{candidate.salary}</span>
        </div>

        <p className="text-[13px]" style={{ color: "#555555" }}>
          {candidate.prevCompany} · {candidate.prevPosition}
          <span className="ml-1 text-[13px]" style={{ color: "#888780" }}>· {candidate.yearsExp}</span>
        </p>

        <p className="text-[12px]" style={{ color: "#888780" }}>{candidate.education}</p>

        <div className="flex flex-wrap gap-1.5">
          {candidate.skills.slice(0, 5).map((s) => (
            <span key={s} className="px-2 py-1 rounded-[6px] text-[10px] font-medium" style={{ background: OLIVE_LIGHT, color: OLIVE_DARK }}>
              {s}
            </span>
          ))}
        </div>

        <p className="text-[12px] italic leading-relaxed px-2.5 py-2 rounded-lg line-clamp-2" style={{ color: "#888780", background: "#F9F7F2" }}>
          "{candidate.statement}"
        </p>
      </div>

      {/* Action buttons */}
      <div className="shrink-0 px-4 pb-4 pt-2 border-t" style={{ borderColor: "#F0EDE6" }}>
        <div className="flex gap-2 items-center">
          <button
            onClick={(e) => { e.stopPropagation(); fireSwipe("pass"); }}
            className="flex-[2] py-2.5 rounded-xl flex items-center justify-center gap-1.5 font-medium text-sm border transition-all active:scale-95"
            style={{ background: "#FFFFFF", borderColor: "#E0DDD6", color: "#1A1A1A" }}
          >
            <X className="w-4 h-4" /> 跳过
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setStarred((s) => !s); }}
            className="w-11 h-11 rounded-xl flex items-center justify-center border shrink-0 transition-all active:scale-90"
            style={starred
              ? { background: "#FFFBEA", borderColor: "#F59E0B", color: "#F59E0B" }
              : { background: "#FFFFFF", borderColor: "#E0DDD6", color: "#888780" }}
          >
            <Star className={`w-4 h-4 transition-all ${starred ? "fill-current" : ""}`} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); fireSwipe("interested"); }}
            className="flex-[3] py-2.5 rounded-xl flex items-center justify-center gap-1.5 font-bold text-sm transition-all active:scale-95"
            style={{ background: OLIVE, color: "#FFFFFF" }}
          >
            <Check className="w-4 h-4" /> 感兴趣
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Candidate Swipe Card ─────────────────────────────────────────────────────

function SwipeCard({
  job, zIndex, stackIndex, onSwipe, onTap, onMatchTap,
}: {
  job: Job; zIndex: number; stackIndex: number;
  onSwipe: (a: "pass" | "save" | "interested") => void;
  onTap: (j: Job) => void;
  onMatchTap: (j: Job) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0), startY = useRef(0);
  const moveX = useRef(0), moveY = useRef(0);
  const dragging = useRef(false), dragMoved = useRef(false);

  const [ov, setOv] = useState({ pass: 0, interested: 0, save: 0 });

  const baseTransform = stackIndex > 0
    ? `scale(${1 - stackIndex * 0.04}) translateY(${stackIndex * 12}px)`
    : "scale(1) translateY(0)";

  const fireSwipe = useCallback((action: "pass" | "save" | "interested") => {
    const card = cardRef.current!;
    card.style.transition = "transform 0.3s ease, opacity 0.3s ease";
    if (action === "pass") card.style.transform = "translate(-500px,60px) rotate(-30deg)";
    else if (action === "interested") card.style.transform = "translate(500px,60px) rotate(30deg)";
    else card.style.transform = "translateY(-600px)";
    card.style.opacity = "0";
    setTimeout(() => onSwipe(action), 280);
  }, [onSwipe]);

  const onDown = useCallback((e: React.PointerEvent) => {
    if (stackIndex !== 0) return;
    dragging.current = true; dragMoved.current = false;
    startX.current = e.clientX; startY.current = e.clientY;
    moveX.current = 0; moveY.current = 0;
    cardRef.current!.style.transition = "none";
    cardRef.current!.setPointerCapture(e.pointerId);
  }, [stackIndex]);

  const onMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return;
    const mx = e.clientX - startX.current, my = e.clientY - startY.current;
    moveX.current = mx; moveY.current = my;
    if (Math.abs(mx) > 4 || Math.abs(my) > 4) dragMoved.current = true;
    cardRef.current!.style.transform = `translate(${mx}px,${my}px) rotate(${mx / 18}deg)`;
    if (my < -40 && Math.abs(mx) < Math.abs(my))
      setOv({ pass: 0, interested: 0, save: Math.min(Math.abs(my) / 100, 1) });
    else if (mx > 0) setOv({ pass: 0, interested: Math.min(mx / 100, 1), save: 0 });
    else if (mx < 0) setOv({ pass: Math.min(Math.abs(mx) / 100, 1), interested: 0, save: 0 });
    else setOv({ pass: 0, interested: 0, save: 0 });
  }, []);

  const onUp = useCallback(() => {
    if (!dragging.current) return;
    dragging.current = false;
    const mx = moveX.current, my = moveY.current, th = 90;
    cardRef.current!.style.transition = "transform 0.25s cubic-bezier(0.175,0.885,0.32,1.275),opacity 0.25s";
    if (my < -th && Math.abs(mx) < Math.abs(my)) {
      cardRef.current!.style.transform = "translateY(-600px)";
      cardRef.current!.style.opacity = "0";
      setTimeout(() => onSwipe("save"), 220);
    } else if (mx > th) {
      cardRef.current!.style.transform = "translate(500px,60px) rotate(30deg)";
      cardRef.current!.style.opacity = "0";
      setTimeout(() => onSwipe("interested"), 220);
    } else if (mx < -th) {
      cardRef.current!.style.transform = "translate(-500px,60px) rotate(-30deg)";
      cardRef.current!.style.opacity = "0";
      setTimeout(() => onSwipe("pass"), 220);
    } else {
      cardRef.current!.style.transform = baseTransform;
      setOv({ pass: 0, interested: 0, save: 0 });
    }
    moveX.current = 0; moveY.current = 0;
  }, [baseTransform, onSwipe]);

  return (
    <div
      ref={cardRef}
      onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
      onClick={() => { if (!dragMoved.current && stackIndex === 0) onTap(job); }}
      style={{ zIndex, transform: baseTransform, opacity: 1 - stackIndex * 0.2, touchAction: "none" }}
      className="absolute inset-0 rounded-2xl border border-neutral-200/60 shadow-lg overflow-hidden flex flex-col bg-white cursor-grab active:cursor-grabbing select-none"
    >
      <div style={{ opacity: ov.pass }} className="absolute inset-0 z-20 rounded-2xl bg-rose-500/20 pointer-events-none" />
      <div style={{ opacity: ov.interested, background: "rgba(210,255,0,0.25)" }} className="absolute inset-0 z-20 rounded-2xl pointer-events-none" />
      <div style={{ opacity: ov.save }} className="absolute inset-0 z-20 rounded-2xl bg-amber-400/20 pointer-events-none" />

      {ov.interested > 0.25 && (
        <div className="absolute top-5 left-4 z-30 rotate-[-22deg] border-[3px] border-[#D2FF00] rounded-xl px-3 py-1 bg-black/60 backdrop-blur-sm">
          <span className="font-black text-lg tracking-widest" style={{ color: "#D2FF00" }}>投递!</span>
        </div>
      )}
      {ov.pass > 0.25 && (
        <div className="absolute top-5 right-4 z-30 rotate-[22deg] border-[3px] border-rose-400 rounded-xl px-3 py-1 bg-black/60 backdrop-blur-sm">
          <span className="font-black text-lg tracking-widest text-rose-400">跳过</span>
        </div>
      )}
      {ov.save > 0.25 && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-30 border-[3px] border-amber-400 rounded-xl px-3 py-1 bg-black/60 backdrop-blur-sm">
          <span className="font-black text-lg tracking-widest text-amber-400">收藏!</span>
        </div>
      )}

      <div className="h-[38%] relative shrink-0 bg-neutral-900 overflow-hidden">
        <img src={job.image} alt={job.company} className="w-full h-full object-cover opacity-90" draggable={false} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <div className="text-white text-[11px] font-extrabold bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 inline-flex items-center gap-1 mb-1">
              <Building className="w-3 h-3 shrink-0" /> {job.company}
            </div>
            <div className="text-white/75 text-[10px] font-medium flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5" /> {job.location}
            </div>
          </div>
          <span
            className="text-black text-[11px] font-black px-2.5 py-1.5 rounded-lg shadow flex items-center gap-1 shrink-0 cursor-pointer active:scale-95 transition-transform"
            style={{ background: "#D2FF00" }}
            onClick={(e) => { e.stopPropagation(); onMatchTap(job); }}
          >
            <Zap className="w-3 h-3 fill-current" /> 90%+ ›
          </span>
        </div>
      </div>

      <div className="flex-1 px-4 pt-3 pb-1 flex flex-col gap-2 overflow-hidden">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[17px] font-extrabold text-neutral-900 leading-tight flex-1 line-clamp-2">{job.title}</h3>
          <span className="text-[15px] font-black text-neutral-900 shrink-0 mt-0.5">{job.salary}</span>
        </div>

        <div className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg self-start border"
          style={{ background: "rgba(210,255,0,0.18)", borderColor: "rgba(210,255,0,0.45)", color: "#111" }}>
          🚇 单程通勤 {job.commute}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {job.coreReqs.map((r) => (
            <span key={r} className="px-2 py-1 bg-neutral-900 text-white text-[10px] font-bold rounded-lg">
              {r}
            </span>
          ))}
        </div>

        <p className="text-[11px] text-neutral-500 bg-neutral-50 px-3 py-2 rounded-xl border border-neutral-100 leading-relaxed line-clamp-2">
          <span className="font-semibold text-neutral-700">职位：</span>{job.desc}
        </p>
      </div>

      <div className="shrink-0 px-4 pb-4 pt-2">
        <div className="flex justify-center items-center gap-5">
          <button
            onClick={(e) => { e.stopPropagation(); fireSwipe("pass"); }}
            className="w-12 h-12 rounded-full bg-white border-2 border-rose-100 shadow-md flex items-center justify-center hover:border-rose-300 hover:scale-110 active:scale-95 transition-all"
          >
            <X className="w-5 h-5 text-rose-500" strokeWidth={2.5} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); fireSwipe("save"); }}
            className="w-10 h-10 rounded-full bg-white border-2 border-amber-100 shadow-md flex items-center justify-center hover:border-amber-300 hover:scale-110 active:scale-95 transition-all"
          >
            <Bookmark className="w-4 h-4 text-amber-500" strokeWidth={2.5} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); fireSwipe("interested"); }}
            className="w-12 h-12 rounded-full bg-black border-2 border-neutral-900 shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
          >
            <Zap className="w-5 h-5 fill-current" style={{ color: "#D2FF00" }} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Resume Page ──────────────────────────────────────────────────────────────

function ResumePage({ onClose }: { onClose: () => void }) {
  const skills = ["React", "TypeScript", "Node.js", "Next.js", "PostgreSQL", "Docker", "GraphQL", "TailwindCSS", "Python", "AWS"];
  const certs = [
    { name: "AWS Solutions Architect – Associate", issuer: "Amazon Web Services", year: "2023" },
    { name: "Google Cloud Professional Developer", issuer: "Google", year: "2022" },
    { name: "CET-6 英语六级 (584分)", issuer: "教育部", year: "2019" },
  ];
  const experience = [
    {
      company: "字节跳动 (ByteDance)", role: "高级前端工程师", period: "2022.03 – 至今", logo: "🎵",
      bullets: [
        "主导抖音 Web 端直播核心重构，DAU 提升 18%，首屏 FCP 优化至 1.2s",
        "设计并落地跨端组件库，覆盖 6 条业务线，复用率达 73%",
        "带领 5 人小组完成低代码搭建平台 MVP，交付周期缩短 40%",
      ],
    },
    {
      company: "滴滴出行 (DiDi)", role: "前端工程师", period: "2020.07 – 2022.02", logo: "🚖",
      bullets: [
        "参与地图渲染引擎优化，WebGL 绘制帧率从 24fps 提升至 60fps",
        "独立完成乘客端订单流全链路改版，转化率提升 11%",
      ],
    },
  ];

  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: "#F6F3EE" }}>
      <div className="px-5 pt-4 pb-3 bg-white border-b border-neutral-200 flex items-center justify-between shrink-0">
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-neutral-100 transition-colors">
          <ChevronLeft className="w-5 h-5 text-neutral-700" />
        </button>
        <h2 className="font-black text-base text-neutral-900">我的电子简历</h2>
        <button className="p-1.5 rounded-lg hover:bg-neutral-100 transition-colors">
          <Edit3 className="w-4 h-4 text-neutral-500" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        <div className="px-4 pb-8 space-y-3 pt-4">
          <section className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 ring-2 ring-[#D2FF00]">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60" className="w-full h-full object-cover" alt="" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-black text-lg text-neutral-900">李华</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-black" style={{ background: "#D2FF00" }}>积极求职中</span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">高级前端 / 全栈工程师 · 4年经验</p>
                <div className="flex gap-3 mt-2 flex-wrap">
                  <span className="flex items-center gap-1 text-[11px] text-neutral-600"><Phone className="w-3 h-3" /> 138 **** 8888</span>
                  <span className="flex items-center gap-1 text-[11px] text-neutral-600"><Mail className="w-3 h-3" /> lihua@dev.com</span>
                  <span className="flex items-center gap-1 text-[11px] text-neutral-600"><Globe className="w-3 h-3" /> github.com/lihua</span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[["上海", "📍 城市"], ["25K–35K", "💰 期望薪资"], ["Hybrid", "🏢 工作方式"]].map(([v, l]) => (
                <div key={l} className="bg-neutral-50 rounded-xl py-2.5 border border-neutral-100">
                  <div className="text-xs font-black text-neutral-900">{v}</div>
                  <div className="text-[9px] text-neutral-400 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm">
            <ResumeSection icon={<Star className="w-3.5 h-3.5" />} label="个人评价" />
            <p className="text-sm text-neutral-700 leading-relaxed mt-3">
              具备扎实全栈工程能力的前端架构师，对 React 生态与 Web 性能优化有深入实践。曾主导多条核心业务链路的从0到1建设，擅长技术方案设计与跨职能协作，对 AI 辅助开发和低代码方向有浓厚探索欲。
            </p>
          </section>

          <section className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm">
            <ResumeSection icon={<Code2 className="w-3.5 h-3.5" />} label="技能 & 证书" />
            <div className="flex flex-wrap gap-1.5 mt-3 mb-4">
              {skills.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-neutral-900 text-white">{s}</span>
              ))}
            </div>
            <div className="space-y-2">
              {certs.map((c) => (
                <div key={c.name} className="flex items-start gap-3 p-2.5 bg-neutral-50 rounded-xl border border-neutral-100">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "#D2FF00" }}>
                    <Award className="w-4 h-4 text-black" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-neutral-900">{c.name}</div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">{c.issuer} · {c.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm">
            <ResumeSection icon={<GraduationCap className="w-3.5 h-3.5" />} label="教育背景" />
            <div className="mt-3 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" style={{ color: "#D2FF00" }} />
              </div>
              <div>
                <div className="font-bold text-sm text-neutral-900">上海交通大学</div>
                <div className="text-xs text-neutral-500 mt-0.5">计算机科学与技术 · 学士</div>
                <div className="flex gap-2 mt-1">
                  <span className="text-[10px] text-neutral-400">2016 – 2020</span>
                  <span className="text-[10px] font-semibold text-neutral-700 bg-neutral-100 px-1.5 py-0.5 rounded">GPA 3.8 / 4.0</span>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm">
            <ResumeSection icon={<BriefcaseBusiness className="w-3.5 h-3.5" />} label="工作 & 项目经历" />
            <div className="mt-3 space-y-4">
              {experience.map((exp, i) => (
                <div key={exp.company} className={i > 0 ? "pt-4 border-t border-neutral-100" : ""}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-xl shrink-0">{exp.logo}</div>
                    <div>
                      <div className="font-bold text-sm text-neutral-900">{exp.company}</div>
                      <div className="text-[11px] text-neutral-500">{exp.role} · {exp.period}</div>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-neutral-600 leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-neutral-400 mt-1.5 shrink-0" />{b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-white rounded-2xl p-4 border border-neutral-200/60 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-neutral-700">简历完善度</span>
              <span className="text-xs font-black text-neutral-900">95%</span>
            </div>
            <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: "95%", background: "#D2FF00" }} />
            </div>
            <p className="text-[10px] text-neutral-400 mt-2">建议补充：项目作品集链接</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResumeSection({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-6 h-6 rounded-md bg-neutral-900 flex items-center justify-center text-white">{icon}</span>
      <span className="text-xs font-black text-neutral-500 uppercase tracking-wider">{label}</span>
    </div>
  );
}

// ─── Chip Button ──────────────────────────────────────────────────────────────

function ChipBtn({ label, defaultActive }: { label: string; defaultActive?: boolean }) {
  const [on, setOn] = useState(defaultActive ?? false);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all shrink-0 ${on ? "bg-black text-white border-black" : "bg-neutral-100 text-neutral-600 border-neutral-200"}`}
    >
      {label}
    </button>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>("onboarding");
  const [switchModalTarget, setSwitchModalTarget] = useState<"candidate" | "hr" | null>(null);

  // Candidate state
  const [tab, setTab] = useState<TabId>("feed");
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [matchPopup, setMatchPopup] = useState(false);
  const [matchCount, setMatchCount] = useState(2);

  // Feed filters
  const [filterMode, setFilterMode] = useState<"nearby" | "industry" | "score">("nearby");
  const [commuteExpanded, setCommuteExpanded] = useState(false);
  const [selectedAddr, setSelectedAddr] = useState("漕河泾");
  const [showAddress, setShowAddress] = useState(false);
  const [addrInput, setAddrInput] = useState("");
  const [commuteTime, setCommuteTime] = useState(45);
  const [transport, setTransport] = useState<TransportMode>("subway");
  const [showAdvFilter, setShowAdvFilter] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [advFilterCount, setAdvFilterCount] = useState(3);

  // Detail
  const [detailJob, setDetailJob] = useState<Job | null>(null);

  // Saved
  const [savedSubTab, setSavedSubTab] = useState<"job" | "company">("job");
  const [savedSort, setSavedSort] = useState("最新收藏");

  // Match
  const [matchSubTab, setMatchSubTab] = useState<"hr" | "active" | "pending">("hr");
  const [hrRevealed, setHrRevealed] = useState(false);
  const [hrRevealing, setHrRevealing] = useState(false);

  // Chat
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSession, setChatSession] = useState("");
  const [chatMsgs, setChatMsgs] = useState<{ from: "me" | "hr"; text: string }[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showInterviewSheet, setShowInterviewSheet] = useState(false);
  const [showCandidateContactSheet, setShowCandidateContactSheet] = useState(false);
  const [hrShowInterviewSheet, setHrShowInterviewSheet] = useState(false);
  const [hrViewResume, setHrViewResume] = useState(false);

  // Profile
  const [showResume, setShowResume] = useState(false);

  // HR mode state
  const [hrTab, setHrTab] = useState<HRTabId>("discover");
  const [hrCandidates, setHrCandidates] = useState<HRCandidate[]>(HR_CANDIDATES);
  const [hrSaved, setHrSaved] = useState<HRCandidate[]>([]);
  const [hrFilterDot, setHrFilterDot] = useState(true);
  const [hrContactSheet, setHrContactSheet] = useState(false);
  const [hrAttachMenu, setHrAttachMenu] = useState(false);
  const [hrCurrentJobId, setHrCurrentJobId] = useState<string>(INITIAL_HR_JOBS[0].id);
  const [showJobManagement, setShowJobManagement] = useState(false);

  // Candidate match analysis
  const [matchAnalysisJob, setMatchAnalysisJob] = useState<Job | null>(null);

  const [time, setTime] = useState(() => {
    const n = new Date();
    return `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`;
  });
  useEffect(() => {
    const iv = setInterval(() => {
      const n = new Date();
      setTime(`${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`);
    }, 60000);
    return () => clearInterval(iv);
  }, []);

  const handleSwipe = useCallback((action: "pass" | "save" | "interested", job: Job) => {
    if (action === "save") setSavedJobs((p) => p.some((j) => j.id === job.id) ? p : [job, ...p]);
    if (action === "interested" && (job.id === "job-1" || Math.random() > 0.6))
      setTimeout(() => { setMatchPopup(true); setMatchCount((c) => c + 1); }, 300);
    setJobs((p) => p.filter((j) => j.id !== job.id));
  }, []);

  const handleHRSwipe = useCallback((action: "pass" | "interested", candidate: HRCandidate) => {
    if (action === "interested") setHrSaved((p) => [candidate, ...p]);
    setHrCandidates((p) => p.filter((c) => c.id !== candidate.id));
  }, []);

  const openChat = (s: string) => { setChatSession(s); setChatOpen(true); };
  const sendChat = () => {
    if (!chatInput.trim()) return;
    setChatMsgs((m) => [...m, { from: "me", text: chatInput }]);
    setChatInput("");
    setTimeout(() => setChatMsgs((m) => [...m, { from: "hr", text: "收到，我这就去系统确认时间！" }]), 900);
  };

  const handleModeSwitch = (target: "candidate" | "hr") => {
    if (target === appMode) return;
    setSwitchModalTarget(target);
  };

  const confirmSwitch = () => {
    if (switchModalTarget) {
      setAppMode(switchModalTarget);
      setSwitchModalTarget(null);
    }
  };

  const tabs = [
    { id: "feed" as TabId, label: "发现", icon: <Sparkles className="w-5 h-5" /> },
    { id: "saved" as TabId, label: "收藏", icon: <Bookmark className="w-5 h-5" /> },
    { id: "match" as TabId, label: "感兴趣", icon: <ArrowLeftRight className="w-5 h-5" /> },
    { id: "chat" as TabId, label: "消息", icon: <MessageSquare className="w-5 h-5" /> },
    { id: "profile" as TabId, label: "我的", icon: <User className="w-5 h-5" /> },
  ];

  const hrTabs = [
    { id: "discover" as HRTabId, label: "发现", icon: <Sparkles className="w-5 h-5" /> },
    { id: "talent" as HRTabId, label: "人才库", icon: <Bookmark className="w-5 h-5" /> },
    { id: "intent" as HRTabId, label: "意向", icon: <ArrowLeftRight className="w-5 h-5" /> },
    { id: "messages" as HRTabId, label: "消息", icon: <MessageSquare className="w-5 h-5" /> },
    { id: "me" as HRTabId, label: "我", icon: <User className="w-5 h-5" /> },
  ];

  const transports: { id: TransportMode; icon: React.ReactNode; label: string }[] = [
    { id: "subway", icon: <Train className="w-3.5 h-3.5" />, label: "地铁" },
    { id: "bus", icon: <Bus className="w-3.5 h-3.5" />, label: "公交" },
    { id: "walk", icon: <Footprints className="w-3.5 h-3.5" />, label: "步行" },
    { id: "bike", icon: <Bike className="w-3.5 h-3.5" />, label: "骑行" },
    { id: "drive", icon: <Car className="w-3.5 h-3.5" />, label: "驾车" },
  ];

  const sortOptions = ["最新收藏", "活跃度", "距离由近到远", "距离由远到近"];

  // ─── Mode Switcher Pill (shared between candidate and HR profile) ──────────
  function ModeSwitcherPill() {
    const isCandidate = appMode === "candidate";
    return (
      <div className="flex items-center justify-center mb-4">
        <div className="flex items-center p-[3px] rounded-[17px]" style={{ background: "#F0EDE6", width: 160, height: 34 }}>
          <button
            onClick={() => handleModeSwitch("candidate")}
            className="flex-1 h-full rounded-[14px] text-xs font-bold transition-all"
            style={isCandidate
              ? { background: "#FFFFFF", color: "#1A1A1A", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }
              : { color: "#888780", fontWeight: 400 }}
          >
            求职者
          </button>
          <button
            onClick={() => handleModeSwitch("hr")}
            className="flex-1 h-full rounded-[14px] text-xs font-bold transition-all"
            style={!isCandidate
              ? { background: OLIVE_LIGHT, color: OLIVE_DARK, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }
              : { color: "#888780", fontWeight: 400 }}
          >
            招聘方
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen p-0 sm:p-4" style={{ background: "#EAE5DB" }}>
      <div
        className="relative w-full max-w-md h-screen sm:h-[844px] sm:rounded-[40px] shadow-2xl flex flex-col overflow-hidden border border-neutral-300/50"
        style={{ background: "#F6F3EE", fontFamily: "'Inter','PingFang SC',sans-serif" }}
      >
        {/* Status bar */}
        <div className="px-6 pt-3 pb-1 flex justify-between items-center text-xs font-semibold text-neutral-800 shrink-0 select-none z-50 bg-[#F6F3EE]">
          <span>{time}</span>
          <div className="flex items-center gap-1.5"><Signal className="w-3.5 h-3.5" /><Wifi className="w-3.5 h-3.5" /><Battery className="w-4 h-4" /></div>
        </div>

        {/* ── Onboarding ── */}
        {appMode === "onboarding" && (
          <OnboardingScreen onSelect={(mode) => setAppMode(mode)} />
        )}

        {/* ── Mode Switch Confirmation Modal ── */}
        {switchModalTarget && (
          <SwitchModeModal
            targetMode={switchModalTarget}
            onConfirm={confirmSwitch}
            onCancel={() => setSwitchModalTarget(null)}
          />
        )}

        {/* ── Job Management Page (HR) ── */}
        {showJobManagement && (
          <JobManagementPage jobs={INITIAL_HR_JOBS} onClose={() => setShowJobManagement(false)} />
        )}

        {/* ── HR: View Candidate Resume ── */}
        <div
          className="absolute inset-0 z-50 transition-transform duration-300"
          style={{ transform: hrViewResume ? "translateY(0)" : "translateY(100%)" }}
        >
          <ResumePage onClose={() => setHrViewResume(false)} />
        </div>

        {/* ── Match Analysis Overlay (Candidate) ── */}
        {matchAnalysisJob && (
          <>
            <div className="absolute inset-0 bg-black/50 z-40" onClick={() => setMatchAnalysisJob(null)} />
            <div className="absolute inset-x-0 bottom-0 z-50">
              <MatchAnalysisPanel job={matchAnalysisJob} onClose={() => setMatchAnalysisJob(null)} />
            </div>
          </>
        )}

        {/* ── Match popup (candidate) ── */}
        {matchPopup && appMode === "candidate" && (
          <div className="absolute inset-0 bg-black/85 z-[60] flex flex-col justify-center items-center px-8">
            <div className="text-black text-xs font-black tracking-widest rounded-full mb-3 px-4 py-1 animate-bounce" style={{ background: "#D2FF00" }}>
              BOOM! DOUBLE MATCH
            </div>
            <h2 className="text-white text-3xl font-extrabold text-center mb-5">信号双向对接成功!</h2>
            <p className="text-neutral-400 text-sm text-center mb-8">HR 已将您加入意向清单，且您也对该职位发出了感兴趣信号。</p>
            <div className="flex gap-3 w-full">
              <button onClick={() => setMatchPopup(false)} className="flex-1 py-3 border border-neutral-600 rounded-xl text-white text-sm font-medium">继续翻卡</button>
              <button
                onClick={() => { setMatchPopup(false); setTab("chat"); openChat("米哈游-招聘组"); }}
                className="flex-1 py-3 text-black rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                style={{ background: "#D2FF00" }}
              >
                <MessageSquare className="w-4 h-4" /> 立即沟通
              </button>
            </div>
          </div>
        )}

        {/* ── Address sheet ── */}
        {showAddress && <div className="absolute inset-0 bg-black/40 z-40" onClick={() => setShowAddress(false)} />}
        <div
          className="absolute inset-x-0 bottom-0 z-40 rounded-t-3xl shadow-xl px-4 pb-6 transition-transform duration-300"
          style={{ background: "#F6F3EE", transform: showAddress ? "translateY(0)" : "translateY(100%)" }}
        >
          <div className="w-10 h-1 bg-neutral-300 rounded-full mx-auto my-3" />
          <h3 className="font-bold text-base text-neutral-900 mb-1">设置通勤起点</h3>
          <p className="text-xs text-neutral-500 mb-3">系统将优先展示该地址附近的职位</p>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input value={addrInput} onChange={(e) => setAddrInput(e.target.value)} placeholder="搜索小区、地铁站或写字楼..."
              className="w-full bg-white border border-neutral-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-black" />
          </div>
          <div className="space-y-2 mb-3">
            {([
              { icon: <Navigation className="w-4 h-4 text-black" />, label: "使用当前位置", sub: "自动获取 GPS 定位", value: "当前位置", accent: true },
              { icon: <Home className="w-4 h-4 text-neutral-500" />, label: "家 · 漕河泾开发区", sub: "上海市徐汇区", value: "漕河泾", accent: false },
              { icon: <MapPin className="w-4 h-4 text-neutral-500" />, label: "新天地", sub: "上海市黄浦区", value: "新天地", accent: false },
            ] as { icon: React.ReactNode; label: string; sub: string; value: string; accent: boolean }[]).map((a) => (
              <button key={a.value} onClick={() => setAddrInput(a.value)}
                className="w-full flex items-center gap-3 p-3 bg-white rounded-xl border border-neutral-200 hover:border-black transition-colors text-left">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: a.accent ? "#D2FF00" : "#f3f3f3" }}>{a.icon}</span>
                <div>
                  <div className="text-sm font-semibold text-neutral-800">{a.label}</div>
                  <div className="text-xs text-neutral-500">{a.sub}</div>
                </div>
              </button>
            ))}
          </div>
          <button
            onClick={() => { if (addrInput) setSelectedAddr(addrInput); setShowAddress(false); setJobs([...INITIAL_JOBS]); }}
            className="w-full py-3 bg-black text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" style={{ color: "#D2FF00" }} /> 确认并开始匹配
          </button>
        </div>

        {/* ── Advanced filter sheet ── */}
        {showAdvFilter && <div className="absolute inset-0 bg-black/40 z-40" onClick={() => setShowAdvFilter(false)} />}
        <div
          className="absolute inset-x-0 bottom-0 z-40 rounded-t-[24px] shadow-xl transition-transform duration-300 flex flex-col"
          style={{ background: "#FFFFFF", transform: showAdvFilter ? "translateY(0)" : "translateY(100%)", height: "72%" }}
        >
          <div className="w-10 h-1 bg-neutral-300 rounded-full mx-auto mt-3 mb-5 shrink-0" />
          <div className="flex items-center justify-between mb-4 px-5 shrink-0">
            <h3 className="text-[17px] font-bold text-neutral-900">高级筛选</h3>
            <button
              onClick={() => setAdvFilterCount(0)}
              className="text-sm font-medium"
              style={{ color: OLIVE }}
            >重置</button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 space-y-6" style={{ scrollbarWidth: "none" }}>
            {[
              { label: "学历要求", opts: ["全部", "大专", "本科", "硕士", "博士"] },
              { label: "经验要求", opts: ["全部", "在校生", "应届", "1–3年", "3–5年", "5年以上"] },
              { label: "公司规模", opts: ["全部", "20人以下", "20–99人", "100–499人", "500人以上"] },
              { label: "融资阶段", opts: ["全部", "未融资", "天使轮", "A–C轮", "已上市"] },
            ].map((row) => (
              <div key={row.label}>
                <div className="text-[11px] font-bold uppercase tracking-[0.05em] mb-2.5" style={{ color: "#888780" }}>{row.label}</div>
                <div className="flex flex-wrap gap-2">
                  {row.opts.map((o, i) => <ChipBtn key={o} label={o} defaultActive={i === 0} />)}
                </div>
              </div>
            ))}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-[11px] font-bold uppercase tracking-[0.05em]" style={{ color: "#888780" }}>薪资范围</div>
                <div className="text-[12px] font-bold" style={{ color: "#1A1A1A" }}>15K — 40K</div>
              </div>
              <input type="range" min={5} max={80} step={5} defaultValue={40}
                className="w-full h-1 rounded-full appearance-none cursor-pointer"
                style={{ accentColor: "#1A1A1A", background: "#E0DDD6" }} />
            </div>
          </div>
          <div className="shrink-0 px-5 pt-3 pb-6 border-t" style={{ borderColor: "#E8E4DC" }}>
            <button
              onClick={() => { setShowAdvFilter(false); setAdvFilterCount(3); setHrFilterDot(true); }}
              className="w-full h-[52px] rounded-[14px] flex items-center justify-between px-5 font-bold text-sm"
              style={{ background: "#D2FF00", color: "#1A1A1A" }}
            >
              <span className="text-xs" style={{ color: OLIVE_DARK }}>已选 {advFilterCount} 项</span>
              <span>确认筛选</span>
            </button>
          </div>
        </div>

        {/* ── Job Detail Modal ── */}
        <div
          className="absolute inset-x-0 bottom-0 top-12 rounded-t-3xl z-40 flex flex-col shadow-2xl transition-transform duration-300"
          style={{ background: "#F6F3EE", transform: detailJob ? "translateY(0)" : "translateY(100%)" }}
        >
          <div onClick={() => setDetailJob(null)} className="w-full py-3 flex justify-center cursor-pointer shrink-0">
            <div className="w-12 h-1.5 bg-neutral-300 rounded-full" />
          </div>
          {detailJob && (
            <div className="flex-1 overflow-y-auto px-5 pb-28 space-y-5" style={{ scrollbarWidth: "none" }}>
              <div className="h-52 w-full rounded-2xl overflow-hidden relative">
                <img className="w-full h-full object-cover" src={detailJob.image} alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">
                  <span className="text-white font-bold text-sm">{detailJob.company}</span>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-neutral-900">{detailJob.title}</h2>
                <div className="text-xl font-black text-neutral-800 mt-1">{detailJob.salary}</div>
                <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold border" style={{ background: "rgba(210,255,0,0.3)", borderColor: "rgba(210,255,0,0.5)", color: "#111" }}>
                    🚇 通勤 {detailJob.commute}
                  </span>
                  <span className="text-xs text-neutral-500 font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {detailJob.location}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {detailJob.coreReqs.map((r) => (
                    <span key={r} className="px-2 py-1 bg-neutral-900 text-white text-[10px] font-bold rounded-lg">{r}</span>
                  ))}
                </div>
              </div>
              <hr className="border-neutral-200" />
              <div>
                <h4 className="font-bold text-xs text-neutral-400 uppercase tracking-wider mb-2">职位描述</h4>
                <p className="text-sm text-neutral-700 leading-relaxed bg-white p-4 rounded-xl border border-neutral-100 shadow-sm">{detailJob.desc}</p>
              </div>
              <div>
                <h4 className="font-bold text-xs text-neutral-400 uppercase tracking-wider mb-2">任职要求</h4>
                <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-line bg-white p-4 rounded-xl border border-neutral-100 shadow-sm">{detailJob.req}</p>
              </div>
              <div>
                <h4 className="font-bold text-xs text-neutral-400 uppercase tracking-wider mb-2">福利与标签</h4>
                <div className="flex flex-wrap gap-2">
                  {detailJob.tags.map((t) => (
                    <span key={t} className="px-3 py-1.5 bg-neutral-100 rounded-lg text-xs font-semibold text-neutral-700">{t}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200/60 p-4 shadow-sm space-y-3">
                <h4 className="font-black text-xs text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5" /> 关于公司
                </h4>
                <p className="text-sm text-neutral-700 leading-relaxed">{detailJob.companyIntro}</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: <BriefcaseBusiness className="w-3.5 h-3.5" />, label: "规模", val: detailJob.companySize },
                    { icon: <Zap className="w-3.5 h-3.5" />, label: "阶段", val: detailJob.companyStage },
                    { icon: <Clock className="w-3.5 h-3.5" />, label: "成立", val: detailJob.companyFounded },
                    { icon: <Globe className="w-3.5 h-3.5" />, label: "官网", val: detailJob.companyWebsite },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-2 bg-neutral-50 p-2.5 rounded-xl border border-neutral-100">
                      <span className="text-neutral-400 mt-0.5 shrink-0">{item.icon}</span>
                      <div>
                        <div className="text-[9px] text-neutral-400 font-semibold uppercase">{item.label}</div>
                        <div className="text-xs font-semibold text-neutral-800 mt-0.5 flex items-center gap-1">
                          {item.val}
                          {item.label === "官网" && <ExternalLink className="w-2.5 h-2.5 text-neutral-400" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-neutral-200/60 overflow-hidden shadow-sm">
                <div className="px-4 pt-3 pb-2 bg-neutral-900 flex items-center gap-2">
                  <Heart className="w-3.5 h-3.5" style={{ color: "#D2FF00" }} />
                  <span className="text-xs font-black text-white uppercase tracking-wider">HR 的话</span>
                </div>
                <div className="bg-white p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-neutral-200 overflow-hidden shrink-0">
                      <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=60" className="w-full h-full object-cover" alt="" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-neutral-900">张丽敏 · HRBP</div>
                      <div className="text-[10px] text-neutral-500">{detailJob.company}</div>
                    </div>
                  </div>
                  <p className="text-sm text-neutral-700 leading-relaxed italic">"{detailJob.hrNote}"</p>
                </div>
              </div>
            </div>
          )}
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[#F6F3EE] via-[#F6F3EE] to-transparent flex gap-3">
            <button
              onClick={() => { setDetailJob(null); if (detailJob) handleSwipe("pass", detailJob); }}
              className="px-4 py-3 bg-white border border-neutral-200 text-neutral-700 font-semibold rounded-xl text-sm shadow-sm active:scale-95 transition-transform"
            >拒绝</button>
            <button
              onClick={() => { setDetailJob(null); if (detailJob) handleSwipe("interested", detailJob); }}
              className="flex-1 py-3 text-black font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform"
              style={{ background: "#D2FF00" }}
            >
              <Zap className="w-4 h-4 fill-current" /> 发出投递信号
            </button>
          </div>
        </div>

        {/* ── Resume page ── */}
        <div
          className="absolute inset-0 z-50 transition-transform duration-300"
          style={{ transform: showResume ? "translateY(0)" : "translateY(100%)" }}
        >
          <ResumePage onClose={() => setShowResume(false)} />
        </div>

        {/* ─── CANDIDATE MODE ─────────────────────────────────────────────── */}
        {appMode === "candidate" && (
          <>
            <div className="flex-1 overflow-hidden relative flex flex-col min-h-0">

              {/* ══ FEED ══ */}
              {tab === "feed" && (
                <div className="flex-1 flex flex-col overflow-hidden px-4 pb-3 min-h-0">

                  {/* Top bar: search | mode pills | filter */}
                  <div className="flex items-center gap-2 mt-2 mb-2 shrink-0 relative">
                    {showSearch ? (
                      <div className="absolute inset-0 z-10 flex flex-col">
                        <div className="flex items-center gap-2 bg-[#F6F3EE]">
                          <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400" />
                            <input
                              autoFocus
                              value={searchVal}
                              onChange={(e) => setSearchVal(e.target.value)}
                              placeholder="搜索岗位、公司..."
                              className="w-full pl-9 pr-4 py-2 text-[13px] rounded-[18px] focus:outline-none"
                              style={{ background: "#EDEBE6", color: "#1A1A1A" }}
                            />
                          </div>
                          <button onClick={() => { setShowSearch(false); setSearchVal(""); }} className="shrink-0">
                            <X className="w-4 h-4" style={{ color: "#888780" }} />
                          </button>
                        </div>
                        {!searchVal && (
                          <div className="flex gap-2 mt-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                            {["产品经理", "字节跳动", "远程工作"].map((s) => (
                              <button key={s} onClick={() => setSearchVal(s)}
                                className="px-3 py-1 rounded-full text-xs shrink-0 border"
                                style={{ background: "#FFFFFF", borderColor: "#E0DDD6", color: "#888780" }}>
                                {s}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <>
                        <button
                          onClick={() => setShowSearch(true)}
                          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border"
                          style={{ background: "#FFFFFF", borderColor: "#E0DDD6" }}
                        >
                          <Search className="w-3.5 h-3.5" style={{ color: "#888780" }} />
                        </button>

                        <div className="flex items-center gap-1.5 flex-1 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                          {(["nearby", "industry", "score"] as const).map((f) => (
                            <button
                              key={f}
                              onClick={() => { setFilterMode(f); if (f !== "nearby") setCommuteExpanded(false); }}
                              className="px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-all shrink-0 border"
                              style={filterMode === f
                                ? { background: "#1A1A1A", color: "#FFFFFF", borderColor: "#1A1A1A" }
                                : { background: "#FFFFFF", color: "#888780", borderColor: "#E0DDD6" }}
                            >
                              {f === "nearby" && <><MapPin className="w-3 h-3" /> 通勤</>}
                              {f === "industry" && <><BriefcaseBusiness className="w-3 h-3" /> 行业</>}
                              {f === "score" && <><Sparkles className="w-3 h-3" /> AI 匹配</>}
                            </button>
                          ))}
                        </div>

                        <button
                          onClick={() => setShowAdvFilter(true)}
                          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border relative"
                          style={{ background: "#FFFFFF", borderColor: "#E0DDD6" }}
                        >
                          <Filter className="w-3.5 h-3.5" style={{ color: "#888780" }} />
                          {advFilterCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border-2 border-white" style={{ background: "#D2FF00" }} />
                          )}
                        </button>
                      </>
                    )}
                  </div>

                  {/* Commute pill / panel */}
                  {filterMode === "nearby" && (
                    <div className="mb-2 shrink-0">
                      {!commuteExpanded ? (
                        // Collapsed pill
                        <button
                          onClick={() => setCommuteExpanded(true)}
                          className="w-full h-9 flex items-center px-4 gap-2 rounded-full border transition-all hover:border-neutral-400"
                          style={{ background: "#FFFFFF", borderColor: "#E0DDD6" }}
                        >
                          <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: "#888780" }} />
                          <span className="text-[13px] font-medium" style={{ color: "#1A1A1A" }}>{selectedAddr}</span>
                          <div className="w-px h-3.5 shrink-0" style={{ background: "#E0DDD6" }} />
                          <Train className="w-3.5 h-3.5 shrink-0" style={{ color: "#888780" }} />
                          <span className="text-[13px] font-medium" style={{ color: "#1A1A1A" }}>{commuteTime}分钟</span>
                          <div className="flex-1" />
                          <ChevronDown className="w-3.5 h-3.5 shrink-0" style={{ color: "#888780" }} />
                        </button>
                      ) : (
                        // Expanded panel
                        <div className="rounded-2xl border p-3.5 space-y-3" style={{ background: "#FFFFFF", borderColor: "#E0DDD6" }}>
                          {/* Header with collapse button */}
                          <button
                            onClick={() => setShowAddress(true)}
                            className="w-full flex items-center gap-2 text-left"
                          >
                            <MapPin className="w-4 h-4 shrink-0" style={{ color: "#888780" }} />
                            <span className="flex-1 text-[13px]" style={{ color: "#1A1A1A" }}>{selectedAddr}（点击更改）</span>
                            <button
                              onClick={(e) => { e.stopPropagation(); setCommuteExpanded(false); }}
                              className="shrink-0"
                            >
                              <ChevronUp className="w-4 h-4" style={{ color: "#888780" }} />
                            </button>
                          </button>

                          {/* Transport mode */}
                          <div>
                            <div className="text-[11px] mb-2" style={{ color: "#888780" }}>交通方式</div>
                            <div className="flex gap-1.5">
                              {transports.map((t) => (
                                <button
                                  key={t.id}
                                  onClick={() => setTransport(t.id)}
                                  className="flex-1 flex flex-col items-center gap-0.5 py-1.5 rounded-xl text-[10px] font-semibold border transition-all h-[52px] justify-center"
                                  style={transport === t.id
                                    ? { background: "#1A1A1A", color: "#FFFFFF", borderColor: "#1A1A1A" }
                                    : { background: "#F6F3EE", color: "#888780", borderColor: "transparent" }}
                                >
                                  {t.icon}
                                  <span>{t.label}</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Commute slider */}
                          <div className="flex items-center justify-between">
                            <span className="text-xs" style={{ color: "#888780" }}>最大通勤时间</span>
                            <span className="text-xs font-bold" style={{ color: "#1A1A1A" }}>{commuteTime} 分钟</span>
                          </div>
                          <input type="range" min={15} max={90} step={5} value={commuteTime}
                            onChange={(e) => setCommuteTime(Number(e.target.value))}
                            className="w-full h-1 rounded-lg appearance-none cursor-pointer"
                            style={{ accentColor: "#1A1A1A", background: "#E0DDD6" }} />
                        </div>
                      )}
                    </div>
                  )}

                  {filterMode === "industry" && (
                    <div className="mb-2 shrink-0">
                      <div className="bg-white rounded-2xl border border-neutral-200 p-3 shadow-sm space-y-3">
                        <div>
                          <div className="text-xs font-semibold text-neutral-500 mb-2">行业类型</div>
                          <div className="flex flex-wrap gap-1.5">
                            {["全部", "互联网", "游戏", "金融", "消费品", "新能源"].map((t, i) => <ChipBtn key={t} label={t} defaultActive={i === 0} />)}
                          </div>
                        </div>
                        <div className="border-t border-neutral-100 pt-2">
                          <div className="text-xs font-semibold text-neutral-500 mb-2">工作类型</div>
                          <div className="flex flex-wrap gap-1.5">
                            {["全部", "全职", "远程", "双休"].map((t, i) => <ChipBtn key={t} label={t} defaultActive={i === 0} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {filterMode === "score" && (
                    <div className="mb-2 shrink-0">
                      <div className="bg-white rounded-2xl border border-neutral-200 p-3 flex items-center gap-2.5 shadow-sm">
                        <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "#D2FF00" }}>
                          <Sparkles className="w-4 h-4 text-black" />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-neutral-800">AI 根据简历自动匹配</div>
                          <div className="text-xs text-neutral-500">优先展示与你简历高度契合的岗位</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Swipe hint */}
                  {filterMode === "nearby" && !commuteExpanded && (
                    <p className="text-[11px] text-center mb-1 shrink-0" style={{ color: "#888780" }}>
                      左划跳过 · 右划感兴趣 · 上划收藏
                    </p>
                  )}

                  {/* Card deck */}
                  <div className="flex-1 relative min-h-0">
                    <div className="absolute inset-0">
                      {jobs.length === 0 ? (
                        <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
                          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm mb-3">
                            <RefreshCw className="w-6 h-6 text-neutral-400" />
                          </div>
                          <h3 className="text-neutral-800 font-semibold mb-1">附近的职位都刷完啦</h3>
                          <p className="text-neutral-500 text-xs mb-4">调整筛选条件再试试看</p>
                          <button onClick={() => setJobs([...INITIAL_JOBS])} className="px-4 py-2 bg-black text-white text-xs font-bold rounded-xl">重新加载</button>
                        </div>
                      ) : (
                        [...jobs].reverse().map((job, ri) => {
                          const si = jobs.length - 1 - ri;
                          return (
                            <SwipeCard key={job.id} job={job} zIndex={ri + 1} stackIndex={si}
                              onSwipe={(a) => handleSwipe(a, job)} onTap={(j) => setDetailJob(j)} onMatchTap={(j) => setMatchAnalysisJob(j)} />
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ══ SAVED ══ */}
              {tab === "saved" && (
                <div className="flex-1 flex flex-col overflow-hidden px-4 min-h-0">
                  <div className="flex items-center justify-between mt-3 mb-2 select-none shrink-0">
                    <h2 className="text-lg font-black text-neutral-900">收藏夹</h2>
                    <div className="flex gap-0.5 bg-white border border-neutral-200 rounded-lg p-0.5">
                      {(["job", "company"] as const).map((t) => (
                        <button key={t} onClick={() => setSavedSubTab(t)}
                          className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${savedSubTab === t ? "bg-neutral-100 text-black font-bold" : "text-neutral-500"}`}>
                          {t === "job" ? "职位" : "企业"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 mb-1.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                    <div className="flex gap-1.5 w-max pb-0.5">
                      {["全部行业", "互联网", "游戏", "金融", "新能源", "消费品"].map((t, i) => (
                        <ChipBtn key={t} label={t} defaultActive={i === 0} />
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 flex items-center gap-2 mb-2">
                    <span className="text-[10px] text-neutral-400 font-semibold shrink-0">工作类型</span>
                    <div className="flex gap-1.5 flex-wrap">
                      {["全部", "全职", "兼职", "实习"].map((t, i) => (
                        <ChipBtn key={t} label={t} defaultActive={i === 0} />
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 flex items-center gap-2 mb-3">
                    <span className="text-[10px] text-neutral-400 font-semibold shrink-0">排序</span>
                    <div className="flex gap-1.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                      {sortOptions.map((s) => (
                        <button key={s} onClick={() => setSavedSort(s)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border transition-all shrink-0 flex items-center gap-1 ${savedSort === s ? "bg-black text-white border-black" : "bg-white text-neutral-600 border-neutral-200"}`}>
                          {s}{savedSort === s && <ChevronDown className="w-3 h-3" />}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto space-y-3 pb-6" style={{ scrollbarWidth: "none" }}>
                    {savedJobs.length === 0 ? (
                      <div className="text-center pt-12">
                        <Bookmark className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
                        <p className="text-xs text-neutral-500">上滑卡片可将职位加入收藏夹</p>
                      </div>
                    ) : (
                      savedJobs.map((job) => (
                        <div key={job.id} className="bg-white p-4 rounded-2xl border border-neutral-100 shadow-sm flex flex-col gap-3">
                          <div className="flex gap-3 cursor-pointer" onClick={() => setDetailJob(job)}>
                            <img src={job.image} className="w-12 h-12 rounded-xl object-cover shrink-0" alt="" />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-sm text-neutral-800 truncate">{job.title}</h4>
                              <p className="text-[11px] text-neutral-500 mt-0.5 truncate">{job.company} · {job.salary}</p>
                              <div className="flex gap-1 mt-1.5 flex-wrap">
                                {job.coreReqs.slice(0, 2).map((r) => (
                                  <span key={r} className="text-[9px] font-bold px-1.5 py-0.5 bg-neutral-100 text-neutral-600 rounded">{r}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center pt-2 border-t border-neutral-50">
                            <span className="text-[10px] text-neutral-400 font-medium flex items-center gap-1">
                              <Train className="w-3 h-3" /> {job.commute}
                            </span>
                            <button
                              onClick={() => { setSavedJobs((p) => p.filter((j) => j.id !== job.id)); setMatchPopup(true); setMatchCount((c) => c + 1); }}
                              className="px-4 py-1.5 text-black text-xs font-bold rounded-lg"
                              style={{ background: "#D2FF00" }}
                            >发出投递信号</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* ══ MATCH ══ */}
              {tab === "match" && (
                <div className="flex-1 flex flex-col overflow-hidden px-4 min-h-0">
                  <div className="my-3 flex gap-1 bg-neutral-200/60 p-1 rounded-xl select-none shrink-0">
                    {(["hr", "active", "pending"] as const).map((s) => (
                      <button key={s} onClick={() => setMatchSubTab(s)}
                        className={`flex-1 py-2 text-xs rounded-lg transition-all text-center ${matchSubTab === s ? "bg-white shadow-sm font-black text-neutral-900" : "font-medium text-neutral-600"}`}>
                        {s === "hr" ? "HR 意向清单" : s === "active" ? "双向匹配 (2)" : "单向等待"}
                      </button>
                    ))}
                  </div>
                  {matchSubTab === "hr" && (
                    <div className="flex-1 overflow-y-auto space-y-3 pb-6" style={{ scrollbarWidth: "none" }}>
                      <div className="flex items-center justify-between text-xs text-neutral-500 font-medium px-1 select-none">
                        <span>以下HR对你表达了兴趣（已隐藏身份）</span>
                        <SlidersHorizontal className="w-3.5 h-3.5 cursor-pointer" />
                      </div>
                      <div className="bg-white border border-neutral-200/70 p-4 rounded-2xl shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl" style={{ background: "#D2FF00" }}>94% 匹配度</div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center text-white font-mono text-xs overflow-hidden">
                            {hrRevealed
                              ? <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=60" alt="" />
                              : <span>??</span>}
                          </div>
                          <div>
                            <div className="font-bold text-sm text-neutral-800">{hrRevealed ? "张丽敏 (Moka 团队负责人)" : "某独角兽芯片企业 · HRBP"}</div>
                            <div className="text-neutral-500 text-xs mt-0.5">寻找：高级前端 / 架构师</div>
                          </div>
                        </div>
                        <div className="space-y-1.5 mb-4 text-xs text-neutral-600">
                          <div><span className="font-semibold text-neutral-700">技术画像:</span> React / WebGL / Next.js / 团队重构经验</div>
                          <div><span className="font-semibold text-neutral-700">核心背景:</span> 出海头部大厂 3年+ / 具有从0到1带队履历</div>
                          <div><span className="font-semibold text-neutral-700">提供预期:</span> 25K – 35K · 班车直达 · 弹性工作</div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => { setHrRevealing(true); setTimeout(() => { setHrRevealing(false); setHrRevealed(true); }, 800); }}
                            disabled={hrRevealed || hrRevealing}
                            className="flex-1 py-2 bg-neutral-100 text-neutral-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-neutral-200">
                            {hrRevealing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : hrRevealed ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                            {hrRevealing ? "正在解密..." : hrRevealed ? "已解锁资料" : "解锁完整资料"}
                          </button>
                          <button onClick={() => { setMatchPopup(true); setMatchCount((c) => c + 1); }}
                            className="flex-1 py-2 bg-black text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5">
                            <Check className="w-3.5 h-3.5" style={{ color: "#D2FF00" }} /> 接受反向勾搭
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  {matchSubTab === "active" && (
                    <div className="flex-1 overflow-y-auto space-y-3 pb-6" style={{ scrollbarWidth: "none" }}>
                      <div className="bg-white p-4 rounded-2xl border border-neutral-100 shadow-sm flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <img className="w-12 h-12 rounded-xl object-cover" src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150&auto=format&fit=crop&q=60" alt="" />
                          <div>
                            <h4 className="font-bold text-sm text-neutral-800">字节跳动 · 资深产品经理</h4>
                            <p className="text-xs text-emerald-600 font-semibold mt-0.5">双方已达成兴趣连接</p>
                          </div>
                        </div>
                        <button onClick={() => { setTab("chat"); openChat("字节跳动HR-Line"); }} className="p-2.5 bg-neutral-100 hover:bg-neutral-200 rounded-xl transition-colors">
                          <MessageSquare className="w-4 h-4 text-neutral-800" />
                        </button>
                      </div>
                    </div>
                  )}
                  {matchSubTab === "pending" && (
                    <div className="flex-1 text-center pt-14">
                      <Hourglass className="w-8 h-8 text-neutral-300 mx-auto mb-2 animate-pulse" />
                      <p className="text-xs text-neutral-500">还有 3 个职位正在等待对方 HR 确认反馈</p>
                    </div>
                  )}
                </div>
              )}

              {/* ══ CHAT (candidate) ══ */}
              {tab === "chat" && (
                <div className="flex-1 flex flex-col overflow-hidden min-h-0">
                  {chatOpen && (
                    <div className="absolute inset-0 z-20 flex flex-col" style={{ background: "#F6F3EE" }}>
                      {/* Header */}
                      <div className="px-4 py-0 bg-white border-b flex items-center justify-between shrink-0 h-14" style={{ borderColor: "#E8E4DC" }}>
                        <div className="flex items-center gap-3">
                          <button onClick={() => { setChatOpen(false); setChatSession(""); }} className="p-1">
                            <ChevronLeft className="w-6 h-6" style={{ color: "#1A1A1A" }} />
                          </button>
                          <div>
                            <div className="text-[14px] font-bold" style={{ color: "#1A1A1A" }}>{chatSession}</div>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#22C55E" }} />
                              <span className="text-[11px]" style={{ color: "#888780" }}>当前在线</span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowCandidateContactSheet(true)}
                          className="w-8 h-8 rounded-full flex items-center justify-center border transition-all active:scale-90"
                          style={{ background: "#F6F3EE", borderColor: "#E0DDD6" }}
                        >
                          <MoreHorizontal className="w-4 h-4" style={{ color: "#888780" }} />
                        </button>
                      </div>

                      {/* Quick action chips */}
                      <div className="bg-white border-b flex items-center gap-2 px-4 overflow-x-auto shrink-0 h-12" style={{ borderColor: "#E8E4DC", scrollbarWidth: "none" }}>
                        {[
                          { label: "发送简历", icon: <FileText className="w-3.5 h-3.5" />, primary: true },
                          { label: "交换电话", icon: <PhoneCall className="w-3.5 h-3.5" />, primary: false },
                          { label: "加微信", icon: <MessageCircle className="w-3.5 h-3.5" />, primary: false },
                          { label: "不感兴趣", icon: <XCircle className="w-3.5 h-3.5" />, danger: true },
                        ].map((chip) => (
                          <button
                            key={chip.label}
                            className="flex items-center gap-1.5 px-3 h-[30px] rounded-full shrink-0 text-xs font-medium border transition-all"
                            style={chip.primary
                              ? { background: "#D2FF00", borderColor: "#D2FF00", color: "#1A1A1A", fontWeight: 700 }
                              : chip.danger
                                ? { background: "#FEF2F2", borderColor: "#FECACA", color: "#DC2626" }
                                : { background: "#FFFFFF", borderColor: "#E0DDD6", color: "#1A1A1A" }}
                          >
                            {chip.icon} {chip.label}
                          </button>
                        ))}
                      </div>

                      {/* Messages */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ scrollbarWidth: "none" }}>
                        <div className="flex justify-center">
                          <span className="text-[10px] px-3 py-1 rounded-full" style={{ color: "#888780", background: "#EDEBE6" }}>已开启安全加密通道</span>
                        </div>
                        {chatMsgs.map((m, i) => (
                          <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"} items-end gap-2`}>
                            {m.from === "hr" && (
                              <div className="w-9 h-9 rounded-xl bg-neutral-800 text-white flex items-center justify-center font-mono text-[10px] shrink-0">HR</div>
                            )}
                            <div>
                              <div className={`text-xs p-3 max-w-[75%] ${m.from === "me" ? "rounded-2xl rounded-br-sm bg-neutral-900 text-white" : "rounded-2xl rounded-bl-sm bg-white text-neutral-800 border border-neutral-100 shadow-sm"}`}>
                                {m.text}
                              </div>
                              <div className={`text-[10px] mt-1 ${m.from === "me" ? "text-right" : ""}`} style={{ color: "#888780" }}>刚刚</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Attach menu overlay */}
                      {showAttachMenu && (
                        <>
                          <div className="absolute inset-0 bg-black/40 z-30" onClick={() => setShowAttachMenu(false)} />
                          <div className="absolute bottom-16 inset-x-0 z-40 rounded-t-[20px] pt-4 pb-6 flex items-center justify-center gap-10" style={{ background: "#FFFFFF", height: 120 }}>
                            {[{ icon: <FileText className="w-6 h-6" />, label: "图片" }, { icon: <Phone className="w-6 h-6" />, label: "语音" }].map((a) => (
                              <div key={a.label} className="flex flex-col items-center gap-1.5">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#F0EDE6" }}>
                                  {a.icon}
                                </div>
                                <span className="text-[11px]" style={{ color: "#888780" }}>{a.label}</span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      {/* Candidate contact sheet */}
                      {showCandidateContactSheet && (
                        <>
                          <div className="absolute inset-0 bg-black/40 z-30" onClick={() => setShowCandidateContactSheet(false)} />
                          <div className="absolute bottom-0 inset-x-0 z-40 rounded-t-[24px] px-5 pt-4 pb-8" style={{ background: "#FFFFFF" }}>
                            <div className="w-10 h-1 bg-neutral-200 rounded-full mx-auto mb-5" />
                            <h3 className="text-[15px] font-bold mb-4" style={{ color: "#1A1A1A" }}>联系方式</h3>
                            <div className="space-y-2">
                              {[
                                { icon: <PhoneCall className="w-5 h-5" />, label: "交换电话", sub: "分享手机号码" },
                                { icon: <MessageCircle className="w-5 h-5" />, label: "加微信", sub: "分享微信号" },
                              ].map((item) => (
                                <button
                                  key={item.label}
                                  onClick={() => setShowCandidateContactSheet(false)}
                                  className="w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all active:scale-[0.99]"
                                  style={{ borderColor: "#E0DDD6", background: "#FFFFFF" }}
                                >
                                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#F5F5F5", color: "#555555" }}>
                                    {item.icon}
                                  </div>
                                  <div>
                                    <div className="text-sm font-semibold" style={{ color: "#1A1A1A" }}>{item.label}</div>
                                    <div className="text-[11px] mt-0.5" style={{ color: "#888780" }}>{item.sub}</div>
                                  </div>
                                  <ChevronRight className="w-4 h-4 ml-auto" style={{ color: "#E0DDD6" }} />
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      )}

                      {/* Input bar */}
                      <div className="p-2.5 bg-white border-t flex items-center gap-2 shrink-0 h-16" style={{ borderColor: "#E8E4DC" }}>
                        <button onClick={() => setShowAttachMenu(true)}
                          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: "#F0EDE6" }}>
                          <span className="text-lg font-light leading-none" style={{ color: "#1A1A1A" }}>+</span>
                        </button>
                        <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendChat()}
                          placeholder="发送你的答复..."
                          className="flex-1 h-10 px-4 text-[13px] rounded-[20px] focus:outline-none"
                          style={{ background: "#EDEBE6", color: "#1A1A1A" }} />
                        <button onClick={sendChat}
                          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: "#D2FF00" }}>
                          <Send className="w-4 h-4" style={{ color: "#1A1A1A" }} />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex-1 flex flex-col overflow-hidden px-4">
                    <h2 className="text-lg font-black text-neutral-900 my-3 select-none">消息沟通</h2>
                    <div className="flex-1 overflow-y-auto space-y-3" style={{ scrollbarWidth: "none" }}>
                      <div onClick={() => openChat("米哈游-招聘组")}
                        className="bg-white p-4 rounded-2xl border border-neutral-100 shadow-sm flex items-center justify-between cursor-pointer hover:bg-neutral-50/50 transition-colors">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="relative shrink-0">
                            <img className="w-12 h-12 rounded-xl object-cover" src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&auto=format&fit=crop&q=60" alt="" />
                            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] text-white font-bold">1</span>
                          </div>
                          <div className="overflow-hidden">
                            <h4 className="font-bold text-sm text-neutral-800 truncate">米哈游 · 游戏海外运营</h4>
                            <p className="text-xs text-neutral-500 truncate mt-0.5">HR: 看到您的简历非常契合，请问这周二方便约一轮电话初试吗？</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end shrink-0 pl-2">
                          <span className="text-[10px] text-neutral-400">14:32</span>
                          <span className="mt-1 px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-md">面试安排中</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ══ PROFILE (candidate) ══ */}
              {tab === "profile" && (
                <div className="flex-1 overflow-y-auto px-4 pb-6 pt-2 min-h-0" style={{ scrollbarWidth: "none" }}>
                  <h2 className="text-xl font-black text-neutral-900 mb-3 select-none">我的档案</h2>

                  <ModeSwitcherPill />

                  <div className="bg-white p-5 rounded-2xl border border-neutral-200/60 shadow-sm text-center relative overflow-hidden mb-4">
                    <button className="absolute top-3 right-3 text-neutral-400 p-1"><Edit3 className="w-4 h-4" /></button>
                    <div className="w-16 h-16 bg-neutral-900 rounded-full mx-auto mb-3 overflow-hidden ring-4 ring-[#D2FF00]/30">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60" alt="" className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-bold text-lg text-neutral-800">李华 (开发者)</h3>
                    <p className="text-xs text-neutral-500 mt-0.5">全栈开发工程师 · 3年工作经验</p>
                    <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 bg-emerald-500/10 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> 积极寻求新机会
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                    {[
                      { val: "128", label: "浏览过" },
                      { val: "34", label: "投递意向" },
                      { val: String(matchCount), label: "成功匹配" },
                      { val: "1", label: "收到 Offer", accent: true },
                    ].map((s) => (
                      <div key={s.label} className="py-3 px-1 rounded-xl border border-neutral-100 shadow-sm" style={{ background: s.accent ? "#D2FF00" : "white" }}>
                        <div className={`font-bold text-sm ${s.accent ? "text-black" : "text-neutral-800"}`}>{s.val}</div>
                        <div className={`text-[9px] mt-1 ${s.accent ? "text-neutral-700 font-medium" : "text-neutral-400"}`}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-neutral-200/60 shadow-sm mb-4">
                    <h4 className="font-bold text-xs text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                      <SlidersHorizontal className="w-3.5 h-3.5" /> 求职偏好 (影响 AI 匹配)
                    </h4>
                    <div className="space-y-3">
                      {[
                        { label: "期望岗位", value: "前端开发 / 全栈开发" },
                        { label: "期望薪资", value: "25K – 35K", pill: true },
                        { label: "期望通勤 (单程)", value: "🚇 45分钟内" },
                        { label: "工作制度", value: "Hybrid / 双休" },
                      ].map((row, i, arr) => (
                        <div key={row.label}>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-neutral-600">{row.label}</span>
                            <span className={`font-semibold text-neutral-900 ${row.pill ? "bg-neutral-100 px-2 py-0.5 rounded-md" : ""}`}>{row.value}</span>
                          </div>
                          {i < arr.length - 1 && <hr className="border-neutral-100 mt-3" />}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button onClick={() => setShowResume(true)}
                    className="w-full bg-black text-white p-4 rounded-2xl shadow-md flex items-center justify-between group active:scale-95 transition-transform">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center">
                        <FileText className="w-5 h-5" style={{ color: "#D2FF00" }} />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-bold">管理在线简历</div>
                        <div className="text-[10px] text-neutral-400 mt-0.5">基于 AI 解析，已完成结构化 95%</div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors" />
                  </button>
                </div>
              )}
            </div>

            {/* ── Bottom Nav (Candidate) ── */}
            <div className="grid grid-cols-5 shrink-0 select-none z-30" style={{ background: "#FFFFFF", borderTop: "0.5px solid #E8E4DC", height: 64, paddingBottom: 16 }}>
              {tabs.map((t) => {
                const active = tab === t.id;
                return (
                  <button key={t.id} onClick={() => setTab(t.id)}
                    className="flex flex-col justify-center items-center gap-1 transition-colors relative"
                    style={{ color: active ? "#1A1A1A" : "#888780" }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {t.id === "feed" && <Sparkles className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                      {t.id === "saved" && <Bookmark className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                      {t.id === "match" && <ArrowLeftRight className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                      {t.id === "chat" && <MessageSquare className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                      {t.id === "profile" && <User className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                    </span>
                    <span className="text-[10px]" style={{ fontWeight: active ? 700 : 400 }}>{t.label}</span>
                    {t.id === "chat" && <span className="absolute top-2 right-[20%] w-1.5 h-1.5 rounded-full" style={{ background: "#EF4444" }} />}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ─── HR MODE ─────────────────────────────────────────────────────── */}
        {appMode === "hr" && (
          <>
            {/* HR Top bar */}
            <div className="px-4 pt-1 pb-2 flex items-center justify-between shrink-0" style={{ background: "#F6F3EE" }}>
              <div>
                <div className="text-[16px] font-medium" style={{ color: "#1A1A1A" }}>SwipeJob</div>
                <div className="text-[10px]" style={{ color: "#888780" }}>招聘方视角</div>
              </div>
              {(hrTab === "discover" || hrTab === "talent") && (
                <div className="flex items-center gap-3">
                  <button className="w-8 h-8 flex items-center justify-center">
                    <Search className="w-5 h-5" style={{ color: "#888780" }} />
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center relative">
                    <Filter className="w-5 h-5" style={{ color: "#888780" }} />
                    {hrFilterDot && <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full" style={{ background: OLIVE }} />}
                  </button>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-hidden relative flex flex-col min-h-0">

              {/* ══ HR DISCOVER ══ */}
              {hrTab === "discover" && (
                <div className="flex-1 flex flex-col overflow-hidden px-4 pb-3 min-h-0">
                  {/* Mode pills — only on discover */}
                  <div className="flex gap-2 mb-2 shrink-0 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                    {[{ id: "smart", label: "智能推荐" }, { id: "job", label: "按岗位找" }, { id: "nearby", label: "附近人才" }].map((p, i) => (
                      <button key={p.id}
                        className="px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 border transition-all"
                        style={i === 0
                          ? { background: "#1A1A1A", color: "#FFFFFF", borderColor: "#1A1A1A" }
                          : { background: "#FFFFFF", color: "#888780", borderColor: "#E0DDD6" }}>
                        {p.label}
                      </button>
                    ))}
                  </div>

                  {/* Job position selector row */}
                  <div className="flex items-center gap-2 mb-2 shrink-0">
                    <div className="flex-1 relative">
                      <select
                        value={hrCurrentJobId}
                        onChange={(e) => setHrCurrentJobId(e.target.value)}
                        className="w-full h-9 pl-3 pr-8 rounded-[10px] text-[13px] font-medium appearance-none border focus:outline-none"
                        style={{ background: "#FFFFFF", borderColor: "#E0DDD6", color: "#1A1A1A" }}
                      >
                        {INITIAL_HR_JOBS.map((j) => (
                          <option key={j.id} value={j.id}>{j.title}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: "#888780" }} />
                    </div>
                    <button
                      onClick={() => setShowJobManagement(true)}
                      className="text-[13px] font-medium shrink-0"
                      style={{ color: OLIVE }}
                    >
                      管理岗位
                    </button>
                  </div>

                  <p className="text-[11px] text-center mb-2 shrink-0" style={{ color: "#888780" }}>
                    左划跳过 · 右划感兴趣 · 星标收藏
                  </p>
                  <div className="flex-1 relative min-h-0">
                    <div className="absolute inset-0">
                      {hrCandidates.length === 0 ? (
                        <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
                          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm mb-3">
                            <RefreshCw className="w-6 h-6" style={{ color: "#888780" }} />
                          </div>
                          <h3 className="font-semibold mb-1" style={{ color: "#1A1A1A" }}>附近的候选人都刷完啦</h3>
                          <p className="text-xs mb-4" style={{ color: "#888780" }}>调整筛选条件再试试看</p>
                          <button onClick={() => setHrCandidates([...HR_CANDIDATES])}
                            className="px-4 py-2 text-white text-xs font-bold rounded-xl"
                            style={{ background: "#1A1A1A" }}>重新加载</button>
                        </div>
                      ) : (
                        [...hrCandidates].reverse().map((c, ri) => {
                          const si = hrCandidates.length - 1 - ri;
                          return (
                            <HRSwipeCard key={c.id} candidate={c} zIndex={ri + 1} stackIndex={si}
                              onSwipe={(a) => handleHRSwipe(a, c)} onTap={() => setHrViewResume(true)} />
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ══ HR TALENT POOL ══ */}
              {hrTab === "talent" && (
                <div className="flex-1 flex flex-col overflow-hidden px-4 min-h-0">
                  <h2 className="text-lg font-black my-3 select-none" style={{ color: "#1A1A1A" }}>人才库</h2>
                  <div className="flex-1 overflow-y-auto space-y-3 pb-6" style={{ scrollbarWidth: "none" }}>
                    {hrSaved.length === 0 ? (
                      <div className="text-center pt-12">
                        <Bookmark className="w-8 h-8 mx-auto mb-2" style={{ color: "#E0DDD6" }} />
                        <p className="text-xs" style={{ color: "#888780" }}>右划或点击感兴趣将候选人加入人才库</p>
                      </div>
                    ) : (
                      hrSaved.map((c) => (
                        <div key={c.id} className="bg-white p-4 rounded-2xl border shadow-sm" style={{ borderColor: "#E0DDD6" }}>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <h4 className="font-bold text-sm" style={{ color: "#1A1A1A" }}>{c.targetRole}</h4>
                              <p className="text-[11px] mt-0.5" style={{ color: "#888780" }}>{c.prevCompany} · {c.prevPosition} · {c.yearsExp}</p>
                            </div>
                            <div className="px-2 py-1 rounded-full text-[11px] font-bold shrink-0" style={{ background: OLIVE_LIGHT, color: OLIVE_DARK }}>
                              {c.matchPct}%
                            </div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <button className="flex-1 py-2 rounded-xl text-xs font-medium border" style={{ borderColor: "#E0DDD6", color: "#1A1A1A" }}>查看详情</button>
                            <button className="flex-[2] py-2 rounded-xl text-xs font-bold text-white" style={{ background: OLIVE }}>发送沟通邀请</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* ══ HR INTENT LIST ══ */}
              {hrTab === "intent" && (
                <div className="flex-1 flex flex-col overflow-hidden px-4 min-h-0">
                  <h2 className="text-lg font-black my-3 select-none" style={{ color: "#1A1A1A" }}>意向清单</h2>
                  <div className="flex-1 overflow-y-auto space-y-3 pb-6" style={{ scrollbarWidth: "none" }}>
                    <div className="bg-white p-4 rounded-2xl border shadow-sm relative overflow-hidden" style={{ borderColor: "#E0DDD6" }}>
                      <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-xl text-[10px] font-bold text-white" style={{ background: OLIVE }}>双向匹配</div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[11px] font-bold text-white" style={{ background: "#1A1A1A" }}>LH</div>
                        <div>
                          <div className="font-bold text-sm" style={{ color: "#1A1A1A" }}>李华 · 高级前端工程师</div>
                          <div className="text-[11px]" style={{ color: "#888780" }}>字节跳动 · 4年经验</div>
                        </div>
                      </div>
                      <p className="text-[12px] italic mb-3" style={{ color: "#888780" }}>
                        "对产品体验有强烈追求，主导过多个核心业务从0到1建设..."
                      </p>
                      <div className="flex gap-2">
                        <button className="flex-1 py-2 rounded-xl text-xs border font-medium" style={{ borderColor: "#E0DDD6", color: "#1A1A1A" }}>查看简历</button>
                        <button
                          onClick={() => { setHrTab("messages"); openChat("李华"); }}
                          className="flex-[2] py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
                          style={{ background: OLIVE }}>
                          <MessageSquare className="w-3.5 h-3.5" /> 立即沟通
                        </button>
                      </div>
                    </div>
                    <div className="text-center pt-6">
                      <Hourglass className="w-6 h-6 mx-auto mb-2 animate-pulse" style={{ color: "#E0DDD6" }} />
                      <p className="text-xs" style={{ color: "#888780" }}>还有 2 位候选人等待回应</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ══ HR MESSAGES ══ */}
              {hrTab === "messages" && (
                <div className="flex-1 flex flex-col overflow-hidden min-h-0">
                  {chatOpen && (
                    <div className="absolute inset-0 z-20 flex flex-col" style={{ background: "#F6F3EE" }}>
                      {/* Header */}
                      <div className="px-4 bg-white border-b flex items-center gap-3 shrink-0 h-14" style={{ borderColor: "#E8E4DC" }}>
                        <button onClick={() => { setChatOpen(false); setChatSession(""); setHrContactSheet(false); setHrAttachMenu(false); setHrShowInterviewSheet(false); }}>
                          <ChevronLeft className="w-6 h-6" style={{ color: "#1A1A1A" }} />
                        </button>
                        <div className="flex-1">
                          <div className="text-[14px] font-bold" style={{ color: "#1A1A1A" }}>{chatSession}</div>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#22C55E" }} />
                            <span className="text-[11px]" style={{ color: "#888780" }}>当前在线</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setHrContactSheet(true)}
                          className="w-8 h-8 rounded-full flex items-center justify-center border transition-all active:scale-90"
                          style={{ background: "#F6F3EE", borderColor: "#E0DDD6" }}
                        >
                          <MoreHorizontal className="w-4 h-4" style={{ color: "#888780" }} />
                        </button>
                      </div>

                      {/* Quick action bar */}
                      <div className="bg-white border-b px-4 py-2 flex gap-2 shrink-0 overflow-x-auto" style={{ borderColor: "#E8E4DC", scrollbarWidth: "none" }}>
                        <button className="flex-1 py-2 rounded-xl text-xs font-medium border flex items-center justify-center gap-1.5 transition-all active:scale-95 shrink-0"
                          style={{ borderColor: "#E0DDD6", color: "#1A1A1A", background: "#FFFFFF" }}>
                          <FileText className="w-3.5 h-3.5" style={{ color: OLIVE }} /> 邀请发送简历
                        </button>
                        <button
                          onClick={() => setHrShowInterviewSheet(true)}
                          className="flex-1 py-2 rounded-xl text-xs font-medium border flex items-center justify-center gap-1.5 transition-all active:scale-95 shrink-0"
                          style={{ borderColor: "#E0DDD6", color: "#1A1A1A", background: "#FFFFFF" }}>
                          <Calendar className="w-3.5 h-3.5" style={{ color: OLIVE }} /> 安排面试
                        </button>
                        <button className="flex-1 py-2 rounded-xl text-xs font-medium border flex items-center justify-center gap-1.5 transition-all active:scale-95 shrink-0"
                          style={{ borderColor: "#FECACA", color: "#DC2626", background: "#FEF2F2" }}>
                          <XCircle className="w-3.5 h-3.5" /> 不感兴趣
                        </button>
                      </div>

                      {/* Messages */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ scrollbarWidth: "none" }}>
                        <div className="flex justify-center">
                          <span className="text-[10px] px-3 py-1 rounded-full" style={{ color: "#888780", background: "#EDEBE6" }}>已开启安全加密通道</span>
                        </div>
                        <div className="flex items-end gap-2">
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-[10px] font-bold text-white shrink-0" style={{ background: "#1A1A1A" }}>LH</div>
                          <div>
                            <div className="text-xs p-3 rounded-2xl rounded-bl-sm bg-white text-neutral-800 border border-neutral-100 shadow-sm" style={{ maxWidth: "80%" }}>
                              您好！我是李华，在字节跳动担任高级前端工程师4年，主导过多条核心业务从0到1的建设。看到贵司产品经理岗位后非常感兴趣，期望有机会进一步沟通！
                            </div>
                            <div className="text-[10px] mt-1" style={{ color: "#888780" }}>14:32</div>
                          </div>
                        </div>
                        {chatMsgs.map((m, i) => (
                          <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"} items-end gap-2`}>
                            {m.from === "hr" && (
                              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-[10px] text-white shrink-0" style={{ background: "#1A1A1A" }}>HR</div>
                            )}
                            <div className={`text-xs p-3 max-w-[75%] ${m.from === "me" ? "rounded-2xl rounded-br-sm text-white" : "rounded-2xl rounded-bl-sm bg-white text-neutral-800 border border-neutral-100 shadow-sm"}`}
                              style={m.from === "me" ? { background: OLIVE } : {}}>
                              {m.text}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Input bar */}
                      <div className="p-2.5 bg-white border-t flex items-center gap-2 shrink-0 h-16" style={{ borderColor: "#E8E4DC" }}>
                        <button
                          onClick={() => setHrAttachMenu(true)}
                          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all active:scale-90"
                          style={{ background: "#F0EDE6", borderColor: "transparent" }}
                        >
                          <span className="text-lg font-light leading-none" style={{ color: "#1A1A1A" }}>+</span>
                        </button>
                        <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendChat()}
                          placeholder="发送你的答复..."
                          className="flex-1 h-10 px-4 text-[13px] rounded-[20px] focus:outline-none"
                          style={{ background: "#EDEBE6" }} />
                        <button onClick={sendChat}
                          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white"
                          style={{ background: OLIVE }}>
                          <Send className="w-4 h-4" />
                        </button>
                      </div>

                      {/* HR Interview schedule sheet */}
                      {hrShowInterviewSheet && (
                        <>
                          <div className="absolute inset-0 bg-black/40 z-30" onClick={() => setHrShowInterviewSheet(false)} />
                          <div className="absolute bottom-16 inset-x-0 z-40 rounded-t-[20px] p-5 space-y-4" style={{ background: "#FFFFFF", height: 300 }}>
                            <h3 className="font-bold text-base" style={{ color: "#1A1A1A" }}>安排面试</h3>
                            <div className="space-y-2">
                              {["2025-01-22 周三 10:00", "2025-01-23 周四 14:30", "2025-01-24 周五 11:00"].map((slot) => (
                                <button key={slot} onClick={() => setHrShowInterviewSheet(false)}
                                  className="w-full text-left p-3 rounded-xl border text-sm font-medium transition-all hover:border-neutral-400"
                                  style={{ borderColor: "#E0DDD6", color: "#1A1A1A" }}>
                                  {slot}
                                </button>
                              ))}
                            </div>
                            <button
                              onClick={() => setHrShowInterviewSheet(false)}
                              className="w-full py-3 rounded-xl font-bold text-sm"
                              style={{ background: OLIVE_LIGHT, color: OLIVE_DARK }}
                            >确认时间</button>
                          </div>
                        </>
                      )}

                      {/* Contact options sheet */}
                      {hrContactSheet && (
                        <>
                          <div className="absolute inset-0 bg-black/40 z-30" onClick={() => setHrContactSheet(false)} />
                          <div className="absolute bottom-0 inset-x-0 z-40 rounded-t-[24px] px-5 pt-4 pb-8" style={{ background: "#FFFFFF" }}>
                            <div className="w-10 h-1 bg-neutral-200 rounded-full mx-auto mb-5" />
                            <h3 className="text-[15px] font-bold mb-4" style={{ color: "#1A1A1A" }}>联系方式</h3>
                            <div className="space-y-2">
                              {[
                                { icon: <PhoneCall className="w-5 h-5" />, label: "交换电话", sub: "分享手机号码" },
                                { icon: <MessageCircle className="w-5 h-5" />, label: "加微信", sub: "分享微信号" },
                              ].map((item) => (
                                <button
                                  key={item.label}
                                  onClick={() => setHrContactSheet(false)}
                                  className="w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all active:scale-[0.99]"
                                  style={{ borderColor: "#E0DDD6", background: "#FFFFFF" }}
                                >
                                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: OLIVE_LIGHT, color: OLIVE_DARK }}>
                                    {item.icon}
                                  </div>
                                  <div>
                                    <div className="text-sm font-semibold" style={{ color: "#1A1A1A" }}>{item.label}</div>
                                    <div className="text-[11px] mt-0.5" style={{ color: "#888780" }}>{item.sub}</div>
                                  </div>
                                  <ChevronRight className="w-4 h-4 ml-auto" style={{ color: "#E0DDD6" }} />
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      )}

                      {/* Attach menu */}
                      {hrAttachMenu && (
                        <>
                          <div className="absolute inset-0 bg-black/40 z-30" onClick={() => setHrAttachMenu(false)} />
                          <div className="absolute bottom-16 inset-x-0 z-40 rounded-t-[20px] pt-5 pb-6 flex items-center justify-center gap-10" style={{ background: "#FFFFFF", height: 120 }}>
                            {[
                              { icon: <Image className="w-6 h-6" />, label: "发送图片" },
                              { icon: <Mic className="w-6 h-6" />, label: "语音通话" },
                            ].map((a) => (
                              <button key={a.label} onClick={() => setHrAttachMenu(false)} className="flex flex-col items-center gap-2">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#F0EDE6", color: "#1A1A1A" }}>
                                  {a.icon}
                                </div>
                                <span className="text-[11px]" style={{ color: "#888780" }}>{a.label}</span>
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  <div className="flex-1 flex flex-col overflow-hidden px-4">
                    <h2 className="text-lg font-black my-3 select-none" style={{ color: "#1A1A1A" }}>消息沟通</h2>
                    <div className="flex-1 overflow-y-auto space-y-3" style={{ scrollbarWidth: "none" }}>
                      <div onClick={() => openChat("李华")}
                        className="bg-white p-4 rounded-2xl border shadow-sm flex items-center justify-between cursor-pointer" style={{ borderColor: "#E0DDD6" }}>
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="relative shrink-0">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-sm" style={{ background: "#1A1A1A" }}>LH</div>
                            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white flex items-center justify-center text-[8px] text-white font-bold" style={{ background: "#DC2626" }}>1</span>
                          </div>
                          <div className="overflow-hidden">
                            <h4 className="font-bold text-sm truncate" style={{ color: "#1A1A1A" }}>李华 · 高级前端工程师</h4>
                            <p className="text-xs truncate mt-0.5" style={{ color: "#888780" }}>您好，感谢您的邀请，我对这个机会很感兴趣！</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end shrink-0 pl-2">
                          <span className="text-[10px]" style={{ color: "#888780" }}>14:50</span>
                          <span className="mt-1 px-2 py-0.5 text-[10px] font-bold rounded-md" style={{ background: OLIVE_LIGHT, color: OLIVE_DARK }}>沟通中</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ══ HR PROFILE ══ */}
              {hrTab === "me" && (
                <div className="flex-1 overflow-y-auto px-4 pb-6 pt-2 min-h-0" style={{ scrollbarWidth: "none" }}>
                  <h2 className="text-xl font-black mb-3 select-none" style={{ color: "#1A1A1A" }}>我的档案</h2>

                  <ModeSwitcherPill />

                  <div className="bg-white p-5 rounded-2xl border shadow-sm text-center relative overflow-hidden mb-4" style={{ borderColor: "#E0DDD6" }}>
                    <button className="absolute top-3 right-3 p-1"><Edit3 className="w-4 h-4" style={{ color: "#888780" }} /></button>
                    <div className="w-16 h-16 rounded-full mx-auto mb-3 overflow-hidden ring-4" style={{ background: "#1A1A1A", ringColor: OLIVE_LIGHT }}>
                      <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=60" alt="" className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-bold text-lg" style={{ color: "#1A1A1A" }}>张丽敏 (HRBP)</h3>
                    <p className="text-xs mt-0.5" style={{ color: "#888780" }}>猎头顾问 · 专注互联网行业</p>
                    <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 text-xs font-semibold rounded-full border" style={{ background: `${OLIVE}15`, color: OLIVE, borderColor: `${OLIVE}30` }}>
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: OLIVE }} /> 正在招募优质人才
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                    {[
                      { val: "56", label: "已浏览" },
                      { val: "18", label: "已感兴趣" },
                      { val: "4", label: "双向匹配" },
                      { val: "2", label: "邀约成功", accent: true },
                    ].map((s) => (
                      <div key={s.label} className="py-3 px-1 rounded-xl border shadow-sm" style={{ background: s.accent ? OLIVE_LIGHT : "white", borderColor: "#E0DDD6" }}>
                        <div className="font-bold text-sm" style={{ color: s.accent ? OLIVE_DARK : "#1A1A1A" }}>{s.val}</div>
                        <div className="text-[9px] mt-1" style={{ color: s.accent ? OLIVE : "#888780" }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white p-4 rounded-2xl border shadow-sm" style={{ borderColor: "#E0DDD6" }}>
                    <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-3" style={{ color: "#888780" }}>
                      <BriefcaseBusiness className="w-3.5 h-3.5" /> 当前招募岗位
                    </h4>
                    {[
                      { role: "高级全栈工程师", status: "招募中", count: "3人" },
                      { role: "AI 产品经理", status: "急招", count: "1人" },
                    ].map((job) => (
                      <div key={job.role} className="flex items-center justify-between py-2.5 border-t" style={{ borderColor: "#F0EDE6" }}>
                        <span className="text-sm font-medium" style={{ color: "#1A1A1A" }}>{job.role}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px]" style={{ color: "#888780" }}>{job.count}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold" style={{ background: OLIVE_LIGHT, color: OLIVE_DARK }}>{job.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ── Bottom Nav (HR) ── */}
            <div className="grid grid-cols-5 shrink-0 select-none z-30" style={{ background: "#FFFFFF", borderTop: "0.5px solid #E8E4DC", height: 64, paddingBottom: 16 }}>
              {hrTabs.map((t) => {
                const active = hrTab === t.id;
                return (
                  <button key={t.id} onClick={() => setHrTab(t.id)}
                    className="flex flex-col justify-center items-center gap-1 relative transition-colors"
                    style={{ color: active ? "#1A1A1A" : "#888780" }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {t.id === "discover" && <Sparkles className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                      {t.id === "talent" && <Bookmark className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                      {t.id === "intent" && <ArrowLeftRight className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                      {t.id === "messages" && <MessageSquare className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                      {t.id === "me" && <User className="w-[22px] h-[22px]" strokeWidth={active ? 2 : 1.5} />}
                    </span>
                    <span className="text-[10px]" style={{ fontWeight: active ? 700 : 400 }}>{t.label}</span>
                    {t.id === "messages" && <span className="absolute top-2 right-[20%] w-1.5 h-1.5 rounded-full" style={{ background: "#EF4444" }} />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
