'use client';

import { ArrowUpRight, ChevronRight, Clock3, Play } from 'lucide-react';
import type { Course } from './lingo-data';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[13px] bg-[#214f3d] text-white shadow-sm">
        <span className="absolute -right-2 -top-2 size-6 rounded-full bg-[#e3bc58]/70" />
        <svg viewBox="0 0 28 28" className="relative size-7" fill="none" aria-hidden="true">
          <path d="M6 22V9.5C6 6.5 8.2 5 11 5c3.5 0 4.2 3.2 4.2 6.2V22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 14c0-4.4 2.2-7 6-7 1.7 0 2.7.4 3.5 1" stroke="#f2cf77" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M4 22h20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-[23px] font-bold tracking-[0.08em] text-[#203c32]">林语</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#87948c]">LINGO</span>
          </div>
          <p className="mt-1.5 text-[9px] tracking-[0.2em] text-[#98a199]">让语言连接世界</p>
        </div>
      )}
    </div>
  );
}

export function ProgressBar({ value, color = '#376b53', className = '' }: { value: number; color?: string; className?: string }) {
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-[#e9ece6] ${className}`}>
      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(value, 100)}%`, backgroundColor: color }} />
    </div>
  );
}

export function SectionHeading({ title, eyebrow, action, onAction }: { title: string; eyebrow?: string; action?: string; onAction?: () => void }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#91a096]">{eyebrow}</p>}
        <h2 className="font-serif text-[21px] font-semibold tracking-tight text-[#233d32]">{title}</h2>
      </div>
      {action && (
        <button onClick={onAction} className="group flex items-center gap-1 text-xs font-medium text-[#74847a] transition-colors hover:text-[#2d654c]">
          {action}<ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      )}
    </div>
  );
}

export function CourseCard({ course, onOpen, featured = false }: { course: Course; onOpen: (course: Course, kind?: 'vocabulary') => void; featured?: boolean }) {
  return (
    <article className="group overflow-hidden rounded-[20px] border border-[#e6e9e2] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#cad6cc] hover:shadow-[0_16px_40px_rgba(38,65,51,0.09)]">
      <button onClick={() => onOpen(course)} className="relative block h-[158px] w-full overflow-hidden text-left">
        <img src={course.image} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#152d24]/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#365748] backdrop-blur-sm">{course.flag} {course.level}</span>
        <span className="absolute bottom-4 right-4 grid size-9 translate-y-2 place-items-center rounded-full bg-[#f2cb6b] text-[#284a3a] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"><Play className="ml-0.5 size-4 fill-current" /></span>
        <p className="absolute bottom-4 left-4 text-[10px] font-medium tracking-wide text-white/85">{course.category}</p>
      </button>
      <div className="p-5">
        <h3 className="truncate text-[15px] font-semibold text-[#263e34]">{course.title}</h3>
        <p className="mt-1.5 line-clamp-1 text-xs text-[#89948d]">{course.subtitle}</p>
        <div className="mt-4 flex items-center gap-3 text-[10px] text-[#8d9890]">
          <span>{course.lessons} 课时</span><span className="size-0.5 rounded-full bg-[#b9c1ba]" />
          <span className="flex items-center gap-1"><Clock3 className="size-3" />{course.duration}</span>
          {course.progress > 0 && <span className="ml-auto font-semibold text-[#4a765f]">{course.progress}%</span>}
        </div>
        {course.progress > 0 ? <ProgressBar value={course.progress} className="mt-2.5" /> : (
          <button onClick={() => onOpen(course)} className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-[#47745d]">了解课程<ArrowUpRight className="size-3" /></button>
        )}
      </div>
      {featured && <span className="sr-only">推荐课程</span>}
    </article>
  );
}

export function EmptyState({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="col-span-full flex min-h-64 flex-col items-center justify-center rounded-[20px] border border-dashed border-[#d9dfd6] bg-white/60 px-6 text-center">
      <div className="mb-3 grid size-12 place-items-center rounded-full bg-[#edf2ea] text-[#6b8674]">{icon}</div>
      <h3 className="font-medium text-[#365044]">{title}</h3>
      <p className="mt-1.5 text-xs text-[#8b978f]">{description}</p>
    </div>
  );
}
