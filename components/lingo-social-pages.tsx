'use client';

import { useState } from 'react';
import {
  Award, BookOpen, Check, Crown, Flame, Globe2, Heart, Headphones, Lock,
  Medal, MessageCircle, MoreHorizontal, Search, Send, Share2,
  Trophy, Users, Zap,
} from 'lucide-react';
import { toast } from 'sonner';
import { achievements, initialPosts } from './lingo-data';
import { ProgressBar, SectionHeading } from './lingo-shared';

export function CommunityPage({ userName }: { userName: string }) {
  const [posts, setPosts] = useState(initialPosts);
  const [draft, setDraft] = useState('');
  const [tab, setTab] = useState('推荐');
  const [commentFor, setCommentFor] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [joined, setJoined] = useState<number[]>([1]);

  const publish = () => {
    if (!draft.trim()) return;
    setPosts((prev) => [{ id: Date.now(), name: userName, avatar: '/avatars/user.svg', badge: '语言探索者', time: '刚刚', content: draft.trim(), tags: ['学习日常'], likes: 0, comments: 0, liked: false }, ...prev]);
    setDraft('');
    toast.success('发布成功，和伙伴们一起进步吧！');
  };

  const toggleLike = (id: number) => setPosts((prev) => prev.map((post) => post.id === id ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) } : post));
  const addComment = (id: number) => {
    if (!comment.trim()) return;
    setPosts((prev) => prev.map((post) => post.id === id ? { ...post, comments: post.comments + 1 } : post));
    setComment(''); setCommentFor(null); toast.success('评论已发布');
  };

  return (
    <div className="mx-auto max-w-[1240px]">
      <div className="mb-7 flex items-end justify-between"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#96a198]">Learning community</p><h1 className="font-serif text-[30px] font-semibold text-[#243f33]">学习社区</h1><p className="mt-2 text-sm text-[#839087]">和 32,000+ 语言爱好者一起，分享灵感，也分享坚持。</p></div><span className="hidden items-center gap-2 rounded-full bg-[#e9f0e4] px-3 py-1.5 text-[10px] font-medium text-[#65805e] sm:flex"><span className="size-1.5 animate-pulse rounded-full bg-[#70a062]" />2,418 人在线</span></div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main>
          <div className="rounded-[20px] border border-[#e3e8df] bg-white p-4 sm:p-5">
            <div className="flex gap-3"><img src="/avatars/user.svg" alt="我的头像" className="size-10 rounded-full bg-[#eef2e9] p-1" /><div className="flex-1"><textarea value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={300} rows={3} placeholder="分享今天的学习收获、疑问或一个小小的进步…" className="w-full resize-none bg-transparent pt-2 text-[13px] leading-relaxed text-[#405447] outline-none placeholder:text-[#a2aba3]" /><div className="mt-2 flex items-center justify-between border-t border-[#edf0e9] pt-3"><div className="flex gap-1">{['英语', '日语', '韩语'].map((tag) => <button key={tag} onClick={() => setDraft((prev) => `${prev} #${tag}学习 `)} className="rounded-md px-2 py-1 text-[10px] text-[#87948b] hover:bg-[#f1f4ee] hover:text-[#56705d]">#{tag}学习</button>)}</div><button onClick={publish} disabled={!draft.trim()} className="flex items-center gap-1.5 rounded-lg bg-[#315943] px-3.5 py-2 text-[11px] font-semibold text-white transition-all hover:bg-[#254a37] disabled:cursor-not-allowed disabled:opacity-40"><Send className="size-3" />发布</button></div></div></div>
          </div>
          <div className="my-5 flex items-center justify-between"><div className="flex gap-1 rounded-xl bg-[#ecefe8] p-1">{['推荐', '最新', '关注'].map((item) => <button key={item} onClick={() => setTab(item)} className={`rounded-lg px-4 py-1.5 text-[11px] font-medium ${tab === item ? 'bg-white text-[#3b5c47] shadow-sm' : 'text-[#8a968d]'}`}>{item}</button>)}</div><button className="grid size-8 place-items-center rounded-lg text-[#8c998f] hover:bg-white"><Search className="size-4" /></button></div>
          <div className="space-y-4">
            {posts.map((post) => <article key={post.id} className="rounded-[20px] border border-[#e4e8e0] bg-white p-5 sm:p-6">
              <div className="flex items-center gap-3"><img src={post.avatar} alt="" className="size-10 rounded-full bg-[#f0f2ec] object-cover" /><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><h3 className="text-[13px] font-semibold text-[#3c5245]">{post.name}</h3><span className="rounded-full bg-[#eef3e9] px-2 py-0.5 text-[9px] text-[#71846b]">{post.badge}</span></div><p className="mt-1 text-[10px] text-[#a0a9a2]">{post.time}</p></div><button className="text-[#a0aaa2]"><MoreHorizontal className="size-4" /></button></div>
              <p className="mt-4 text-[13px] leading-7 text-[#59695f]">{post.content}</p>
              <div className="mt-3 flex flex-wrap gap-2">{post.tags.map((tag) => <span key={tag} className="text-[11px] font-medium text-[#65856e]">#{tag}</span>)}</div>
              <div className="mt-5 flex items-center gap-6 border-t border-[#edf0e9] pt-4"><button onClick={() => toggleLike(post.id)} className={`flex items-center gap-1.5 text-[11px] transition-colors ${post.liked ? 'text-[#c17667]' : 'text-[#8e9a91] hover:text-[#bd7b6b]'}`}><Heart className={`size-4 ${post.liked ? 'fill-current' : ''}`} />{post.likes}</button><button onClick={() => setCommentFor(commentFor === post.id ? null : post.id)} className="flex items-center gap-1.5 text-[11px] text-[#8e9a91] hover:text-[#5d7e68]"><MessageCircle className="size-4" />{post.comments}</button><button onClick={() => { navigator.clipboard?.writeText(post.content); toast.success('已复制分享内容'); }} className="ml-auto flex items-center gap-1.5 text-[11px] text-[#8e9a91] hover:text-[#5d7e68]"><Share2 className="size-3.5" />分享</button></div>
              {commentFor === post.id && <div className="mt-4 flex gap-2 rounded-xl bg-[#f6f7f3] p-2"><input autoFocus value={comment} onChange={(e) => setComment(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') addComment(post.id); }} placeholder="友善交流，一起成长…" className="min-w-0 flex-1 bg-transparent px-2 text-xs outline-none" /><button onClick={() => addComment(post.id)} className="rounded-lg bg-[#315943] px-3 py-2 text-[10px] text-white">回复</button></div>}
            </article>)}
          </div>
        </main>
        <aside className="space-y-5">
          <section className="rounded-[20px] border border-[#e4e8e0] bg-white p-5"><SectionHeading title="活跃学习小组" /><div className="space-y-4">{[
            { id: 1, name: '每日英语开口说', members: '2.4k', icon: 'EN', color: '#e7eedf' },
            { id: 2, name: '日语能力考互助社', members: '1.8k', icon: 'あ', color: '#f2e5df' },
            { id: 3, name: '韩剧韩语研究所', members: '3.1k', icon: '한', color: '#e4eaf0' },
          ].map((group) => <div key={group.id} className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl font-serif text-xs font-semibold text-[#54705d]" style={{ backgroundColor: group.color }}>{group.icon}</span><div className="min-w-0 flex-1"><h3 className="truncate text-[11px] font-semibold text-[#4b5f52]">{group.name}</h3><p className="mt-1 text-[9px] text-[#9ba59d]">{group.members} 位成员</p></div><button onClick={() => { setJoined((prev) => prev.includes(group.id) ? prev.filter((id) => id !== group.id) : [...prev, group.id]); toast.success(joined.includes(group.id) ? '已退出小组' : '欢迎加入学习小组！'); }} className={`rounded-lg px-2.5 py-1.5 text-[9px] font-medium ${joined.includes(group.id) ? 'bg-[#edf2e8] text-[#76906c]' : 'bg-[#345b45] text-white'}`}>{joined.includes(group.id) ? '已加入' : '+ 加入'}</button></div>)}</div></section>
          <section className="rounded-[20px] border border-[#e4e8e0] bg-white p-5"><SectionHeading title="本周学习之星" /><div className="space-y-4">{[
            ['苏晚', '2,860 XP', '/avatars/student3.svg'], ['陈默', '2,540 XP', '/avatars/thinker.svg'], ['Yuki', '2,210 XP', '/avatars/student2.svg'],
          ].map(([name, xp, avatar], index) => <div key={name} className="flex items-center gap-3"><span className={`w-4 font-serif text-xs font-semibold ${index === 0 ? 'text-[#d1a444]' : 'text-[#a1aaa2]'}`}>{index + 1}</span><img src={avatar} alt="" className="size-8 rounded-full bg-[#f0f2ec]" /><span className="flex-1 text-[11px] font-medium text-[#4d6153]">{name}</span><span className="text-[9px] font-semibold text-[#9b8757]">{xp}</span></div>)}</div><button className="mt-5 w-full rounded-lg border border-[#e5e9e1] py-2 text-[10px] text-[#7e8d82] hover:bg-[#f7f8f4]">查看完整榜单</button></section>
          <div className="rounded-[18px] bg-[#f0eadc] p-5 text-center"><span className="text-2xl">🌍</span><p className="mt-2 font-serif text-sm font-semibold text-[#695f4c]">语言不是围墙，是桥梁。</p><p className="mt-1 text-[9px] tracking-wide text-[#9a8e79]">Language is a bridge, not a wall.</p></div>
        </aside>
      </div>
    </div>
  );
}

const badgeIcons = { Flame, MessageCircle, BookOpen, Headphones, Users, Zap, Crown, Globe2 };

export function AchievementsPage() {
  const [claimed, setClaimed] = useState(false);
  return (
    <div className="mx-auto max-w-[1240px]">
      <div className="mb-7"><p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#96a198]">Milestones & rewards</p><h1 className="font-serif text-[30px] font-semibold text-[#243f33]">成就中心</h1><p className="mt-2 text-sm text-[#839087]">收集成长的闪光时刻，你的每一点坚持都值得被看见。</p></div>
      <section className="relative overflow-hidden rounded-[24px] bg-[#2b5140] p-7 text-white sm:p-8"><div className="absolute -right-16 -top-24 size-80 rounded-full border-[50px] border-white/[0.04]" /><div className="absolute bottom-0 right-32 size-36 rounded-full bg-[#d7b560]/10 blur-2xl" /><div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center"><div><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#e5c778]"><Medal className="size-4" />Current level</div><h2 className="mt-3 font-serif text-[30px] font-semibold">Lv. 12 <span className="ml-2 text-xl text-white/85">语言探索家</span></h2><p className="mt-2 text-xs text-white/55">再获得 1,360 XP 即可升级为「语言旅行家」</p><div className="mt-5 flex max-w-lg items-center gap-4"><ProgressBar value={76} color="#e6c36c" className="!h-2 !bg-white/10" /><span className="whitespace-nowrap text-[10px] text-white/60">8,640 / 10,000 XP</span></div></div><div className="flex shrink-0 gap-7 sm:gap-10"><div className="text-center"><Trophy className="mx-auto size-5 text-[#e4c575]" /><p className="mt-3 font-serif text-2xl font-semibold">5<span className="text-sm text-white/40"> / 8</span></p><p className="mt-1 text-[10px] text-white/50">已获徽章</p></div><div className="text-center"><Flame className="mx-auto size-5 text-[#e4c575]" /><p className="mt-3 font-serif text-2xl font-semibold">12<span className="ml-1 text-xs text-white/40">天</span></p><p className="mt-1 text-[10px] text-white/50">连续学习</p></div><div className="text-center"><Award className="mx-auto size-5 text-[#e4c575]" /><p className="mt-3 font-serif text-2xl font-semibold">Top 18<span className="text-sm text-white/40">%</span></p><p className="mt-1 text-[10px] text-white/50">本周排名</p></div></div></div></section>
      <section className="mt-8"><SectionHeading title="我的成就徽章" eyebrow="Badge collection" action="已获得 5 枚" /><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{achievements.map((badge) => { const Icon = badgeIcons[badge.icon as keyof typeof badgeIcons]; return <button key={badge.title} onClick={() => toast(badge.earned ? `已获得「${badge.title}」徽章` : `继续努力：${badge.desc}`, { description: badge.earned ? '这枚徽章记录着你的坚持与成长。' : '完成目标后即可点亮这枚徽章。' })} className={`group relative overflow-hidden rounded-[20px] border p-5 text-center transition-all hover:-translate-y-1 ${badge.earned ? 'border-[#e4e8e0] bg-white hover:shadow-lg' : 'border-dashed border-[#dfe4dc] bg-[#f4f5f1]'}`}><div className="relative mx-auto grid size-16 place-items-center rounded-full" style={{ backgroundColor: `${badge.color}20`, color: badge.color }}><div className="absolute inset-1 rounded-full border border-current opacity-20" /><Icon className="size-7" />{!badge.earned && <span className="absolute -bottom-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-white text-[#9da49b] shadow-sm"><Lock className="size-2.5" /></span>}</div><h3 className={`mt-4 text-[13px] font-semibold ${badge.earned ? 'text-[#43584b]' : 'text-[#9aa29a]'}`}>{badge.title}</h3><p className="mt-1.5 text-[10px] text-[#9ca59d]">{badge.desc}</p>{badge.earned && <span className="mt-3 inline-flex items-center gap-1 text-[9px] text-[#86a07b]"><Check className="size-2.5" />已点亮</span>}</button>; })}</div></section>
      <section className="mt-8"><SectionHeading title="本周挑战" eyebrow="Weekly quests" /><div className="grid gap-4 md:grid-cols-3">{[
        { title: '全勤学习者', desc: '本周学习 5 天', progress: 80, value: '4 / 5 天', xp: 100 },
        { title: '词汇收藏家', desc: '本周掌握 100 个单词', progress: 86, value: '86 / 100 个', xp: 120 },
        { title: '社群温暖星', desc: '发布 3 次友善评论', progress: 100, value: '3 / 3 次', xp: 80 },
      ].map((quest, index) => <div key={quest.title} className="rounded-[18px] border border-[#e4e8e0] bg-white p-5"><div className="flex items-center justify-between"><span className="grid size-9 place-items-center rounded-xl bg-[#f3efdf] text-[#ad8c4d]">{index === 0 ? <Flame className="size-4" /> : index === 1 ? <BookOpen className="size-4" /> : <Users className="size-4" />}</span><span className="rounded-full bg-[#f5f1e5] px-2 py-1 text-[9px] font-semibold text-[#b08b45]">+{quest.xp} XP</span></div><h3 className="mt-4 text-[13px] font-semibold text-[#42584a]">{quest.title}</h3><p className="mt-1 text-[10px] text-[#939e96]">{quest.desc}</p><div className="mt-4 flex items-center gap-3"><ProgressBar value={quest.progress} color={quest.progress === 100 ? '#d5aa50' : '#78936b'} /><span className="whitespace-nowrap text-[9px] text-[#8f9a91]">{quest.value}</span></div>{index === 2 && <button onClick={() => { if (!claimed) { setClaimed(true); toast.success('领取成功，80 XP 已到账！'); } }} disabled={claimed} className={`mt-4 w-full rounded-lg py-2 text-[10px] font-semibold ${claimed ? 'bg-[#edf1e9] text-[#90a087]' : 'bg-[#e7bd60] text-[#4d4b36] hover:bg-[#dfbc70]'}`}>{claimed ? '已领取' : '领取奖励'}</button>}</div>)}</div></section>
    </div>
  );
}
