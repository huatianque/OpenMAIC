'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BriefcaseBusiness, Check, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, Plane, Sparkles, User, X } from 'lucide-react';
import { toast } from 'sonner';
import type { LanguageKey } from './lingo-data';
import { ProgressBar } from './lingo-shared';

export function ModalShell({ children, onClose, label, className = '' }: { children: React.ReactNode; onClose: () => void; label: string; className?: string }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', close);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', close); };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14291f]/45 p-4 backdrop-blur-[5px]" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-label={label} className={`relative max-h-[92dvh] w-full overflow-y-auto rounded-[24px] bg-[#fbfcf8] shadow-[0_28px_90px_rgba(20,40,30,0.25)] animate-[modal-in_.25s_ease-out] ${className}`}>
        <button onClick={onClose} className="absolute right-4 top-4 z-20 grid size-8 place-items-center rounded-full bg-white/85 text-[#718077] shadow-sm transition-colors hover:bg-white hover:text-[#2f513f]" aria-label="关闭"><X className="size-4" /></button>
        {children}
      </div>
    </div>
  );
}

export function AuthModal({ initialMode, language, onClose, onSuccess }: { initialMode: 'login' | 'register'; language: LanguageKey; onClose: () => void; onSuccess: (name: string, email: string) => void }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (mode === 'register' && !name.trim()) return setError('请输入你的昵称');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('请输入有效的邮箱地址');
    if (password.length < 6) return setError('密码至少需要 6 位');
    const displayName = mode === 'register' ? name.trim() : email.split('@')[0];
    onSuccess(displayName, email);
    toast.success(mode === 'register' ? '注册成功，欢迎来到林语！' : `欢迎回来，${displayName}！`);
  };
  return (
    <ModalShell onClose={onClose} label={mode === 'login' ? '登录' : '注册'} className="max-w-[860px] overflow-hidden">
      <div className="grid min-h-[560px] md:grid-cols-[0.88fr_1.12fr]">
        <div className="relative hidden overflow-hidden bg-[#294f3e] p-9 text-white md:flex md:flex-col">
          <div className="absolute -left-16 -top-20 size-64 rounded-full border-[38px] border-white/[0.04]" /><div className="absolute -bottom-16 -right-16 size-64 rounded-full bg-[#dabb6c]/10 blur-xl" />
          <div className="relative flex items-center gap-2"><span className="grid size-8 place-items-center rounded-lg bg-white/10 font-serif text-lg text-[#edcf81]">林</span><span className="font-serif text-lg font-semibold tracking-widest">林语 LINGO</span></div>
          <div className="relative my-auto"><p className="font-serif text-[32px] font-medium leading-[1.45]">每一种语言，<br />都是一种新的<br /><span className="text-[#edcf81]">看世界的方式。</span></p><p className="mt-5 text-xs leading-6 text-white/55">加入全球 32,000+ 学习者，<br />在每一次开口中，发现更大的世界。</p></div>
          <div className="relative flex items-center gap-2 text-[10px] text-white/50"><span className="flex -space-x-2">{['EN', 'あ', '한'].map((item) => <span key={item} className="grid size-7 place-items-center rounded-full border-2 border-[#294f3e] bg-[#e9eee4] font-serif text-[9px] text-[#43604e]">{item}</span>)}</span>今天已有 8,629 人完成学习</div>
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#93a097]">Welcome to lingo</p>
          <h2 className="mt-2 font-serif text-[26px] font-semibold text-[#2a4637]">{mode === 'login' ? '很高兴再次见到你' : '开启你的语言之旅'}</h2>
          <p className="mt-2 text-xs text-[#8c9890]">{mode === 'login' ? '登录后同步你的课程、进度与成就。' : `创建账号，开始你的${language}学习之旅。`}</p>
          <div className="mt-6 flex rounded-xl bg-[#edf0e9] p-1"><button onClick={() => { setMode('login'); setError(''); }} className={`flex-1 rounded-lg py-2 text-xs font-medium ${mode === 'login' ? 'bg-white text-[#365642] shadow-sm' : 'text-[#8a968d]'}`}>登录</button><button onClick={() => { setMode('register'); setError(''); }} className={`flex-1 rounded-lg py-2 text-xs font-medium ${mode === 'register' ? 'bg-white text-[#365642] shadow-sm' : 'text-[#8a968d]'}`}>注册新账号</button></div>
          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === 'register' && <label className="block"><span className="mb-1.5 block text-[11px] font-medium text-[#68796e]">昵称</span><div className="flex items-center gap-2 rounded-xl border border-[#dfe5dc] bg-white px-3.5 focus-within:border-[#88a38b]"><User className="size-4 text-[#9aa59d]" /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="怎么称呼你？" className="h-11 min-w-0 flex-1 bg-transparent text-xs outline-none" /></div></label>}
            <label className="block"><span className="mb-1.5 block text-[11px] font-medium text-[#68796e]">邮箱</span><div className="flex items-center gap-2 rounded-xl border border-[#dfe5dc] bg-white px-3.5 focus-within:border-[#88a38b]"><Mail className="size-4 text-[#9aa59d]" /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className="h-11 min-w-0 flex-1 bg-transparent text-xs outline-none" /></div></label>
            <label className="block"><span className="mb-1.5 block text-[11px] font-medium text-[#68796e]">密码</span><div className="flex items-center gap-2 rounded-xl border border-[#dfe5dc] bg-white px-3.5 focus-within:border-[#88a38b]"><LockKeyhole className="size-4 text-[#9aa59d]" /><input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="至少 6 位字符" className="h-11 min-w-0 flex-1 bg-transparent text-xs outline-none" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="text-[#9ca69f]">{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></label>
            {error && <p className="rounded-lg bg-[#f9eae6] px-3 py-2 text-[11px] text-[#b26353]">{error}</p>}
            {mode === 'login' && <div className="flex justify-end"><button type="button" onClick={() => toast.info('密码重置链接将发送到你的邮箱')} className="text-[10px] text-[#79907e] hover:underline">忘记密码？</button></div>}
            <button className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#315943] text-xs font-semibold text-white shadow-md shadow-[#315943]/15 transition-all hover:bg-[#274c38] active:scale-[0.99]">{mode === 'login' ? '登录林语' : '创建我的账号'}<ArrowRight className="size-4" /></button>
          </form>
          <p className="mt-5 text-center text-[9px] leading-relaxed text-[#a0aaa2]">继续即表示你同意《用户协议》和《隐私政策》<br />学习数据将安全地保存在你的账号中。</p>
        </div>
      </div>
    </ModalShell>
  );
}

export function PathModal({ language, dailyGoal, onClose, onApply }: { language: LanguageKey; dailyGoal: number; onClose: () => void; onApply: (minutes: number) => void }) {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState('旅行交流');
  const [level, setLevel] = useState('有一点基础');
  const [minutes, setMinutes] = useState(dailyGoal);
  const goals = [{ name: '旅行交流', icon: Plane }, { name: '职场提升', icon: BriefcaseBusiness }, { name: '考试留学', icon: GraduationCap }];
  return (
    <ModalShell onClose={onClose} label="个性化学习路径" className="max-w-[650px]">
      <div className="p-7 sm:p-9">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8c9b90]"><Sparkles className="size-4 text-[#c39a47]" />AI learning path</div>
        <h2 className="mt-3 pr-8 font-serif text-[26px] font-semibold text-[#294737]">{step === 0 ? '为你定制专属学习路径' : '你的专属路径已生成'}</h2>
        <p className="mt-2 text-xs text-[#89968d]">{step === 0 ? '回答几个小问题，我们会根据你的目标安排每一步。' : `结合你的目标与当前水平，这是一条适合你的${language}进阶路线。`}</p>
        <div className="mt-5 flex items-center gap-3"><ProgressBar value={step === 0 ? 50 : 100} color="#d4ab54" /><span className="text-[10px] text-[#99a39b]">{step + 1} / 2</span></div>
        {step === 0 ? <div className="mt-7 space-y-6">
          <div><label className="mb-3 block text-xs font-semibold text-[#4d6254]">你学习{language}的主要目标是什么？</label><div className="grid grid-cols-3 gap-3">{goals.map((item) => { const Icon = item.icon; return <button key={item.name} onClick={() => setGoal(item.name)} className={`rounded-xl border p-3.5 text-center transition-all ${goal === item.name ? 'border-[#74937a] bg-[#edf3e8] text-[#3c6249]' : 'border-[#e0e6dc] bg-white text-[#86948a] hover:border-[#c6d4c4]'}`}><Icon className="mx-auto size-5" /><span className="mt-2 block text-[11px] font-medium">{item.name}</span></button>; })}</div></div>
          <div><label className="mb-3 block text-xs font-semibold text-[#4d6254]">你目前的语言水平</label><div className="flex flex-wrap gap-2">{['零基础', '有一点基础', '能日常交流'].map((item) => <button key={item} onClick={() => setLevel(item)} className={`rounded-full border px-4 py-2 text-[11px] ${level === item ? 'border-[#729078] bg-[#edf3e8] text-[#3e644d]' : 'border-[#e1e6dd] bg-white text-[#89958c]'}`}>{item}</button>)}</div></div>
          <div><div className="mb-3 flex justify-between"><label className="text-xs font-semibold text-[#4d6254]">每天可以投入多少时间？</label><span className="text-xs font-semibold text-[#ad873e]">{minutes} 分钟</span></div><input type="range" min="10" max="60" step="5" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="lingo-range w-full" aria-label="每日学习时长" /><div className="mt-2 flex justify-between text-[9px] text-[#a2aba4]"><span>轻松 10 分钟</span><span>沉浸 60 分钟</span></div></div>
          <button onClick={() => setStep(1)} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#315943] py-3.5 text-xs font-semibold text-white hover:bg-[#284c39]"><Sparkles className="size-4" />生成我的学习路径<ArrowRight className="size-4" /></button>
        </div> : <div className="mt-7">
          <div className="rounded-[18px] border border-[#e0e6dc] bg-white p-5"><div className="flex flex-wrap gap-2"><span className="rounded-full bg-[#edf2e8] px-3 py-1 text-[10px] text-[#5c795f]">{language} · {level}</span><span className="rounded-full bg-[#f5efdf] px-3 py-1 text-[10px] text-[#a28143]">{goal}</span><span className="rounded-full bg-[#edf0f2] px-3 py-1 text-[10px] text-[#6b8290]">每天 {minutes} 分钟</span></div><div className="mt-6 space-y-0">{[
            ['第 1—2 周', '打牢发音与核心表达', '每天 5 分钟词汇 + 5 分钟场景跟读'],
            ['第 3—5 周', '进入真实主题语境', `${goal}主题课程，配合听力与语法训练`],
            ['第 6—8 周', '从输入走向自信输出', 'AI 情景对话与每周一次综合挑战'],
          ].map(([time, title, desc], index) => <div key={time} className="relative flex gap-4 pb-6 last:pb-0"><div className="flex flex-col items-center"><span className={`grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${index === 0 ? 'bg-[#315943] text-white' : 'bg-[#e8eee3] text-[#658068]'}`}>{index + 1}</span>{index < 2 && <span className="h-full w-px bg-[#dfe6db]" />}</div><div className="pb-1"><span className="text-[9px] font-semibold uppercase tracking-wider text-[#b29860]">{time}</span><h3 className="mt-1 text-[13px] font-semibold text-[#425b4b]">{title}</h3><p className="mt-1.5 text-[10px] text-[#929e95]">{desc}</p></div></div>)}</div></div>
          <div className="mt-5 flex gap-3"><button onClick={() => setStep(0)} className="flex items-center justify-center gap-1.5 rounded-xl border border-[#dfe5db] px-4 text-xs text-[#77877b]"><ArrowLeft className="size-3.5" />重新选择</button><button onClick={() => { onApply(minutes); toast.success('学习路径已保存，今日计划已更新！'); }} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#315943] py-3.5 text-xs font-semibold text-white"><Check className="size-4" />采用这条学习路径</button></div>
        </div>}
      </div>
    </ModalShell>
  );
}
