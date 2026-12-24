export type LanguageKey = '英语' | '日语' | '韩语';
export type LessonKind = 'vocabulary' | 'grammar' | 'speaking' | 'listening';

export interface Course {
  id: number;
  language: LanguageKey;
  flag: string;
  title: string;
  subtitle: string;
  level: string;
  lessons: number;
  duration: string;
  progress: number;
  category: string;
  color: string;
  image: string;
  description: string;
}

export const languageMeta: Record<LanguageKey, { flag: string; greeting: string; course: string }> = {
  英语: { flag: '🇬🇧', greeting: 'Ready for today’s English?', course: '英语 · 自信开口' },
  日语: { flag: '🇯🇵', greeting: '今日も一緒に頑張りましょう！', course: '日语 · 轻松入门' },
  韩语: { flag: '🇰🇷', greeting: '오늘도 함께 공부해요!', course: '韩语 · 生活表达' },
};

export const courses: Course[] = [
  {
    id: 1,
    language: '英语',
    flag: '🇬🇧',
    title: '旅行英语：说走就走',
    subtitle: '从机场到街头，轻松应对真实旅行场景',
    level: 'A2 进阶',
    lessons: 24,
    duration: '6 周',
    progress: 68,
    category: '生活口语',
    color: '#dce9d4',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
    description: '掌握 300+ 旅行高频表达，在沉浸式对话中练习订房、问路、点餐与购物。',
  },
  {
    id: 2,
    language: '英语',
    flag: '🇬🇧',
    title: '职场沟通力训练营',
    subtitle: '会议、邮件与跨文化协作一站式提升',
    level: 'B1 中级',
    lessons: 32,
    duration: '8 周',
    progress: 32,
    category: '职场商务',
    color: '#e5dfce',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    description: '通过真实职场案例，提升会议发言、商务邮件与跨文化沟通能力。',
  },
  {
    id: 3,
    language: '日语',
    flag: '🇯🇵',
    title: '日语零基础启蒙',
    subtitle: '从五十音到第一句自然表达',
    level: 'N5 入门',
    lessons: 36,
    duration: '8 周',
    progress: 45,
    category: '综合基础',
    color: '#f1ddd5',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
    description: '图像记忆五十音，结合生活短句与发音规则，为日语学习打下扎实基础。',
  },
  {
    id: 4,
    language: '日语',
    flag: '🇯🇵',
    title: '漫游东京：生活日语',
    subtitle: '在咖啡馆、车站与商店里边逛边学',
    level: 'N4 初级',
    lessons: 28,
    duration: '6 周',
    progress: 12,
    category: '生活口语',
    color: '#eadce5',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80',
    description: '以东京一日漫游为线索，学习最地道的购物、交通与餐饮表达。',
  },
  {
    id: 5,
    language: '韩语',
    flag: '🇰🇷',
    title: '韩语发音第一课',
    subtitle: '40 音轻松记，开口就是地道韩语',
    level: 'TOPIK 1',
    lessons: 20,
    duration: '4 周',
    progress: 75,
    category: '综合基础',
    color: '#dce4ee',
    image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=900&q=80',
    description: '系统学习韩文字母与收音规则，通过口型示范和跟读训练建立标准发音。',
  },
  {
    id: 6,
    language: '韩语',
    flag: '🇰🇷',
    title: '韩剧里的日常表达',
    subtitle: '听懂高频台词，说出自然口语',
    level: 'TOPIK 2',
    lessons: 24,
    duration: '6 周',
    progress: 0,
    category: '影视文化',
    color: '#e4e0f0',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=900&q=80',
    description: '精选经典韩剧片段，拆解语音现象、文化背景与高频日常表达。',
  },
  {
    id: 7,
    language: '英语',
    flag: '🇬🇧',
    title: '英语语法轻松学',
    subtitle: '用图解和场景真正理解语法',
    level: 'A1 基础',
    lessons: 40,
    duration: '10 周',
    progress: 0,
    category: '考试提升',
    color: '#e5ead6',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
    description: '告别死记硬背，用视觉笔记和场景练习建立完整的英语语法体系。',
  },
  {
    id: 8,
    language: '日语',
    flag: '🇯🇵',
    title: 'JLPT N3 冲刺计划',
    subtitle: '词汇、语法、读解与听力科学备考',
    level: 'N3 中级',
    lessons: 48,
    duration: '12 周',
    progress: 0,
    category: '考试提升',
    color: '#efe3cf',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=900&q=80',
    description: '依据能力考大纲制定 12 周学习计划，搭配真题练习和薄弱项强化。',
  },
  {
    id: 9,
    language: '韩语',
    flag: '🇰🇷',
    title: '首尔生活生存指南',
    subtitle: '落地即用的高频生活会话',
    level: 'TOPIK 2',
    lessons: 26,
    duration: '6 周',
    progress: 0,
    category: '生活口语',
    color: '#dbe8e6',
    image: 'https://images.unsplash.com/photo-1546874177-9e664107314e?auto=format&fit=crop&w=900&q=80',
    description: '覆盖租房、交通、就医等生活场景，帮你在首尔自信沟通。',
  },
];

export const weeklyMinutes = [24, 38, 20, 46, 32, 18, 12];
export const weekDays = ['一', '二', '三', '四', '五', '六', '日'];

export const initialPosts = [
  {
    id: 1,
    name: '林小满',
    avatar: '/avatars/student1.svg',
    badge: '英语学习者',
    time: '12 分钟前',
    content: '坚持用影子跟读法练了两周，今天终于能不看字幕听懂这段播客了！把方法分享给正在练听力的朋友：先盲听，再看文本，最后脱稿跟读 🌱',
    tags: ['听力训练', '学习方法'],
    likes: 42,
    comments: 8,
    liked: false,
  },
  {
    id: 2,
    name: '佐藤 健',
    avatar: '/avatars/teacher.svg',
    badge: '日语达人',
    time: '1 小时前',
    content: '「頑張って」并不总是适合用来鼓励别人。对长辈或上级，用「応援しています」会更自然。语言里的分寸感，往往比语法更难，也更有趣。',
    tags: ['日语表达', '文化笔记'],
    likes: 67,
    comments: 12,
    liked: true,
  },
  {
    id: 3,
    name: 'Mina Kim',
    avatar: '/avatars/student2.svg',
    badge: '韩语学习 200 天',
    time: '3 小时前',
    content: '寻找本周一起练韩语口语的学习搭子！主题是“介绍我的城市”，每天 15 分钟，互相纠音，感兴趣的小伙伴留言吧。',
    tags: ['口语搭子', '韩语'],
    likes: 29,
    comments: 16,
    liked: false,
  },
];

export const achievements = [
  { icon: 'Flame', title: '坚持不懈', desc: '连续学习 7 天', earned: true, color: '#f1b94e' },
  { icon: 'MessageCircle', title: '勇敢开口', desc: '完成首次口语练习', earned: true, color: '#78a388' },
  { icon: 'BookOpen', title: '词汇新星', desc: '掌握 500 个单词', earned: true, color: '#6b8fb3' },
  { icon: 'Headphones', title: '金耳朵', desc: '完成 50 次听力训练', earned: true, color: '#a28bb4' },
  { icon: 'Users', title: '热心伙伴', desc: '帮助 10 位学习者', earned: true, color: '#c68b75' },
  { icon: 'Zap', title: '学习达人', desc: '累计学习 100 小时', earned: false, color: '#9b9b8e' },
  { icon: 'Crown', title: '全能学霸', desc: '四项技能达到 90%', earned: false, color: '#9b9b8e' },
  { icon: 'Globe2', title: '世界公民', desc: '学习 3 门语言课程', earned: false, color: '#9b9b8e' },
];
