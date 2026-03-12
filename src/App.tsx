import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Heart, 
  ShoppingBag, 
  BookOpen, 
  Mail, 
  User, 
  PawPrint, 
  Youtube, 
  Instagram, 
  Twitter,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Phone,
  Smile,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedType, setSelectedType] = useState('강아지');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const petData: Record<string, string[]> = {
    '강아지': ['말티즈', '푸들', '포메라니안', '치와와', '시츄', '비숑 프리제', '요크셔 테리어', '진돗개', '골든 리트리버', '웰시 코기', '기타'],
    '고양이': ['코리안 숏헤어', '페르시안', '러시안 블루', '샴', '스코티쉬 폴드', '뱅갈', '아비시니안', '먼치킨', '렉돌', '노르웨이 숲', '기타'],
    '파충류': ['비어디 드래곤', '레오파드 게코', '크레스티드 게코', '볼 파이톤', '콘 스네이크', '육지 거북', '반수생 거북', '카멜레온', '이구아나', '블루텅 스킨크', '기타'],
    '조류': ['앵무새(잉꼬)', '모란앵무', '왕관앵무', '코뉴어', '카나리아', '십자매', '문조', '금화조', '퀘이커', '회색앵무', '기타'],
    '소형동물': ['햄스터', '기니피그', '토끼', '고슴도치', '슈가글라이더', '페럿', '친칠라', '다람쥐', '저빌', '마우스', '기타']
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen selection:bg-furball-coral selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'glass py-3 md:py-4 shadow-md text-slate-900' : 'py-4 md:py-6 text-white'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer relative z-50">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-furball-yellow rounded-lg md:rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg">
              <PawPrint className="text-slate-900" size={20} />
            </div>
            <span className="font-black text-lg sm:text-2xl tracking-tight">퍼볼 카오스</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4 lg:gap-8 font-bold">
            <a href="#playground" className={`hover:text-furball-coral transition-colors ${!scrolled && !mobileMenuOpen ? 'drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]' : ''}`}>플레이그라운드</a>
            <a href="#story" className={`hover:text-furball-coral transition-colors ${!scrolled && !mobileMenuOpen ? 'drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]' : ''}`}>브랜드 스토리</a>
            <a href="#lounge" className={`hover:text-furball-coral transition-colors ${!scrolled && !mobileMenuOpen ? 'drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]' : ''}`}>라운지</a>
            <button className="bg-furball-yellow text-slate-900 px-4 lg:px-6 py-2 rounded-full hover:bg-white transition-all hover:scale-105 active:scale-95 font-black shadow-lg text-xs lg:text-base whitespace-nowrap">
              커뮤니티 가입하기
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden relative z-50 p-2 text-current"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-6 font-bold text-slate-900">
                <a href="#playground" onClick={() => setMobileMenuOpen(false)} className="text-lg hover:text-furball-coral">플레이그라운드</a>
                <a href="#story" onClick={() => setMobileMenuOpen(false)} className="text-lg hover:text-furball-coral">브랜드 스토리</a>
                <a href="#lounge" onClick={() => setMobileMenuOpen(false)} className="text-lg hover:text-furball-coral">라운지</a>
                <button className="bg-furball-yellow text-slate-900 px-6 py-4 rounded-2xl font-black shadow-lg">
                  커뮤니티 가입하기
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Placeholder Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-furball-bg z-10" />
          <img 
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=2069" 
            alt="Hero Background" 
            className="w-full h-full object-cover scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 glass-dark rounded-full text-sm font-semibold mb-6 tracking-wide uppercase">
              최고의 반려동물 커뮤니티
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black mb-4 md:mb-8 leading-[1.1] tracking-tighter">
              반려동물과 함께하는 <br />
              <span className="text-furball-yellow drop-shadow-lg">행복한 소동.</span>
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-white/90 max-w-none mb-6 md:mb-10 font-medium leading-relaxed px-2 sm:px-0">
              우다다부터 낮잠까지, 반려동물과 함께하는 <br /> 모든 소란스럽고 감동적인 순간을 함께합니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
              <button className="w-full sm:w-auto bg-furball-yellow text-slate-900 px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-base md:text-lg flex items-center justify-center gap-2 hover:bg-white transition-all hover:scale-105 whitespace-nowrap">
                탐색 시작하기 <ArrowRight size={18} />
              </button>
              <button className="w-full sm:w-auto glass-dark px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-base md:text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all whitespace-nowrap">
                <Play size={18} fill="currentColor" /> 최신 영상 보기
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-10 hidden lg:block"
        >
          <div className="glass p-4 rounded-2xl flex items-center gap-3">
            <div className="w-12 h-12 bg-furball-green rounded-full flex items-center justify-center">
              <Heart className="text-white" fill="white" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">활성 사용자</p>
              <p className="text-lg font-black text-slate-900">12.4k+</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Brand Story Section */}
      <section id="story" className="py-16 md:py-24 px-4 md:px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative w-full max-w-lg mx-auto lg:max-w-none"
          >
            <div className="absolute -top-10 -left-10 md:-top-20 md:-left-20 w-40 h-40 md:w-64 md:h-64 bg-furball-yellow/20 rounded-full blur-3xl" />
            <div className="relative z-10 bg-furball-yellow rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 aspect-square flex items-center justify-center overflow-hidden">
              {/* Mascot Placeholder */}
              <motion.div 
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="relative z-20 w-full h-full flex items-center justify-center"
              >
                <svg className="w-3/4 h-3/4" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="110" r="70" fill="#1E293B" />
                  <circle cx="70" cy="90" r="15" fill="white" />
                  <circle cx="130" cy="90" r="15" fill="white" />
                  <circle cx="70" cy="90" r="6" fill="#1E293B" />
                  <circle cx="130" cy="90" r="6" fill="#1E293B" />
                  <path d="M85 130C85 130 90 140 100 140C110 140 115 130 115 130" stroke="white" strokeWidth="6" strokeLinecap="round" />
                  <path d="M60 50L40 20" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
                  <path d="M140 50L160 20" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
                </svg>
              </motion.div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 leading-tight">
              우리는 반려동물의 <br /> <span className="text-furball-coral italic">언어</span>를 이해합니다.
            </h2>
            <p className="text-base md:text-lg text-slate-600 mb-6 md:mb-8 leading-relaxed">
              오늘날 우리는 조금은 소란스럽더라도 <br className="md:hidden" /> 반려동물과 함께하는 <br className="md:hidden" /> 삶이 <br className="hidden md:block lg:hidden" /> 더 행복하다고 믿는 전 세계 반려인들의 <br className="md:hidden" /> 커뮤니티가 되었습니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-10">
              <div className="p-5 md:p-6 rounded-2xl md:rounded-3xl bg-furball-bg border border-slate-100">
                <Sparkles className="text-furball-yellow mb-2 md:mb-3 mx-auto lg:mx-0" size={28} />
                <h3 className="font-bold text-lg md:text-xl mb-1">AI 스마트 팁</h3>
                <p className="text-xs md:text-sm text-slate-500">품종별 맞춤형 케어 조언을 제공합니다.</p>
              </div>
              <div className="p-5 md:p-6 rounded-2xl md:rounded-3xl bg-furball-bg border border-slate-100">
                <Heart className="text-furball-coral mb-2 md:mb-3 mx-auto lg:mx-0" size={28} />
                <h3 className="font-bold text-lg md:text-xl mb-1">구조 우선</h3>
                <p className="text-xs md:text-sm text-slate-500">수익금의 10%를 지역 유기견 보호소에 기부합니다.</p>
              </div>
            </div>
            <button className="group flex items-center justify-center lg:justify-start gap-3 font-bold text-base md:text-lg hover:text-furball-coral transition-colors mx-auto lg:mx-0">
              전체 스토리 보기 <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Playground Bento Grid */}
      <section id="playground" className="py-24 px-6 bg-furball-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">플레이그라운드</h2>
            <p className="text-sm md:text-base text-slate-500 font-medium px-4">최신 콘텐츠와 굿즈로 소란스러운 <br className="md:hidden" /> 일상을 즐겨보세요.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 h-auto md:h-[800px]">
            {/* YouTube Card */}
            <div className="sm:col-span-2 md:row-span-2 bento-card bg-slate-900 relative group min-h-[300px] sm:min-h-[400px] md:min-h-0">
              <img 
                src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=1000" 
                alt="Latest Video" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <div className="bg-red-600 text-white px-3 py-1 rounded-full text-[10px] md:text-xs font-bold flex items-center gap-1">
                    <Youtube size={14} /> 최신 영상
                  </div>
                  <div className="glass-dark p-2 md:p-3 rounded-full text-white">
                    <Play className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-2">2026 사료 도둑 대작전</h3>
                  <p className="text-sm md:text-base text-white/70 font-medium">버스터가 어떻게 스마트 급식기를 열었는지 확인해보세요.</p>
                </div>
              </div>
            </div>

            {/* Trending Goods */}
            <div className="sm:col-span-2 bento-card bg-furball-yellow p-6 md:p-8 flex flex-col justify-between group min-h-[200px] sm:min-h-0">
              <div className="flex justify-between items-start">
                <ShoppingBag size={32} className="text-slate-900 md:w-10 md:h-10" />
                <span className="font-black text-3xl md:text-4xl text-slate-900/10">SHOP</span>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-black mb-2">혼돈 방지 목줄</h3>
                <p className="text-sm md:text-base text-slate-800/70 font-medium mb-4">가장 인기 있는 튼튼한 장비가 재입고되었습니다.</p>
                <button className="bg-slate-900 text-white px-5 py-2 md:px-6 md:py-2.5 rounded-xl font-bold hover:bg-furball-coral transition-colors text-sm md:text-base">
                  지금 쇼핑하기
                </button>
              </div>
            </div>

            {/* Daily Diary */}
            <div className="bento-card bg-furball-coral p-6 md:p-8 text-white flex flex-col justify-between min-h-[150px] sm:min-h-0">
              <BookOpen size={28} className="md:w-8 md:h-8" />
              <div>
                <h3 className="text-lg md:text-xl font-black mb-1">일기 #402</h3>
                <p className="text-xs md:text-sm text-white/80">"오늘 진흙이 사실은 스파 트리트먼트라는 걸 배웠어요."</p>
              </div>
            </div>

            {/* Social Feed */}
            <div className="bento-card bg-white p-6 md:p-8 flex flex-col justify-between border border-slate-200 min-h-[150px] sm:min-h-0">
              <div className="flex gap-4">
                <Instagram size={20} className="text-slate-400 md:w-6 md:h-6" />
                <Twitter size={20} className="text-slate-400 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-slate-900 font-bold mb-2 text-sm md:text-base">50만 팔로워와 함께하세요</p>
                <div className="flex -space-x-3">
                  {[
                    "https://picsum.photos/seed/furball-user-1/100/100",
                    "https://picsum.photos/seed/furball-user-2/100/100",
                    "https://picsum.photos/seed/furball-user-3/100/100",
                    "https://picsum.photos/seed/furball-user-4/100/100"
                  ].map((url, i) => (
                    <img 
                      key={i}
                      src={url} 
                      className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white object-cover"
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-furball-yellow border-2 border-white flex items-center justify-center text-[8px] md:text-[10px] font-black">
                    +2k
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart DB Lounge (Form) */}
      <section id="lounge" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-furball-green/10 -z-10" />
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 md:p-16 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div className="text-center mb-8 md:mb-12">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-furball-green rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-lg shadow-furball-green/20">
                      <Sparkles className="text-white w-6 h-6 md:w-8 md:h-8" />
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 md:mb-4">우리 아이 맞춤 <br className="md:hidden" /> 케어 라운지</h2>
                    <p className="text-sm md:text-base text-slate-600 font-medium px-4">
                      프로필을 등록하고 AI 가 분석하는 <br className="lg:hidden" /> 맞춤형 건강 가이드와 <br className="md:hidden" /> 콘텐츠를 받아보세요.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-xs md:text-sm font-bold text-slate-500 ml-2">보호자 이름</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="text" 
                          placeholder="홍길동"
                          className="w-full bg-white/50 border border-slate-200 rounded-xl md:rounded-2xl py-3 md:py-4 pl-11 md:pl-12 pr-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-furball-green transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-xs md:text-sm font-bold text-slate-500 ml-2">보호자 연락처</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="tel" 
                          placeholder="010-0000-0000"
                          className="w-full bg-white/50 border border-slate-200 rounded-xl md:rounded-2xl py-3 md:py-4 pl-11 md:pl-12 pr-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-furball-green transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-xs md:text-sm font-bold text-slate-500 ml-2">이메일 주소</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="email" 
                          placeholder="example@email.com"
                          className="w-full bg-white/50 border border-slate-200 rounded-xl md:rounded-2xl py-3 md:py-4 pl-11 md:pl-12 pr-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-furball-green transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-xs md:text-sm font-bold text-slate-500 ml-2">반려동물 이름</label>
                      <div className="relative">
                        <Smile className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          required
                          type="text" 
                          placeholder="초코"
                          className="w-full bg-white/50 border border-slate-200 rounded-xl md:rounded-2xl py-3 md:py-4 pl-11 md:pl-12 pr-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-furball-green transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-xs md:text-sm font-bold text-slate-500 ml-2">반려동물 종류</label>
                      <div className="relative">
                        <PawPrint className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select 
                          value={selectedType}
                          onChange={(e) => setSelectedType(e.target.value)}
                          className="w-full bg-white/50 border border-slate-200 rounded-xl md:rounded-2xl py-3 md:py-4 pl-11 md:pl-12 pr-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-furball-green transition-all appearance-none"
                        >
                          {Object.keys(petData).map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-xs md:text-sm font-bold text-slate-500 ml-2">품종</label>
                      <div className="relative">
                        <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select className="w-full bg-white/50 border border-slate-200 rounded-xl md:rounded-2xl py-3 md:py-4 pl-11 md:pl-12 pr-4 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-furball-green transition-all appearance-none">
                          {petData[selectedType].map(breed => (
                            <option key={breed} value={breed}>{breed}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="md:col-span-2 mt-4">
                      <button 
                        type="submit"
                        className="w-full bg-slate-900 text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-lg md:text-xl hover:bg-furball-green transition-all hover:shadow-xl hover:shadow-furball-green/20 active:scale-[0.98]"
                      >
                        AI 맞춤 분석 시작하기
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 md:py-12"
                >
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-furball-green rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 shadow-2xl shadow-furball-green/40">
                    <CheckCircle2 className="text-white w-8 h-8 md:w-12 md:h-12" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black mb-3 md:mb-4">등록 완료!</h2>
                  <p className="text-base md:text-lg text-slate-600 font-medium mb-6 md:mb-8">
                    AI가 반려동물의 데이터를 분석 중입니다. <br />
                    반려동물 케어의 미래에 오신 것을 환영합니다.
                  </p>
                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="text-furball-green font-bold hover:underline text-sm md:text-base"
                  >
                    다른 반려동물 추가하기
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-furball-yellow rounded-lg flex items-center justify-center">
                  <PawPrint className="text-slate-900" size={18} />
                </div>
                <span className="font-bold text-xl">퍼볼 카오스</span>
              </div>
              <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                콘텐츠, 커뮤니티, 스마트 기술을 통해 인간과 반려동물 사이의 에너제틱하고 감동적인 유대를 축하합니다.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-furball-yellow hover:text-slate-900 transition-all">
                  <Youtube size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-furball-yellow hover:text-slate-900 transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-furball-yellow hover:text-slate-900 transition-all">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
            
            <div className="md:text-right">
              <h4 className="font-bold text-lg mb-6 tracking-widest uppercase">Explore</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#playground" className="hover:text-white transition-colors">플레이그라운드</a></li>
                <li><a href="#story" className="hover:text-white transition-colors">브랜드 스토리</a></li>
                <li><a href="#lounge" className="hover:text-white transition-colors">라운지</a></li>
                <li><a href="#" className="hover:text-white transition-colors">커뮤니티 가입하기</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
            <p className="text-center md:text-left">© 2024 퍼볼 카오스. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">개인정보 처리방침</a>
              <a href="#" className="hover:text-white transition-colors">이용약관</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
