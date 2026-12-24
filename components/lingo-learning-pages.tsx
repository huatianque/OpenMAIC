'use client';

import { useMemo, useState } from 'react';
import {
  ArrowRight, BookOpen, Brain, CalendarDays, Clock3,
  Flame, Headphones, Languages, Mic2, Play, Search, SlidersHorizontal,
  Sparkles, Target, TrendingUp, Trophy,
} from 'lucide-react';
import { courses, weeklyMinutes, weekDays, type Course, type LanguageKey, type LessonKind } from './lingo-data';
import { CourseCard, EmptyState, ProgressBar, SectionHeading } from './lingo-shared';

export function CoursesPage({ language, onLanguageChange, onOpenCourse, onOpenPath, searchQuery, onSearch }: {
  language: LanguageKey;
  onLanguageChange: (language: LanguageKey) => void;
  onOpenCourse: (course: Course) => void;
  onOpenPath: () => void;
  searchQuery: string;
  onSearch: (value: string) => void;
}) {
  const [level, setLevel] = useState('全部等级');
  const [category, setCategory] = useState('全部方向');
  const filtered = useMemo(() => courses.filter((course) => {
    const languageMatch = course.language === language;
    const levelMatch = level === '全部等级' || course.level.includes(level);
    const categoryMatch = category === '全部方向' || course.category === category;
    const query = searchQuery.trim().toLowerCase();
    return languageMatch && levelMatch && categoryMatch && (!query || `${course.title}${course.subtitle}${course.category}`.toLowerCase().includes(query));
  }), [language, level, category, searchQuery]);

  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#96a198]">Course library</p><h1 className="font-serif text-[30px] font-semibold text-[#243f33]">分级课程</h1><p className="mt-2 text-sm text-[#839087]">循序渐进的课程体系，让每一次学习都有迹可循。</p></div>
        <div className="flex rounded-xl border border-[#e1e6de] bg-white p-1">
          {(['英语', '日语', '韩语'] as LanguageKey[]).map((item) => <button key={item} onClick={() => { onLanguageChange(item); setLevel('全部等级'); }} className={`rounded-lg px-4 py-2 text-xs font-medium transition-all ${language === item ? 'bg-[#294f3e] text-white' : 'text-[#78867c] hover:bg-[#f2f5ef]'}`}>{item === '英语' ? '🇬🇧' : item === '日语' ? '🇯🇵' : '🇰🇷'} {item}</button>)}
        </div>
      </div>

      <button onClick={onOpenPath} className="group relative mb-7 flex w-full flex-col justify-between gap-5 overflow-hidden rounded-[22px] bg-[#e8eee1] p-6 text-left sm:p-7 md:flex-row md:items-center">
        <div className="absolute -right-8 -top-20 size-64 rounded-full border-[36px] border-white/30" />
        <div className="relative flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#315c46] text-[#f0d388] shadow-md"><Sparkles className="size-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#7c8d7d]">Personalized path</p><h2 className="mt-1.5 font-serif text-xl font-semibold text-[#2c4d3c]">为你生成的 {language} 进阶路线</h2><p className="mt-2 text-xs leading-relaxed text-[#718174]">基于你的水平与目标，从当前阶段到流利表达，每一步都清晰。</p></div></div>
        <span className="relative flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-[#40634e] shadow-sm transition-transform group-hover:translate-x-1">查看我的路径<ArrowRight className="size-4" /></span>
      </button>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-[#e5e9e2] bg-white p-3 sm:flex-row sm:items-center">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-[#f6f7f3] px-3.5 py-2.5"><Search className="size-4 text-[#97a198]" /><input value={searchQuery} onChange={(e) => onSearch(e.target.value)} placeholder="搜索课程、主题或知识点" className="w-full bg-transparent text-xs text-[#3c5145] outline-none placeholder:text-[#a0aaa2]" /></label>
        <div className="flex items-center gap-2 overflow-x-auto">
          <SlidersHorizontal className="ml-1 size-4 shrink-0 text-[#9ba59d]" />
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-lg border border-[#e6eae3] bg-white px-3 py-2 text-[11px] text-[#64736a] outline-none"><option>全部等级</option>{language === '英语' ? <><option>A1</option><option>A2</option><option>B1</option></> : language === '日语' ? <><option>N5</option><option>N4</option><option>N3</option></> : <><option>TOPIK 1</option><option>TOPIK 2</option></>}</select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-[#e6eae3] bg-white px-3 py-2 text-[11px] text-[#64736a] outline-none"><option>全部方向</option><option>综合基础</option><option>生活口语</option><option>职场商务</option><option>影视文化</option><option>考试提升</option></select>
        </div>
      </div>

      <div className="mb-5 flex items-center justify-between"><p className="text-xs text-[#87938a]">共 <strong className="font-semibold text-[#3c5948]">{filtered.length}</strong> 门精选课程</p><span className="text-[10px] text-[#a0aaa2]">按推荐程度排序</span></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => <CourseCard key={course.id} course={course} onOpen={onOpenCourse} />)}
        {filtered.length === 0 && <EmptyState icon={<Search className="size-5" />} title="没有找到相关课程" description="试试其他关键词，或清除筛选条件。" />}
      </div>

      <section className="mt-10">
        <SectionHeading title="清晰的分级体系" eyebrow="Cefr & beyond" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { step: '01', name: language === '英语' ? 'A1 — A2 基础阶段' : language === '日语' ? 'N5 — N4 基础阶段' : 'TOPIK 1 — 2 基础阶段', desc: '建立发音与核心语法体系，能应对日常生活场景。', color: '#edf2e6' },
            { step: '02', name: language === '英语' ? 'B1 — B2 进阶阶段' : language === '日语' ? 'N3 — N2 进阶阶段' : 'TOPIK 3 — 4 进阶阶段', desc: '扩充主题词汇，就熟悉的话题进行连贯表达。', color: '#f3eee2' },
            { step: '03', name: language === '英语' ? 'C1 — C2 流利阶段' : language === '日语' ? 'N1 精通阶段' : 'TOPIK 5 — 6 精通阶段', desc: '理解复杂语境，自然、流利地进行专业表达。', color: '#e9edf0' },
          ].map((item) => <div key={item.step} className="rounded-[18px] border border-[#e5e9e1] bg-white p-5"><span className="font-serif text-xs font-semibold text-[#a0aaa1]">{item.step}</span><div className="mt-4 h-1 w-10 rounded-full bg-[#c9d6c2]" /><h3 className="mt-4 text-sm font-semibold text-[#3b5547]">{item.name}</h3><p className="mt-2 text-xs leading-relaxed text-[#8b968e]">{item.desc}</p></div>)}
        </div>
      </section>
    </div>
  );
}

const practiceModules: { kind: LessonKind; title: string; en: string; desc: string; meta: string; icon: typeof BookOpen; color: string; bg: string }[] = [
  { kind: 'vocabulary', title: '单词记忆', en: 'Vocabulary', desc: '科学间隔重复，结合图像与语境，让单词真正留下来。', meta: '今日 12 个新词 · 8 个待复习', icon: Brain, color: '#577a50', bg: '#e7efdf' },
  { kind: 'grammar', title: '语法练习', en: 'Grammar', desc: '在真实句子中理解语法，即时反馈每一个薄弱点。', meta: '当前单元：一般过去时', icon: Languages, color: '#85714d', bg: '#f3ecdc' },
  { kind: 'speaking', title: '口语跟读', en: 'Speaking', desc: '逐句跟读与 AI 发音反馈，从敢开口到说得好。', meta: '今日推荐：机场值机对话', icon: Mic2, color: '#a06f5f', bg: '#f3e4df' },
  { kind: 'listening', title: '听力训练', en: 'Listening', desc: '分级语料、精听拆解与听写练习，逐步听懂 native。', meta: '连续完成 6 天 · 正确率 86%', icon: Headphones, color: '#5e7b96', bg: '#e4ebf2' },
];

export function PracticePage({ onPractice, language }: { onPractice: (kind: LessonKind) => void; language: LanguageKey }) {
  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="mb-7"><p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#96a198]">Interactive practice</p><h1 className="font-serif text-[30px] font-semibold text-[#243f33]">互动练习</h1><p className="mt-2 text-sm text-[#839087]">听说并进，学练结合。选择一种方式开始今天的 {language} 训练。</p></div>
      <div className="grid gap-5 md:grid-cols-2">
        {practiceModules.map((module, index) => {
          const Icon = module.icon;
          return <button key={module.kind} onClick={() => onPractice(module.kind)} className="group relative overflow-hidden rounded-[22px] border border-[#e3e8df] bg-white p-6 text-left transition-all hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(43,65,53,0.08)] sm:p-7">
            <span className="absolute right-5 top-4 font-serif text-5xl font-semibold text-[#f2f4ef]">0{index + 1}</span>
            <span className="relative grid size-14 place-items-center rounded-[17px]" style={{ backgroundColor: module.bg, color: module.color }}><Icon className="size-6" /></span>
            <div className="relative mt-6 flex items-center gap-2"><h2 className="font-serif text-xl font-semibold text-[#314a3d]">{module.title}</h2><span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#a0a9a1]">{module.en}</span></div>
            <p className="relative mt-3 max-w-md text-xs leading-6 text-[#839087]">{module.desc}</p>
            <div className="relative mt-6 flex items-center justify-between border-t border-[#edf0ea] pt-4"><span className="text-[10px] text-[#89958c]">{module.meta}</span><span className="grid size-8 place-items-center rounded-full bg-[#f1f4ed] text-[#597460] transition-all group-hover:bg-[#315b46] group-hover:text-white"><Play className="ml-0.5 size-3.5 fill-current" /></span></div>
          </button>;
        })}
      </div>
      <section className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[22px] bg-[#2b5140] p-6 text-white sm:p-7">
          <div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.17em] text-white/50">Daily challenge</p><h2 className="mt-2 font-serif text-xl font-semibold">今日专项挑战</h2></div><span className="rounded-full bg-[#efca74] px-2.5 py-1 text-[9px] font-bold text-[#355341]">+50 XP</span></div>
          <p className="mt-3 text-xs leading-relaxed text-white/65">听一段关于城市漫步的对话，完成 5 道理解题。准备好了吗？</p>
          <div className="mt-6 flex items-center gap-4"><button onClick={() => onPractice('listening')} className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#345642]">接受挑战<ArrowRight className="size-3.5" /></button><span className="text-[10px] text-white/45">已有 1,286 人完成</span></div>
        </div>
        <div className="rounded-[22px] border border-[#e4e8e0] bg-white p-6"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[#f6efdf] text-[#b48640]"><Target className="size-5" /></span><div><h3 className="text-sm font-semibold text-[#3a5244]">本周练习目标</h3><p className="mt-1 text-[10px] text-[#98a198]">再完成 3 次即可达成</p></div></div><div className="mt-5 flex items-end justify-between"><span className="font-serif text-2xl font-semibold text-[#365142]">7 <span className="text-xs font-normal text-[#9ba49d]">/ 10 次</span></span><span className="text-[10px] text-[#829087]">正确率 86%</span></div><ProgressBar value={70} className="mt-3" color="#d2aa57" /></div>
      </section>
    </div>
  );
}

export function ProgressPage({ minutes, dailyGoal }: { minutes: number; dailyGoal: number }) {
  const [range, setRange] = useState('本周');
  const bars = range === '本周' ? weeklyMinutes : [132, 165, 140, 190];
  const labels = range === '本周' ? weekDays : ['第 1 周', '第 2 周', '第 3 周', '第 4 周'];
  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="mb-7 flex items-end justify-between"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#96a198]">Learning insights</p><h1 className="font-serif text-[30px] font-semibold text-[#243f33]">学习进度</h1><p className="mt-2 text-sm text-[#839087]">看见每一点积累，让进步成为继续坚持的动力。</p></div><div className="flex rounded-lg border border-[#e3e8df] bg-white p-1">{['本周', '本月'].map((item) => <button key={item} onClick={() => setRange(item)} className={`rounded-md px-3 py-1.5 text-[11px] ${range === item ? 'bg-[#e9efe4] font-semibold text-[#43614d]' : 'text-[#929d95]'}`}>{item}</button>)}</div></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: '累计学习时长', value: '48.6', unit: '小时', note: '本周 +3.2 小时', icon: Clock3, color: '#5c7f63', bg: '#eaf0e5' },
          { label: '连续学习', value: '12', unit: '天', note: '最长连续 21 天', icon: Flame, color: '#b67c43', bg: '#f7ecdf' },
          { label: '已掌握单词', value: '1,286', unit: '个', note: '本周新增 86 个', icon: BookOpen, color: '#607e98', bg: '#e7edf2' },
          { label: '获得经验值', value: '8,640', unit: 'XP', note: '超过 82% 学习者', icon: Trophy, color: '#9476a0', bg: '#eee8f1' },
        ].map((stat) => { const Icon = stat.icon; return <div key={stat.label} className="rounded-[19px] border border-[#e5e9e1] bg-white p-5"><div className="flex items-center justify-between"><span className="text-[11px] text-[#87948a]">{stat.label}</span><span className="grid size-8 place-items-center rounded-lg" style={{ backgroundColor: stat.bg, color: stat.color }}><Icon className="size-4" /></span></div><p className="mt-2 font-serif text-[28px] font-semibold text-[#2c4739]">{stat.value}<span className="ml-1.5 text-[11px] font-normal text-[#9aa49c]">{stat.unit}</span></p><p className="mt-2 text-[10px] text-[#89a080]">{stat.note}</p></div>; })}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <section className="rounded-[22px] border border-[#e4e8e0] bg-white p-6">
          <div className="flex items-start justify-between"><div><h2 className="font-serif text-lg font-semibold text-[#344e40]">学习时长趋势</h2><p className="mt-1 text-[10px] text-[#99a29b]">{range === '本周' ? '12 月 21 日 — 12 月 27 日' : '近四周学习数据'}</p></div><span className="flex items-center gap-1 rounded-full bg-[#edf3e8] px-2.5 py-1 text-[10px] font-semibold text-[#65835e]"><TrendingUp className="size-3" />18.4%</span></div>
          <div className="mt-7 flex h-[210px] gap-3">
            <div className="flex flex-col justify-between pb-7 text-right text-[9px] text-[#a2aaa3]"><span>60m</span><span>45m</span><span>30m</span><span>15m</span><span>0</span></div>
            <div className="relative flex flex-1 items-end justify-around gap-3 border-b border-[#e9ede5] bg-[repeating-linear-gradient(to_bottom,#edf0ea_0,#edf0ea_1px,transparent_1px,transparent_45px)]">
              {bars.map((value, index) => <div key={labels[index]} className="group relative flex h-full flex-1 flex-col items-center justify-end"><div className={`w-full max-w-9 rounded-t-lg transition-all group-hover:brightness-95 ${index === bars.length - 2 ? 'bg-[#deb45d]' : 'bg-[#8eab88]'}`} style={{ height: `${Math.min(value / (range === '本周' ? 60 : 220) * 175, 175)}px` }}><span className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-md bg-[#294b3b] px-2 py-1 text-[9px] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">{value} 分钟</span></div><span className="absolute -bottom-6 text-[9px] whitespace-nowrap text-[#99a29a]">{labels[index]}</span></div>)}
            </div>
          </div>
        </section>
        <section className="rounded-[22px] border border-[#e4e8e0] bg-white p-6"><h2 className="font-serif text-lg font-semibold text-[#344e40]">四项技能掌握度</h2><p className="mt-1 text-[10px] text-[#99a29b]">基于最近 30 天练习表现</p><div className="mt-6 space-y-5">{[
          { name: '词汇 Vocabulary', value: 82, color: '#66875f' }, { name: '听力 Listening', value: 76, color: '#6c8da4' }, { name: '口语 Speaking', value: 68, color: '#b7866d' }, { name: '语法 Grammar', value: 74, color: '#b59a59' },
        ].map((skill) => <div key={skill.name}><div className="mb-2 flex justify-between text-[11px]"><span className="text-[#64766a]">{skill.name}</span><span className="font-semibold text-[#415a4a]">{skill.value}%</span></div><ProgressBar value={skill.value} color={skill.color} /></div>)}</div><div className="mt-6 rounded-xl bg-[#f5f7f1] p-3 text-[10px] leading-relaxed text-[#7c8b7f]"><Sparkles className="mr-1.5 inline size-3 text-[#c19b4e]" />建议下周多安排口语练习，可提升综合能力。</div></section>
      </div>
      <section className="mt-5 rounded-[22px] border border-[#e4e8e0] bg-white p-6"><div className="flex items-center justify-between"><div><h2 className="font-serif text-lg font-semibold text-[#344e40]">学习足迹</h2><p className="mt-1 text-[10px] text-[#99a29b]">过去 12 周，你学习了 68 天</p></div><div className="flex items-center gap-1.5 text-[9px] text-[#9ba49d]">少{[0, 1, 2, 3, 4].map((v) => <span key={v} className="size-2.5 rounded-sm" style={{ backgroundColor: ['#edf0e9', '#dce8d5', '#b6cfaa', '#7fa374', '#446e52'][v] }} />)}多</div></div><div className="mt-5 grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-2">{Array.from({ length: 84 }, (_, i) => { const level = (i * 7 + i % 5) % 5; return <span key={i} title={`学习活跃度 ${level}`} className="size-3 min-w-3 rounded-[3px]" style={{ backgroundColor: ['#edf0e9', '#dce8d5', '#b6cfaa', '#7fa374', '#446e52'][level] }} />; })}</div><div className="mt-4 flex items-center gap-2 border-t border-[#edf0e9] pt-4 text-[11px] text-[#77867b]"><CalendarDays className="size-4 text-[#819a78]" />今日已学习 <strong className="text-[#3d5a47]">{minutes} 分钟</strong><span className="text-[#a1aaa3]">· 目标 {dailyGoal} 分钟</span></div></section>
    </div>
  );
}
