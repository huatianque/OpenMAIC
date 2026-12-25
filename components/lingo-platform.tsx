'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell, BookOpen, ChartNoAxesColumnIncreasing, ChevronDown, Flame,
  LayoutDashboard, LogOut, Menu, MessageCircle, Search, Settings2,
  Target, Trophy, UserRound, UsersRound, X,
} from 'lucide-react';
import { toast } from 'sonner';
import { LingoDashboard } from './lingo-dashboard';
import { CoursesPage, PracticePage, ProgressPage } from './lingo-learning-pages';
import { AchievementsPage, CommunityPage } from './lingo-social-pages';
import { LessonModal } from './lingo-lesson';
import { AuthModal, PathModal } from './lingo-modals';
import { Logo, ProgressBar } from './lingo-shared';
import { courses, type Course, type LanguageKey, type LessonKind } from './lingo-data';

type ViewKey = 'home' | 'courses' | 'practice' | 'progress' | 'community' | 'achievements';
type AuthMode = 'login' | 'register';

const navigation: { group: string; items: { key: ViewKey; label: string; icon: typeof LayoutDashboard }[] }[] = [
  { group: '学习空间', items: [
    { key: 'home', label: '学习首页', icon: LayoutDashboard },
    { key: 'courses', label: '分级课程', icon: BookOpen },
    { key: 'practice', label: '互动练习', icon: Target },
    { key: 'progress', label: '学习进度', icon: ChartNoAxesColumnIncreasing },
  ] },
  { group: '一起成长', items: [
    { key: 'community', label: '学习社区', icon: UsersRound },
    { key: 'achievements', label: '成就中心', icon: Trophy },
  ] },
];

const viewNames: Record<ViewKey, string> = { home: '学习首页', courses: '分级课程', practice: '互动练习', progress: '学习进度', community: '学习社区', achievements: '成就中心' };

export default function LingoPlatform() {
  const [view, setView] = useState<ViewKey>('home');
  const [language, setLanguage] = useState<LanguageKey>('英语');
  const [lesson, setLesson] = useState<{ course: Course; kind: LessonKind } | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [pathOpen, setPathOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unread, setUnread] = useState(2);
  const [minutes, setMinutes] = useState(12);
  const [dailyGoal, setDailyGoal] = useState(30);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const displayName = user?.name || '小语';

  /* eslint-disable react-hooks/set-state-in-effect -- 挂载时恢复本地登录与学习数据 */
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('lingo-user');
      const savedProgress = localStorage.getItem('lingo-progress');
      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedProgress) {
        const data = JSON.parse(savedProgress);
        if (typeof data.minutes === 'number') setMinutes(data.minutes);
        if (typeof data.dailyGoal === 'number') setDailyGoal(data.dailyGoal);
      }
    } catch { /* 本地数据不可用时使用默认学习数据 */ }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const navigate = (next: ViewKey) => { setView(next); setMobileOpen(false); setNotificationsOpen(false); setProfileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const openCourse = (course: Course) => setLesson({ course, kind: 'vocabulary' });
  const openPractice = (kind: LessonKind) => {
    const course = courses.find((item) => item.language === language) ?? courses[0];
    setLesson({ course, kind });
  };
  const completeLesson = (addedMinutes: number) => {
    const next = minutes + addedMinutes;
    setMinutes(next);
    try { localStorage.setItem('lingo-progress', JSON.stringify({ minutes: next, dailyGoal })); } catch { /* ignore */ }
    toast.success('学习进度已保存，+50 XP');
  };
  const applyPath = (goal: number) => {
    setDailyGoal(goal); setPathOpen(false);
    try { localStorage.setItem('lingo-progress', JSON.stringify({ minutes, dailyGoal: goal })); } catch { /* ignore */ }
  };
  const signIn = (name: string, email: string) => {
    const next = { name, email }; setUser(next); setAuthMode(null);
    try { localStorage.setItem('lingo-user', JSON.stringify(next)); } catch { /* ignore */ }
  };
  const signOut = () => {
    setUser(null); setProfileOpen(false);
    try { localStorage.removeItem('lingo-user'); } catch { /* ignore */ }
    toast.success('已安全退出账号');
  };

  return (
    <div className="min-h-screen bg-[#f8f9f5] text-[#2f4539]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[232px] flex-col border-r border-[#e3e8df] bg-[#f4f6f0] px-4 py-6 lg:flex">
        <button onClick={() => navigate('home')} className="mb-8 px-2 text-left"><Logo /></button>
        <SidebarNavigation view={view} navigate={navigate} />
        <div className="mt-auto">
          <button onClick={() => navigate('achievements')} className="mb-4 block w-full rounded-[17px] border border-[#e1e6da] bg-[#ecefe4] p-4 text-left transition-colors hover:bg-[#e7ecde]">
            <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 text-[10px] font-semibold text-[#60725d]"><Flame className="size-3.5 text-[#c59842]" />本周学习挑战</span><span className="text-[9px] text-[#8b9784]">4/5 天</span></div>
            <ProgressBar value={80} color="#c5a050" className="mt-3 !bg-white/70" />
            <p className="mt-2.5 text-[9px] leading-relaxed text-[#909b88]">再学习 1 天，点亮「全勤学习者」</p>
          </button>
          {user ? <button onClick={() => setProfileOpen(!profileOpen)} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-white"><img src="/avatars/user.svg" alt="" className="size-9 rounded-full border border-[#e1e6dc] bg-white p-1" /><span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-[#415649]">{user.name}</span><span className="mt-1 block text-[9px] text-[#99a39a]">Lv.12 语言探索家</span></span><ChevronDown className="size-3.5 text-[#99a49b]" /></button> : <div className="rounded-xl border border-[#e1e6dc] bg-white p-3"><p className="text-[10px] font-medium text-[#6b7d6e]">登录同步你的学习旅程</p><button onClick={() => setAuthMode('login')} className="mt-2.5 w-full rounded-lg bg-[#315943] py-2 text-[10px] font-semibold text-white">登录 / 注册</button></div>}
        </div>
      </aside>

      <AnimatePresence>{mobileOpen && <><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} className="fixed inset-0 z-50 bg-[#172a20]/35 backdrop-blur-sm lg:hidden" /><motion.aside initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }} transition={{ type: 'spring', damping: 28, stiffness: 300 }} className="fixed inset-y-0 left-0 z-[60] flex w-[250px] flex-col bg-[#f4f6f0] p-5 lg:hidden"><div className="mb-7 flex items-center justify-between"><Logo /><button onClick={() => setMobileOpen(false)} className="grid size-8 place-items-center rounded-full bg-white" aria-label="关闭导航"><X className="size-4" /></button></div><SidebarNavigation view={view} navigate={navigate} /><div className="mt-auto">{user ? <p className="px-3 text-xs text-[#5b7161]">{user.name} · Lv.12</p> : <button onClick={() => { setMobileOpen(false); setAuthMode('login'); }} className="w-full rounded-xl bg-[#315943] py-3 text-xs text-white">登录 / 注册</button>}</div></motion.aside></>}</AnimatePresence>

      <div className="min-h-screen lg:ml-[232px]">
        <header className="sticky top-0 z-30 flex h-[70px] items-center gap-3 border-b border-[#e6eae2]/90 bg-[#fbfcf9]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <button onClick={() => setMobileOpen(true)} className="grid size-9 place-items-center rounded-lg text-[#62766a] hover:bg-[#edf1e8] lg:hidden" aria-label="打开导航"><Menu className="size-5" /></button>
          <div className="hidden items-center gap-2 text-[11px] sm:flex"><span className="text-[#a0aaa2]">学习空间</span><span className="text-[#c5ccc5]">/</span><span className="font-medium text-[#5a6f60]">{viewNames[view]}</span></div>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <label className={`hidden h-9 items-center gap-2 rounded-xl border border-[#e3e8df] bg-white px-3 transition-all md:flex ${view === 'courses' ? 'w-56' : 'w-48 focus-within:w-56'}`}><Search className="size-3.5 shrink-0 text-[#9ba69d]" /><input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') navigate('courses'); }} placeholder="搜索课程与知识" className="min-w-0 flex-1 bg-transparent text-[11px] outline-none placeholder:text-[#a8b0a9]" /><kbd className="rounded border border-[#e7ebe3] px-1 text-[8px] text-[#abb3ac]">↵</kbd></label>
            <span className="hidden items-center gap-1.5 rounded-full bg-[#f7efdd] px-3 py-2 text-[10px] font-semibold text-[#a47c3d] sm:flex"><Flame className="size-3.5 fill-[#dba648] text-[#dba648]" />12 天</span>
            <div className="relative"><button onClick={() => { setNotificationsOpen(!notificationsOpen); setProfileOpen(false); }} className="relative grid size-9 place-items-center rounded-full border border-[#e3e8df] bg-white text-[#738379] hover:text-[#345842]" aria-label="通知"><Bell className="size-4" />{unread > 0 && <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-[#c97961] ring-2 ring-white" />}</button>
              <AnimatePresence>{notificationsOpen && <motion.div initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} className="absolute right-0 top-12 w-[310px] overflow-hidden rounded-[18px] border border-[#e1e6de] bg-white shadow-[0_16px_50px_rgba(39,57,46,0.14)]"><div className="flex items-center justify-between border-b border-[#edf0e9] px-4 py-3"><h3 className="text-xs font-semibold text-[#3c5545]">通知</h3><button onClick={() => setUnread(0)} className="text-[9px] text-[#83968a]">全部已读</button></div><div className="divide-y divide-[#edf0e9]">{[
                { icon: Flame, title: '连续学习 12 天啦！', desc: '坚持很酷，今天也别忘了来学习。', color: '#f6ecdc' },
                { icon: MessageCircle, title: 'Mina 回复了你的评论', desc: '“这个发音技巧真的很有用…”', color: '#e8eef2' },
                { icon: Trophy, title: '本周挑战即将完成', desc: '再学习一天，即可获得 100 XP。', color: '#edf2e6' },
              ].map((item, index) => { const Icon = item.icon; return <button key={item.title} onClick={() => { setNotificationsOpen(false); navigate(index === 1 ? 'community' : index === 2 ? 'achievements' : 'home'); }} className="flex w-full gap-3 px-4 py-3.5 text-left hover:bg-[#fafbf8]"><span className="grid size-8 shrink-0 place-items-center rounded-lg" style={{ backgroundColor: item.color }}><Icon className="size-3.5 text-[#728273]" /></span><span><span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#4b5f51]">{item.title}{index < unread && <span className="size-1 rounded-full bg-[#c77d65]" />}</span><span className="mt-1 block text-[9px] text-[#98a199]">{item.desc}</span></span></button>; })}</div></motion.div>}</AnimatePresence>
            </div>
            {user ? <div className="relative"><button onClick={() => { setProfileOpen(!profileOpen); setNotificationsOpen(false); }} className="flex items-center gap-2 rounded-full border border-[#e2e7de] bg-white p-1 pr-2"><img src="/avatars/user.svg" alt="用户头像" className="size-7 rounded-full bg-[#edf2e8] p-0.5" /><span className="hidden max-w-16 truncate text-[10px] font-medium text-[#607267] sm:block">{user.name}</span><ChevronDown className="hidden size-3 text-[#9aa69d] sm:block" /></button><AnimatePresence>{profileOpen && <ProfileMenu name={user.name} email={user.email} onNavigate={navigate} onSignOut={signOut} />}</AnimatePresence></div> : <div className="flex items-center gap-1.5"><button onClick={() => setAuthMode('login')} className="rounded-lg px-2.5 py-2 text-[11px] font-medium text-[#677b6c] hover:bg-[#edf1e8]">登录</button><button onClick={() => setAuthMode('register')} className="rounded-lg bg-[#315943] px-3 py-2 text-[11px] font-semibold text-white shadow-sm hover:bg-[#294c39]">免费注册</button></div>}
          </div>
        </header>

        <main className="px-4 py-7 sm:px-6 sm:py-8 lg:px-8 lg:py-8">
          <AnimatePresence mode="wait"><motion.div key={view} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
            {view === 'home' && <LingoDashboard language={language} onLanguageChange={setLanguage} onOpenCourse={openCourse} onPractice={openPractice} onViewCourses={() => navigate('courses')} onOpenPath={() => setPathOpen(true)} onViewProgress={() => navigate('progress')} minutes={minutes} dailyGoal={dailyGoal} userName={displayName} />}
            {view === 'courses' && <CoursesPage language={language} onLanguageChange={setLanguage} onOpenCourse={openCourse} onOpenPath={() => setPathOpen(true)} searchQuery={searchQuery} onSearch={setSearchQuery} />}
            {view === 'practice' && <PracticePage onPractice={openPractice} language={language} />}
            {view === 'progress' && <ProgressPage minutes={minutes} dailyGoal={dailyGoal} />}
            {view === 'community' && <CommunityPage userName={displayName} />}
            {view === 'achievements' && <AchievementsPage />}
          </motion.div></AnimatePresence>
        </main>
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-[#e7ebe3] px-6 py-5 text-[9px] text-[#a0aaa2] sm:flex-row lg:px-8"><span>© 2026 林语 LINGO · 让每一种声音都被听见</span><span className="flex gap-4"><button onClick={() => toast.info('帮助中心正在为你准备更多学习指南')}>学习指南</button><button onClick={() => toast.info('反馈通道：hello@lingo.study')}>意见反馈</button><button onClick={() => toast.info('你的学习数据仅用于提供个性化服务')}>隐私保护</button></span></footer>
      </div>

      {lesson && <LessonModal course={lesson.course} initialKind={lesson.kind} onClose={() => setLesson(null)} onComplete={(addedMinutes) => completeLesson(addedMinutes)} />}
      {authMode && <AuthModal key={authMode} initialMode={authMode} language={language} onClose={() => setAuthMode(null)} onSuccess={signIn} />}
      {pathOpen && <PathModal language={language} dailyGoal={dailyGoal} onClose={() => setPathOpen(false)} onApply={applyPath} />}
    </div>
  );
}

function SidebarNavigation({ view, navigate }: { view: ViewKey; navigate: (view: ViewKey) => void }) {
  return <nav className="space-y-6">{navigation.map((group) => <div key={group.group}><p className="mb-2.5 px-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#a0aaa1]">{group.group}</p><div className="space-y-1">{group.items.map((item) => { const Icon = item.icon; const active = view === item.key; return <button key={item.key} onClick={() => navigate(item.key)} className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition-all ${active ? 'bg-[#e3eadb] font-semibold text-[#34553f]' : 'font-medium text-[#7e8c82] hover:bg-[#ebefe6] hover:text-[#516b57]'}`}>{active && <motion.span layoutId="nav-active" className="absolute left-0 h-4 w-[3px] rounded-r-full bg-[#4f7557]" />}<Icon className={`size-[17px] ${active ? 'text-[#476b4d]' : 'text-[#91a096]'}`} />{item.label}{item.key === 'community' && <span className="ml-auto size-1.5 rounded-full bg-[#d6a758]" />}</button>; })}</div></div>)}</nav>;
}

function ProfileMenu({ name, email, onNavigate, onSignOut }: { name: string; email: string; onNavigate: (view: ViewKey) => void; onSignOut: () => void }) {
  return <motion.div initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} className="absolute right-0 top-12 w-56 rounded-[16px] border border-[#e1e6dd] bg-white p-2 shadow-[0_16px_50px_rgba(39,57,46,0.14)]"><div className="border-b border-[#edf0e9] px-2.5 py-2.5"><p className="text-xs font-semibold text-[#42594a]">{name}</p><p className="mt-1 truncate text-[9px] text-[#9ca69e]">{email}</p></div><button onClick={() => onNavigate('progress')} className="mt-1 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] text-[#6f8074] hover:bg-[#f2f5ef]"><UserRound className="size-3.5" />我的学习档案</button><button onClick={() => onNavigate('achievements')} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] text-[#6f8074] hover:bg-[#f2f5ef]"><Trophy className="size-3.5" />我的成就</button><button onClick={() => toast.info('账号设置已采用最适合你的默认配置')} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] text-[#6f8074] hover:bg-[#f2f5ef]"><Settings2 className="size-3.5" />账号设置</button><button onClick={onSignOut} className="mt-1 flex w-full items-center gap-2 rounded-lg border-t border-[#edf0e9] px-2.5 py-2.5 text-[11px] text-[#aa7567] hover:bg-[#faf2ef]"><LogOut className="size-3.5" />退出登录</button></motion.div>;
}
