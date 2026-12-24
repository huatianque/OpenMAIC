'use client';

import { useState } from 'react';
import {
  ArrowRight, BookOpen, Check, ChevronRight, CirclePlay, Flame, Headphones,
  MessageCircle, MoreHorizontal, Play, Plus, Sparkles, Star, Volume2,
} from 'lucide-react';
import { courses, languageMeta, weeklyMinutes, weekDays, type Course, type LanguageKey, type LessonKind } from './lingo-data';
import { CourseCard, ProgressBar, SectionHeading } from './lingo-shared';

interface DashboardProps {
  language: LanguageKey;
  onLanguageChange: (language: LanguageKey) => void;
  onOpenCourse: (course: Course) => void;
  onPractice: (kind: LessonKind) => void;
  onViewCourses: () => void;
  onOpenPath: () => void;
  onViewProgress: () => void;
  minutes: number;
  dailyGoal: number;
  userName: string;
}

const tasks: { kind: LessonKind; title: string; subtitle: string; duration: string; icon: typeof BookOpen; color: string; bg: string }[] = [
  { kind: 'vocabulary', title: '核心词汇记忆', subtitle: '旅行场景 · 12 个新词', duration: '8 分钟', icon: BookOpen, color: '#6c8c5e', bg: '#e8efdf' },
  { kind: 'listening', title: '精听训练', subtitle: '在酒店办理入住', duration: '6 分钟', icon: Headphones, color: '#7186a1', bg: '#e6ebf1' },
  { kind: 'speaking', title: 'AI 口语跟读', subtitle: '自然连读与语音语调', duration: '5 分钟', icon: MessageCircle, color: '#a87c62', bg: '#f2e9e1' },
];

export function LingoDashboard({ language, onLanguageChange, onOpenCourse, onPractice, onViewCourses, onOpenPath, onViewProgress, minutes, dailyGoal, userName }: DashboardProps) {
  const [completed, setCompleted] = useState<string[]>([]);
  const currentCourse = courses.find((course) => course.language === language) ?? courses[0];
  const recommended = courses.filter((course) => course.language === language).slice(0, 2);
  const extra = courses.find((course) => course.language !== language)!;
  const goalPercent = Math.min(Math.round((minutes / dailyGoal) * 100), 100);
  const maxMinutes = Math.max(...weeklyMinutes, minutes);

  const finishTask = (kind: LessonKind) => {
    if (!completed.includes(kind)) setCompleted((prev) => [...prev, kind]);
    onPractice(kind);
  };

  return (
    <div className="mx-auto max-w-[1440px]">
      <section className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#8b988f]">
            <span className="inline-block size-1.5 rounded-full bg-[#e5b957]" />
            {new Date().toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai', month: 'long', day: 'numeric', weekday: 'long' })}
          </div>
          <h1 className="font-serif text-[30px] font-semibold tracking-tight text-[#213e32] sm:text-[34px]">早上好，{userName} <span className="inline-block origin-bottom-right animate-[wave-hand_2.5s_ease-in-out_infinite]">👋</span></h1>
          <p className="mt-2 text-sm text-[#859289]">{languageMeta[language].greeting} <span className="mx-1.5 text-[#c1c8c1]">/</span> 今天也离目标更近一点。</p>
        </div>
        <div className="flex w-fit rounded-xl border border-[#e1e6de] bg-white p-1 shadow-sm">
          {(Object.keys(languageMeta) as LanguageKey[]).map((item) => (
            <button key={item} onClick={() => onLanguageChange(item)} className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-all ${language === item ? 'bg-[#294f3e] text-white shadow-sm' : 'text-[#738178] hover:bg-[#f2f5ef]'}`}>
              <span className="text-sm">{languageMeta[item].flag}</span>{item}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_310px]">
        <div className="relative min-h-[310px] overflow-hidden rounded-[24px] bg-[#285440] text-white shadow-[0_12px_36px_rgba(39,78,59,0.14)]">
          <div className="absolute inset-y-0 right-0 w-[48%] opacity-60" style={{ backgroundImage: `url(${currentCourse.image})`, backgroundSize: 'cover', backgroundPosition: 'center', maskImage: 'linear-gradient(to right, transparent, black 65%)' }} />
          <div className="absolute -bottom-24 -right-14 size-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-16 -right-4 size-52 rounded-full border border-white/10" />
          <div className="relative z-10 flex h-full max-w-[630px] flex-col p-7 sm:p-8">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/12 px-3 py-1 text-[10px] font-medium tracking-wide text-white/90">正在学习</span>
              <span className="text-[11px] text-white/60">{currentCourse.level} · 第 {Math.max(2, Math.round(currentCourse.lessons * currentCourse.progress / 100))} 课</span>
            </div>
            <h2 className="mt-6 font-serif text-[28px] font-semibold leading-tight tracking-wide sm:text-[32px]">{currentCourse.title}</h2>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/65">{currentCourse.subtitle}。下一课，让我们一起走进真实语境。</p>
            <div className="mt-7 flex max-w-md items-center gap-4">
              <ProgressBar value={currentCourse.progress} color="#f0cb70" className="!h-1.5 !bg-white/15" />
              <span className="text-xs font-semibold text-[#f2d488]">{currentCourse.progress}%</span>
            </div>
            <div className="mt-auto flex items-center gap-4 pt-6">
              <button onClick={() => onOpenCourse(currentCourse)} className="group flex items-center gap-2 rounded-xl bg-[#f2cc72] px-5 py-3 text-xs font-bold text-[#274b3b] shadow-lg shadow-black/10 transition-all hover:bg-[#f6d88f] active:scale-[0.98]">
                <Play className="size-4 fill-current" />继续学习<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </button>
              <span className="text-[11px] text-white/55">上次学到：At the airport</span>
            </div>
          </div>
          <div className="absolute bottom-7 right-8 hidden w-36 rotate-3 rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-md lg:block">
            <div className="flex items-center justify-between"><span className="text-[9px] uppercase tracking-widest text-white/65">Word of the day</span><Volume2 className="size-3 text-[#f2d488]" /></div>
            <p className="mt-2 font-serif text-lg font-semibold">Wander</p>
            <p className="mt-0.5 text-[10px] text-white/60">/ˈwɒn.dər/ · 漫游</p>
          </div>
        </div>

        <div className="flex flex-col rounded-[24px] border border-[#e5e9e1] bg-white p-6 shadow-[0_5px_20px_rgba(42,69,55,0.03)]">
          <div className="flex items-center justify-between">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#97a298]">Daily goal</p><h3 className="mt-1 font-serif text-lg font-semibold text-[#294438]">今日学习目标</h3></div>
            <button onClick={onOpenPath} className="grid size-8 place-items-center rounded-lg text-[#8d9990] transition-colors hover:bg-[#f2f5ef] hover:text-[#345e49]" aria-label="调整学习目标"><MoreHorizontal className="size-4" /></button>
          </div>
          <div className="my-5 flex items-center gap-5">
            <div className="relative grid size-[106px] shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(#dcad4f ${goalPercent * 3.6}deg, #edf0e9 0deg)` }}>
              <div className="grid size-[84px] place-items-center rounded-full bg-white text-center">
                <div><span className="font-serif text-[26px] font-semibold text-[#294638]">{minutes}</span><span className="text-xs text-[#9aa39c]"> / {dailyGoal}</span><p className="text-[9px] tracking-widest text-[#9aa39c]">分钟</p></div>
              </div>
            </div>
            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#64756a]"><span className="grid size-5 place-items-center rounded-full bg-[#fbf2df]"><Flame className="size-3 text-[#dc9c37]" /></span>连续学习 <strong className="ml-auto text-[#3d594a]">12 天</strong></div>
              <div className="flex items-center gap-2 text-xs text-[#64756a]"><span className="grid size-5 place-items-center rounded-full bg-[#edf2e8]"><Star className="size-3 text-[#75926a]" /></span>今日获得 <strong className="ml-auto text-[#3d594a]">80 XP</strong></div>
            </div>
          </div>
          <div className="rounded-xl bg-[#f6f7f2] p-3.5 text-[11px] leading-relaxed text-[#7d897f]">
            <span className="mr-1.5">🌿</span>{minutes >= dailyGoal ? '今日目标已完成，太棒了！' : `再学习 ${dailyGoal - minutes} 分钟即可完成目标，加油！`}
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">
        <div>
          <SectionHeading title="今日学习清单" eyebrow="Your daily plan" action="调整学习路径" onAction={onOpenPath} />
          <div className="overflow-hidden rounded-[20px] border border-[#e5e9e2] bg-white">
            {tasks.map((task, index) => {
              const Icon = task.icon;
              const isDone = completed.includes(task.kind);
              return (
                <button key={task.kind} onClick={() => finishTask(task.kind)} className="group flex w-full items-center gap-4 border-b border-[#edf0e9] p-4 text-left transition-colors last:border-0 hover:bg-[#fafbf8] sm:px-5">
                  <span className={`hidden w-5 font-serif text-xs sm:block ${isDone ? 'text-[#719079]' : 'text-[#b0b8b0]'}`}>0{index + 1}</span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-[13px]" style={{ backgroundColor: task.bg, color: task.color }}>{isDone ? <Check className="size-5" /> : <Icon className="size-5" />}</span>
                  <span className="min-w-0 flex-1"><span className={`block text-[13px] font-semibold ${isDone ? 'text-[#8a968c] line-through' : 'text-[#354d41]'}`}>{task.title}</span><span className="mt-1 block truncate text-[11px] text-[#939d95]">{task.subtitle}</span></span>
                  <span className="hidden text-[10px] text-[#9ba49d] sm:block">{task.duration}</span>
                  <span className="grid size-8 place-items-center rounded-full border border-[#e5e9e2] text-[#7d8d82] transition-all group-hover:border-[#d1dfd2] group-hover:bg-[#eaf1e6] group-hover:text-[#42674f]"><CirclePlay className="size-4" /></span>
                </button>
              );
            })}
          </div>
          <button onClick={onOpenPath} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#d8ded3] py-3 text-[11px] font-medium text-[#8a978d] transition-colors hover:border-[#b9cbb9] hover:bg-white hover:text-[#52705b]"><Plus className="size-3.5" />添加一项学习任务</button>
        </div>

        <div>
          <SectionHeading title="本周学习" action="详细报告" onAction={onViewProgress} />
          <div className="rounded-[20px] border border-[#e5e9e2] bg-white p-5">
            <div className="flex items-baseline justify-between"><div><span className="font-serif text-2xl font-semibold text-[#2d493c]">190</span><span className="ml-1 text-[10px] text-[#98a198]">分钟</span></div><span className="rounded-full bg-[#eef4e9] px-2 py-1 text-[9px] font-semibold text-[#68865c]">↑ 18% 较上周</span></div>
            <div className="mt-5 flex h-[82px] items-end justify-between gap-2">
              {weeklyMinutes.map((value, index) => (
                <div key={weekDays[index]} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className={`w-full max-w-5 rounded-t-md transition-all hover:opacity-75 ${index === 3 ? 'bg-[#d9ad52]' : 'bg-[#cbdac7]'}`} style={{ height: `${(value / maxMinutes) * 62}px` }} />
                  <span className="text-[9px] text-[#9ba49c]">{weekDays[index]}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 border-t border-[#edf0ea] pt-4">
              <div className="mb-2 flex items-center justify-between text-[11px]"><span className="text-[#6f7e74]">本周目标</span><span className="font-semibold text-[#3d5948]">190 / 240 分钟</span></div>
              <ProgressBar value={79} color="#d8ae55" />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-9">
        <SectionHeading title="为你精选" eyebrow="Picked for you" action="探索全部课程" onAction={onViewCourses} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...recommended, extra].slice(0, 3).map((course) => <CourseCard key={course.id} course={course} onOpen={onOpenCourse} featured />)}
        </div>
      </section>

      <button onClick={onOpenPath} className="group mt-8 flex w-full items-center gap-4 overflow-hidden rounded-[20px] border border-[#e3e8de] bg-[#f0f3e9] p-5 text-left transition-all hover:border-[#cbd8c7] sm:p-6">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#dfe9d7] text-[#527054]"><Sparkles className="size-5" /></span>
        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-[#385444]">不知道下一步学什么？</span><span className="mt-1 block text-xs text-[#839085]">花 1 分钟告诉我们你的目标，为你定制专属学习路径。</span></span>
        <span className="flex items-center gap-1 text-xs font-semibold text-[#52715b]">开始定制<ChevronRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
      </button>
    </div>
  );
}
