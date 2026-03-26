import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  Castle, 
  Repeat, 
  PenTool, 
  Target, 
  Moon, 
  Zap, 
  Trophy, 
  ChevronRight, 
  Home,
  Users,
  Layers,
  Calendar,
  BookOpen,
  Activity,
  Timer,
  Puzzle,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { 
  TECHNIQUES, 
  BONUS, 
  CHALLENGE, 
  TRAINING_PLAN, 
  VOCAB_SYSTEM, 
  IQ_EXERCISES, 
  FINAL_FORMULA,
  Technique 
} from './constants';

const IconMap: Record<string, React.ElementType> = {
  Brain,
  Castle,
  Repeat,
  PenTool,
  Target,
  Moon,
  Eye,
  Timer,
  Puzzle,
  Activity
};

type Page = 'home' | 'people' | 'general' | 'training' | 'exercises';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const peopleTechniques = TECHNIQUES.filter(t => t.category === 'person');
  const generalTechniques = TECHNIQUES.filter(t => t.category === 'general');

  const renderHome = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <header className="text-center space-y-4 py-12">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic">
          Miyangni <span className="text-orange-600">Ishlat</span>
        </h1>
        <p className="text-xl text-zinc-500 max-w-2xl mx-auto font-medium px-4">
          Xotirani kuchaytirish va samarali o'rganish bo'yicha eng kuchli texnikalar to'plami.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto px-4">
        <button 
          onClick={() => setCurrentPage('people')}
          className="group relative bg-zinc-900 text-white p-6 rounded-3xl overflow-hidden transition-transform hover:scale-[1.02] active:scale-95 text-left h-full"
        >
          <div className="relative z-10 space-y-3">
            <Users className="w-10 h-10 text-orange-500" />
            <h2 className="text-2xl font-bold uppercase italic">Olimlar</h2>
            <p className="text-zinc-400 text-sm">Einstein, Tesla, Feynman sirlari.</p>
          </div>
          <Brain className="absolute -right-4 -bottom-4 w-32 h-32 text-white opacity-5" />
        </button>

        <button 
          onClick={() => setCurrentPage('general')}
          className="group relative bg-white border-2 border-zinc-200 p-6 rounded-3xl overflow-hidden transition-transform hover:scale-[1.02] active:scale-95 text-left h-full"
        >
          <div className="relative z-10 space-y-3">
            <Layers className="w-10 h-10 text-orange-600" />
            <h2 className="text-2xl font-bold uppercase italic text-zinc-900">Umumiy</h2>
            <p className="text-zinc-500 text-sm">Takrorlash va uyqu texnikalari.</p>
          </div>
          <Zap className="absolute -right-4 -bottom-4 w-32 h-32 text-zinc-900 opacity-5" />
        </button>

        <button 
          onClick={() => setCurrentPage('training')}
          className="group relative bg-orange-600 text-white p-6 rounded-3xl overflow-hidden transition-transform hover:scale-[1.02] active:scale-95 text-left h-full"
        >
          <div className="relative z-10 space-y-3">
            <Calendar className="w-10 h-10 text-white" />
            <h2 className="text-2xl font-bold uppercase italic">7 Kunlik Plan</h2>
            <p className="text-orange-100 text-sm">Xotirani 2-3 baravar kuchaytiring.</p>
          </div>
          <Calendar className="absolute -right-4 -bottom-4 w-32 h-32 text-white opacity-10" />
        </button>

        <button 
          onClick={() => setCurrentPage('exercises')}
          className="group relative bg-white border-2 border-orange-600 p-6 rounded-3xl overflow-hidden transition-transform hover:scale-[1.02] active:scale-95 text-left h-full"
        >
          <div className="relative z-10 space-y-3">
            <Activity className="w-10 h-10 text-orange-600" />
            <h2 className="text-2xl font-bold uppercase italic text-zinc-900">IQ + Fokus</h2>
            <p className="text-zinc-500 text-sm">Miya uchun maxsus mashqlar.</p>
          </div>
          <Target className="absolute -right-4 -bottom-4 w-32 h-32 text-orange-600 opacity-5" />
        </button>
      </div>

      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-zinc-100 border-2 border-zinc-200 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8">
          <div className="bg-zinc-900 p-4 rounded-2xl text-white">
            <Zap className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-zinc-900 uppercase italic">Super Formula</h3>
            <p className="text-zinc-600 font-mono text-lg">{FINAL_FORMULA.formula}</p>
            <p className="text-orange-600 font-bold text-sm uppercase tracking-widest">{FINAL_FORMULA.result}</p>
          </div>
        </div>
      </section>
    </motion.div>
  );

  const renderTechniqueCard = (t: Technique) => {
    const Icon = IconMap[t.icon] || Brain;
    return (
      <motion.div 
        key={t.id}
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border-2 border-zinc-200 p-6 rounded-3xl space-y-4 hover:border-orange-500 transition-colors shadow-sm"
      >
        <div className="flex items-start justify-between">
          <div className="bg-zinc-100 p-3 rounded-2xl text-zinc-900">
            <Icon className="w-8 h-8" />
          </div>
          {t.person && (
            <span className="text-[10px] uppercase tracking-widest font-bold bg-zinc-900 text-white px-3 py-1 rounded-full">
              {t.person}
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-zinc-900 leading-tight">{t.title}</h3>
        <p className="text-zinc-600 text-sm leading-relaxed">{t.description}</p>
        
        {t.example && (
          <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
            <span className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Misol:</span>
            <p className="text-zinc-700 text-sm italic">{t.example}</p>
          </div>
        )}

        <div className="pt-2 border-t border-zinc-50">
          <p className="text-orange-600 text-xs font-bold uppercase tracking-tight">
            📌 Qoida: {t.rule}
          </p>
        </div>
      </motion.div>
    );
  };

  const renderTrainingPage = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-5xl mx-auto px-4 py-12 space-y-12"
    >
      <div className="space-y-4">
        <button onClick={() => setCurrentPage('home')} className="flex items-center text-zinc-400 hover:text-zinc-900 transition-colors font-bold uppercase text-xs tracking-widest">
          <Home className="w-4 h-4 mr-2" /> Orqaga
        </button>
        <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">7 Kunlik <span className="text-orange-600">Plan</span></h2>
        <p className="text-zinc-500 max-w-2xl font-medium">Xotirangizni 7 kunda yangi darajaga olib chiqing.</p>
      </div>

      <div className="space-y-6">
        {TRAINING_PLAN.map((item) => (
          <div key={item.day} className="flex gap-6 group">
            <div className="flex-none w-16 h-16 bg-zinc-900 text-white rounded-2xl flex flex-col items-center justify-center">
              <span className="text-[10px] uppercase font-bold opacity-50">Kun</span>
              <span className="text-2xl font-black">{item.day}</span>
            </div>
            <div className="flex-grow bg-white border-2 border-zinc-200 p-6 rounded-3xl group-hover:border-orange-500 transition-colors">
              <h3 className="text-xl font-bold mb-4 uppercase italic tracking-tight">{item.title}</h3>
              <ul className="space-y-2">
                {item.tasks.map((task, idx) => (
                  <li key={idx} className="flex items-center text-zinc-600 text-sm">
                    <CheckCircle2 className="w-4 h-4 mr-3 text-orange-500 flex-none" />
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderExercisesPage = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-5xl mx-auto px-4 py-12 space-y-16"
    >
      <div className="space-y-4">
        <button onClick={() => setCurrentPage('home')} className="flex items-center text-zinc-400 hover:text-zinc-900 transition-colors font-bold uppercase text-xs tracking-widest">
          <Home className="w-4 h-4 mr-2" /> Orqaga
        </button>
        <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">IQ + <span className="text-orange-600">Fokus</span></h2>
        <p className="text-zinc-500 max-w-2xl font-medium">Miyani rivojlantirish uchun kundalik mashqlar.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {IQ_EXERCISES.map((ex) => {
          const Icon = IconMap[ex.icon] || Activity;
          return (
            <div key={ex.id} className="bg-white border-2 border-zinc-200 p-8 rounded-3xl space-y-4">
              <div className="bg-orange-100 w-14 h-14 rounded-2xl flex items-center justify-center text-orange-600">
                <Icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold uppercase italic tracking-tight">{ex.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{ex.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="space-y-8">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter">Ingliz tili <span className="text-orange-600">Sistemasi</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {VOCAB_SYSTEM.map((step) => (
            <div key={step.step} className="bg-zinc-900 text-white p-6 rounded-3xl space-y-4 relative overflow-hidden">
              <span className="text-4xl font-black text-orange-600 opacity-20 absolute top-2 right-4 italic">{step.step}</span>
              <h4 className="text-lg font-bold uppercase italic leading-tight relative z-10">{step.title}</h4>
              <p className="text-zinc-400 text-xs leading-relaxed relative z-10">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderPeoplePage = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-5xl mx-auto px-4 py-12 space-y-12"
    >
      <div className="space-y-4">
        <button onClick={() => setCurrentPage('home')} className="flex items-center text-zinc-400 hover:text-zinc-900 transition-colors font-bold uppercase text-xs tracking-widest">
          <Home className="w-4 h-4 mr-2" /> Orqaga
        </button>
        <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">Olimlar <span className="text-orange-600">Usullari</span></h2>
        <p className="text-zinc-500 max-w-2xl font-medium">Buyuk daholar o'z miyalarini qanday boshqarganliklarini bilib oling.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {peopleTechniques.map(renderTechniqueCard)}
      </div>
    </motion.div>
  );

  const renderGeneralPage = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-5xl mx-auto px-4 py-12 space-y-12"
    >
      <div className="space-y-4">
        <button onClick={() => setCurrentPage('home')} className="flex items-center text-zinc-400 hover:text-zinc-900 transition-colors font-bold uppercase text-xs tracking-widest">
          <Home className="w-4 h-4 mr-2" /> Orqaga
        </button>
        <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">Umumiy <span className="text-orange-600">Texnikalar</span></h2>
        <p className="text-zinc-500 max-w-2xl font-medium">Ilmiy asoslangan va har qanday vaziyatda ish beruvchi usullar.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {generalTechniques.map(renderTechniqueCard)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
        <div className="bg-zinc-900 text-white p-8 rounded-[2rem] space-y-6 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="bg-orange-600 w-12 h-12 rounded-2xl flex items-center justify-center"><Zap className="w-6 h-6" /></div>
            <h3 className="text-3xl font-black uppercase italic tracking-tighter">{BONUS.title}</h3>
            <p className="text-zinc-400 leading-relaxed">{BONUS.description}</p>
            <p className="text-orange-400 font-bold text-sm uppercase tracking-widest">📌 {BONUS.rule}</p>
          </div>
          <Zap className="absolute -right-12 -bottom-12 w-64 h-64 text-white opacity-5" />
        </div>
        <div className="bg-orange-600 text-white p-8 rounded-[2rem] space-y-6 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="bg-white text-orange-600 w-12 h-12 rounded-2xl flex items-center justify-center"><Trophy className="w-6 h-6" /></div>
            <h3 className="text-3xl font-black uppercase italic tracking-tighter">{CHALLENGE.title}</h3>
            <div className="flex flex-wrap gap-2">
              {CHALLENGE.words.map(word => (
                <span key={word} className="bg-orange-500 px-3 py-1 rounded-full text-xs font-bold border border-orange-400">{word}</span>
              ))}
            </div>
            <p className="text-orange-100 leading-relaxed text-sm">{CHALLENGE.instruction}</p>
            <p className="text-white font-bold text-sm uppercase tracking-widest">📌 {CHALLENGE.rule}</p>
          </div>
          <Trophy className="absolute -right-12 -bottom-12 w-64 h-64 text-white opacity-10" />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-zinc-900 font-sans selection:bg-orange-200">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={() => setCurrentPage('home')} className="text-xl font-black tracking-tighter uppercase italic">
            Miyangni <span className="text-orange-600">Ishlat</span>
          </button>
          <div className="hidden md:flex gap-8">
            {(['people', 'general', 'training', 'exercises'] as Page[]).map(p => (
              <button 
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${currentPage === p ? 'text-orange-600' : 'text-zinc-400 hover:text-zinc-900'}`}
              >
                {p === 'people' ? 'Olimlar' : p === 'general' ? 'Umumiy' : p === 'training' ? 'Plan' : 'Mashqlar'}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && renderHome()}
          {currentPage === 'people' && renderPeoplePage()}
          {currentPage === 'general' && renderGeneralPage()}
          {currentPage === 'training' && renderTrainingPage()}
          {currentPage === 'exercises' && renderExercisesPage()}
        </AnimatePresence>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-zinc-200 text-center space-y-4">
        <p className="text-zinc-400 text-xs font-bold uppercase tracking-[0.2em]">Bilim - bu kuch. Uni to'g'ri o'rganing.</p>
        <div className="flex justify-center gap-4 text-zinc-300">
          <Brain className="w-4 h-4" /><Zap className="w-4 h-4" /><Target className="w-4 h-4" />
        </div>
      </footer>
    </div>
  );
}
