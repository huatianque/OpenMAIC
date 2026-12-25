'use client';

import { useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, CheckCircle2, ChevronRight, Headphones, Lightbulb, MessageCircle, Mic, Play, Sparkles, Square, Star, Volume2, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import type { Course, LanguageKey, LessonKind } from './lingo-data';
import { ModalShell } from './lingo-modals';
import { ProgressBar } from './lingo-shared';

const lessonTabs: { kind: LessonKind; name: string; icon: typeof BookOpen }[] = [
  { kind: 'vocabulary', name: '单词记忆', icon: BookOpen },
  { kind: 'grammar', name: '语法练习', icon: Lightbulb },
  { kind: 'speaking', name: '口语跟读', icon: MessageCircle },
  { kind: 'listening', name: '听力训练', icon: Headphones },
];

const vocabulary: Record<LanguageKey, { word: string; phonetic: string; meaning: string; example: string; translation: string }[]> = {
  英语: [
    { word: 'Wander', phonetic: '/ˈwɒn.dər/', meaning: 'v. 漫游，闲逛', example: 'We spent the afternoon wandering around the old town.', translation: '我们整个下午都在老城区闲逛。' },
    { word: 'Departure', phonetic: '/dɪˈpɑː.tʃər/', meaning: 'n. 出发，离开', example: 'Please check the departure time on your ticket.', translation: '请查看机票上的出发时间。' },
    { word: 'Destination', phonetic: '/ˌdes.tɪˈneɪ.ʃən/', meaning: 'n. 目的地', example: 'This little island is my favorite destination.', translation: '这座小岛是我最喜欢的目的地。' },
  ],
  日语: [
    { word: '散歩', phonetic: 'さんぽ · sanpo', meaning: 'n. 散步', example: '駅まで散歩しましょう。', translation: '我们散步去车站吧。' },
    { word: '出発', phonetic: 'しゅっぱつ · shuppatsu', meaning: 'n. 出发', example: 'あと十分で出発です。', translation: '还有十分钟出发。' },
    { word: '目的地', phonetic: 'もくてきち · mokutekichi', meaning: 'n. 目的地', example: '目的地に着きました。', translation: '已经到达目的地了。' },
  ],
  韩语: [
    { word: '여행', phonetic: 'yeo-haeng', meaning: 'n. 旅行', example: '주말에 여행을 가고 싶어요.', translation: '周末想去旅行。' },
    { word: '출발', phonetic: 'chul-bal', meaning: 'n. 出发', example: '기차가 곧 출발해요.', translation: '火车马上就要出发了。' },
    { word: '목적지', phonetic: 'mok-jeok-ji', meaning: 'n. 目的地', example: '목적지에 도착했어요.', translation: '已经到达目的地了。' },
  ],
};

const questions: Record<LanguageKey, { sentence: string; options: string[]; answer: number; tip: string; listening: string; listeningTip: string }> = {
  英语: { sentence: 'If it ___ tomorrow, we will stay at home.', options: ['rains', 'rain', 'rained', 'raining'], answer: 0, tip: '在 if 引导的条件状语从句中，常用一般现在时表示将来。主语 it 为第三人称单数，因此使用 rains。', listening: 'Excuse me, could you tell me how to get to the nearest subway station?', listeningTip: '说话人正在询问最近的地铁站在哪里。' },
  日语: { sentence: '駅まで歩いて 10 分 ___ かかります。', options: ['に', 'で', 'が', 'を'], answer: 2, tip: '表示“花费时间”时，常用「時間がかかります」，助词使用「が」。', listening: 'すみません、一番近い地下鉄の駅はどこですか。', listeningTip: '说话人正在询问最近的地铁站在哪里。' },
  韩语: { sentence: '내일 비가 ___ 집에 있을 거예요.', options: ['오면', '오고', '와서', '왔다'], answer: 0, tip: '「-(으)면」表示条件或假设，“如果明天下雨的话”。', listening: '실례합니다. 가장 가까운 지하철역이 어디예요?', listeningTip: '说话人正在询问最近的地铁站在哪里。' },
};

export function LessonModal({ course, initialKind, onClose, onComplete }: { course: Course; initialKind: LessonKind; onClose: () => void; onComplete: (minutes: number, xp: number) => void }) {
  const [kind, setKind] = useState<LessonKind>(initialKind);
  const [wordIndex, setWordIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [recording, setRecording] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [slow, setSlow] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const words = vocabulary[course.language];
  const word = words[wordIndex];
  const question = questions[course.language];

  const speak = (text: string, rate = 0.85) => {
    if (!('speechSynthesis' in window)) return toast.error('当前浏览器暂不支持语音播放');
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = course.language === '英语' ? 'en-US' : course.language === '日语' ? 'ja-JP' : 'ko-KR';
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  const changeKind = (next: LessonKind) => { setKind(next); setSelected(null); setFlipped(false); setScore(null); setFinished(false); };
  const finish = () => { onComplete(8, 50); setFinished(true); };
  const startRecording = async () => {
    if (recording) { recorder.current?.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      recorder.current = mediaRecorder;
      mediaRecorder.onstop = () => { stream.getTracks().forEach((track) => track.stop()); setRecording(false); setScore(88); };
      mediaRecorder.start(); setRecording(true); setScore(null);
    } catch { toast.error('请允许麦克风权限后再进行口语练习'); }
  };

  return (
    <ModalShell onClose={onClose} label={`${course.title}互动课程`} className="max-w-[980px]">
      <div className="flex items-center justify-between gap-4 bg-[#2b5140] px-6 py-5 pr-14 text-white sm:px-8">
        <div className="flex min-w-0 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-xl">{course.flag}</span><div className="min-w-0"><p className="text-[9px] uppercase tracking-[0.16em] text-white/50">{course.level} · Interactive lesson</p><h2 className="mt-1 truncate font-serif text-[17px] font-semibold">{course.title}</h2></div></div>
        <span className="hidden rounded-full bg-white/10 px-3 py-1.5 text-[10px] text-[#eed38e] sm:block">完成可得 +50 XP</span>
      </div>
      <div className="grid min-h-[590px] md:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="border-b border-[#e5e9e1] bg-[#f1f4ed] p-4 md:border-b-0 md:border-r md:p-5">
          <p className="hidden px-2 pb-3 text-[9px] font-bold uppercase tracking-[0.16em] text-[#9aa59c] md:block">本课学习模块</p>
          <div className="flex gap-2 overflow-x-auto md:flex-col">{lessonTabs.map((tab) => { const Icon = tab.icon; return <button key={tab.kind} onClick={() => changeKind(tab.kind)} className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-[11px] transition-all md:w-full ${kind === tab.kind ? 'bg-white font-semibold text-[#365b45] shadow-sm' : 'text-[#849288] hover:bg-white/60'}`}><Icon className="size-4" />{tab.name}{kind === tab.kind && <ChevronRight className="ml-auto hidden size-3 md:block" />}</button>; })}</div>
          <div className="mt-7 hidden rounded-xl bg-[#e7ede1] p-3.5 md:block"><p className="text-[10px] font-semibold text-[#5f775f]">学习小贴士</p><p className="mt-2 text-[9px] leading-5 text-[#879482]">每天少量多次，比一次学习很久更有效。别忘了大声读出来。</p></div>
        </aside>
        <main className="flex flex-col p-6 sm:p-8">
          {finished ? <div className="flex flex-1 flex-col items-center justify-center py-8 text-center"><div className="relative grid size-24 place-items-center rounded-full bg-[#f4ecd8] text-[#c39943]"><Star className="size-11 fill-current" /><Sparkles className="absolute -right-1 top-0 size-6" /></div><p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a29167]">Lesson completed</p><h3 className="mt-2 font-serif text-[27px] font-semibold text-[#2e4d3b]">完成得漂亮！</h3><p className="mt-3 max-w-sm text-xs leading-6 text-[#87948a]">你又向流利表达迈近了一步。本次学习进度已保存，明天也来见面吧。</p><div className="mt-6 flex gap-8"><div><p className="font-serif text-2xl font-semibold text-[#3b5b45]">+8</p><p className="mt-1 text-[9px] text-[#9da79f]">学习分钟</p></div><div className="w-px bg-[#e5e9e0]" /><div><p className="font-serif text-2xl font-semibold text-[#b38b3d]">+50</p><p className="mt-1 text-[9px] text-[#9da79f]">经验值 XP</p></div></div><button onClick={onClose} className="mt-8 rounded-xl bg-[#315943] px-7 py-3 text-xs font-semibold text-white">返回学习工作台</button></div> : <>
            <div className="flex items-center justify-between"><div><p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#9ca69e]">{lessonTabs.find((tab) => tab.kind === kind)?.name}</p><h3 className="mt-1.5 font-serif text-xl font-semibold text-[#314e3e]">{kind === 'vocabulary' ? '旅行核心词汇' : kind === 'grammar' ? '在语境中理解语法' : kind === 'speaking' ? '跟着母语者自然表达' : '捕捉对话中的关键信息'}</h3></div><span className="text-[10px] text-[#98a39a]">{kind === 'vocabulary' ? `${wordIndex + 1} / ${words.length}` : '1 / 1'}</span></div>
            <ProgressBar value={kind === 'vocabulary' ? ((wordIndex + 1) / words.length) * 100 : selected !== null || score !== null ? 80 : 20} color="#d6ad56" className="mt-4" />
            {kind === 'vocabulary' && <div className="flex flex-1 flex-col pt-6">
              <button onClick={() => setFlipped(!flipped)} className={`relative flex min-h-[290px] flex-1 flex-col items-center justify-center overflow-hidden rounded-[22px] border p-6 text-center transition-all ${flipped ? 'border-[#d7e0d1] bg-[#edf3e8]' : 'border-[#e2e7de] bg-white'}`}>
                <span className="absolute left-4 top-4 rounded-full bg-[#f1f4ed] px-2.5 py-1 text-[9px] text-[#91a094]">点击卡片{flipped ? '返回单词' : '查看释义'}</span>
                <span onClick={(e) => { e.stopPropagation(); speak(word.word); }} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') speak(word.word); }} className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-[#f3f5ef] text-[#66816b] hover:bg-[#e5eee0]"><Volume2 className="size-4" /></span>
                {!flipped ? <><p className="font-serif text-[42px] font-semibold tracking-tight text-[#2b4c3a]">{word.word}</p><p className="mt-3 text-sm text-[#8c9a8f]">{word.phonetic}</p><span className="mt-8 text-[10px] text-[#a2aaa4]">先想一想它的意思，再点击卡片</span></> : <><p className="font-serif text-[25px] font-semibold text-[#385642]">{word.meaning}</p><div className="my-5 h-px w-16 bg-[#d6e0d1]" /><p className="max-w-md font-serif text-[17px] leading-relaxed text-[#48634f]">{word.example}</p><p className="mt-2 text-xs text-[#8c998e]">{word.translation}</p></>}
              </button>
              <div className="mt-5 flex items-center justify-between gap-3"><button onClick={() => { setWordIndex((wordIndex - 1 + words.length) % words.length); setFlipped(false); }} className="rounded-xl border border-[#e0e5dc] px-4 py-2.5 text-[11px] text-[#829087]">上一个</button><button onClick={() => { if (wordIndex === words.length - 1) finish(); else { setWordIndex(wordIndex + 1); setFlipped(false); } }} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#315943] py-3 text-[11px] font-semibold text-white"><Check className="size-4" />认识了，继续<ArrowRight className="size-3.5" /></button></div>
            </div>}
            {(kind === 'grammar' || kind === 'listening') && <div className="flex flex-1 flex-col pt-7">
              {kind === 'listening' && <div className="mb-6 flex items-center gap-4 rounded-[18px] bg-[#2e5341] p-5 text-white"><button onClick={() => speak(question.listening, slow ? 0.6 : 0.85)} className="grid size-12 shrink-0 place-items-center rounded-full bg-[#efca72] text-[#345440] shadow-md transition-transform hover:scale-105"><Play className="ml-0.5 size-5 fill-current" /></button><div className="flex-1"><p className="text-xs font-semibold">点击播放对话</p><div className="mt-2 flex h-5 items-center gap-1">{Array.from({ length: 30 }, (_, i) => <span key={i} className="w-0.5 rounded-full bg-white/35" style={{ height: `${5 + ((i * 13) % 15)}px` }} />)}</div></div><button onClick={() => setSlow(!slow)} className={`rounded-lg px-2.5 py-1.5 text-[9px] ${slow ? 'bg-white/20 text-[#f0d38b]' : 'bg-white/10 text-white/65'}`}>0.6x</button></div>}
              <p className="text-[10px] font-semibold text-[#9a8b64]">{kind === 'grammar' ? '选择最合适的答案' : '说话人想要做什么？'}</p>
              <h4 className="mt-3 font-serif text-[20px] leading-relaxed text-[#3a5243]">{kind === 'grammar' ? question.sentence : '听录音，选择对话的主要内容。'}</h4>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">{(kind === 'grammar' ? question.options : ['询问最近的地铁站', '预订今晚的酒店', '购买一张火车票', '寻找附近的餐厅']).map((option, index) => { const correct = index === 0; const answered = selected !== null; return <button key={option} onClick={() => setSelected(index)} disabled={answered} className={`flex items-center gap-3 rounded-xl border p-3.5 text-left text-xs transition-all ${answered && correct ? 'border-[#87a47e] bg-[#edf4e8] text-[#456647]' : answered && selected === index ? 'border-[#d39b89] bg-[#faefeb] text-[#a56452]' : selected === index ? 'border-[#718f76] bg-[#edf2e8]' : 'border-[#e1e6dd] bg-white text-[#637369] hover:border-[#b9c9b6]'}`}><span className={`grid size-6 shrink-0 place-items-center rounded-full text-[10px] ${answered && correct ? 'bg-[#729368] text-white' : 'bg-[#f0f3ec] text-[#8d9a90]'}`}>{answered && correct ? <Check className="size-3.5" /> : String.fromCharCode(65 + index)}</span>{option}</button>; })}</div>
              {selected !== null && <div className={`mt-5 rounded-xl p-4 text-[11px] leading-relaxed ${selected === 0 ? 'bg-[#edf4e8] text-[#5c775b]' : 'bg-[#f8eee9] text-[#9c6c5c]'}`}><div className="mb-1 flex items-center gap-1.5 font-semibold">{selected === 0 ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}{selected === 0 ? '回答正确！' : '再想一想，正确答案已标出'}</div>{kind === 'grammar' ? question.tip : question.listeningTip}</div>}
              <button onClick={finish} disabled={selected === null} className="mt-auto ml-auto flex items-center gap-2 rounded-xl bg-[#315943] px-6 py-3 text-[11px] font-semibold text-white disabled:opacity-30">完成练习<ArrowRight className="size-3.5" /></button>
            </div>}
            {kind === 'speaking' && <div className="flex flex-1 flex-col pt-6"><div className="rounded-[22px] border border-[#e2e7de] bg-white p-6 text-center sm:p-8"><span className="rounded-full bg-[#edf2e8] px-3 py-1 text-[9px] font-medium text-[#6e876e]">Travel conversation · 01</span><h4 className="mt-6 font-serif text-[23px] leading-relaxed text-[#314f3d]">{course.language === '英语' ? 'Could you tell me how to get to the station?' : course.language === '日语' ? '駅までの行き方を教えていただけますか。' : '역까지 어떻게 가는지 알려 주시겠어요?'}</h4><p className="mt-3 text-xs text-[#929e95]">{course.language === '英语' ? '请问你能告诉我怎么去车站吗？' : course.language === '日语' ? 'えきまでのいきかたをおしえていただけますか。' : 'yeok-kka-ji eo-tteok-ke ga-neun-ji al-lyeo ju-si-gess-eo-yo?'}</p><button onClick={() => speak(course.language === '英语' ? 'Could you tell me how to get to the station?' : course.language === '日语' ? '駅までの行き方を教えていただけますか。' : '역까지 어떻게 가는지 알려 주시겠어요?')} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f0f3ec] px-4 py-2 text-[10px] font-medium text-[#607d66]"><Volume2 className="size-3.5" />播放母语示范</button></div>
              <div className="mt-5 flex flex-col items-center"><button onClick={startRecording} className={`grid size-16 place-items-center rounded-full text-white shadow-lg transition-all ${recording ? 'animate-pulse bg-[#bb7663] shadow-[#bb7663]/20' : 'bg-[#315943] shadow-[#315943]/20 hover:scale-105'}`}>{recording ? <Square className="size-5 fill-current" /> : <Mic className="size-6" />}</button><p className="mt-3 text-[11px] font-medium text-[#687a6d]">{recording ? '正在录音，再按一次结束' : score !== null ? '本次跟读已完成' : '点击麦克风，开始跟读'}</p><p className="mt-1 text-[9px] text-[#a0aaa2]">请尽量模仿示范的语音与语调</p></div>
              {score !== null && <div className="mt-5 flex items-center gap-5 rounded-xl bg-[#edf3e8] p-4"><span className="grid size-12 place-items-center rounded-full bg-white font-serif text-lg font-semibold text-[#557653]">{score}</span><div className="flex-1"><p className="text-[11px] font-semibold text-[#4d6b50]">很自然的表达！</p><p className="mt-1 text-[9px] text-[#869582]">发音清晰度 92 · 语调 86 · 流利度 86</p></div><button onClick={finish} className="rounded-lg bg-[#315943] px-4 py-2.5 text-[10px] font-semibold text-white">完成练习</button></div>}
            </div>}
          </>}
        </main>
      </div>
    </ModalShell>
  );
}
