
import React, { useState } from 'react';
import { X, Music, Star, ArrowRight, Sparkles, Heart, RefreshCw } from 'lucide-react';
import { KPOP_IDOLS, KpopIdol } from '../../utils/kpopData';
import { saveQuizResult } from '../../utils/kpopStorage';

interface KpopLabProps {
  onClose: () => void;
}

const QUESTIONS = [
    {
        id: 'vibe',
        text: "Bạn thích phong cách nào trên sân khấu?",
        options: [
            { text: "Mạnh mẽ, Quyền lực (Girl Crush)", value: "GIRLCRUSH" },
            { text: "Trong sáng, Đáng yêu (High Teen)", value: "FRESH" },
            { text: "Sang trọng, Quý phái (Elegant)", value: "ELEGANT" },
            { text: "Bí ẩn, Ma mị (Dark Moody)", value: "MOODY" }
        ]
    },
    {
        id: 'note',
        text: "Nốt hương yêu thích của bạn?",
        options: [
            { text: "Hương Hoa (Ngọt ngào)", value: "FLORAL" },
            { text: "Hương Gỗ (Trầm ấm)", value: "WOODY" },
            { text: "Hương Trái Cây (Tươi mát)", value: "FRUITY" },
            { text: "Hương Phấn (Mềm mại)", value: "POWDERY" }
        ]
    }
];

export const KpopLab: React.FC<KpopLabProps> = ({ onClose }) => {
  const [step, setStep] = useState<'WELCOME' | 'QUIZ' | 'RESULT'>('WELCOME');
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [matchedIdol, setMatchedIdol] = useState<KpopIdol | null>(null);

  const handleStart = () => setStep('QUIZ');

  const handleAnswer = (value: string) => {
      const currentQ = QUESTIONS[quizIndex];
      const newAnswers = { ...answers, [currentQ.id]: value };
      setAnswers(newAnswers);

      if (quizIndex < QUESTIONS.length - 1) {
          setQuizIndex(quizIndex + 1);
      } else {
          // Analyze result
          analyzeResult(newAnswers);
      }
  };

  const analyzeResult = (finalAnswers: any) => {
      // Simple matching logic based on 'vibe'
      const vibe = finalAnswers['vibe'];
      const match = KPOP_IDOLS.find(idol => idol.concept === vibe) || KPOP_IDOLS[0];
      
      setMatchedIdol(match);
      setStep('RESULT');
      
      // Save result (fire and forget)
      saveQuizResult({
          accessCode: 'TEMP', // In real app, pass actual code
          clientName: 'K-Pop Fan',
          timestamp: new Date().toISOString(),
          answers: finalAnswers,
          recommendedIdolId: match.id
      });
  };

  return (
    <div className="fixed inset-0 z-[12000] bg-[#0a0a0a] flex flex-col font-['Be_Vietnam_Pro'] text-white overflow-hidden">
        
        {/* Header */}
        <div className="p-6 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-pink-500/20">
            <div className="flex items-center gap-3">
                <div className="bg-pink-600 p-2 rounded-lg text-white">
                    <Music size={20} />
                </div>
                <div>
                    <h2 className="font-bold text-lg tracking-wider text-pink-500">THE LAB: K-POP</h2>
                    <p className="text-[0.6rem] text-gray-400 uppercase tracking-widest">Olfactory Idol Match</p>
                </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} />
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
            {/* Background Decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
            </div>

            {step === 'WELCOME' && (
                <div className="text-center max-w-lg animate-in zoom-in duration-500">
                    <Star size={48} className="mx-auto text-pink-500 mb-6 animate-spin-slow" />
                    <h1 className="text-4xl md:text-6xl font-black mb-6 italic tracking-tighter">
                        FIND YOUR <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">SCENT IDOL</span>
                    </h1>
                    <p className="text-gray-400 mb-10 text-sm md:text-base leading-relaxed">
                        Khám phá mùi hương đại diện cho thần tượng K-Pop bên trong bạn. 
                        Phân tích dựa trên phong cách, khí chất và sở thích cá nhân.
                    </p>
                    <button 
                        onClick={handleStart}
                        className="group bg-white text-black px-10 py-4 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-pink-500 hover:text-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center gap-3 mx-auto"
                    >
                        Bắt đầu Quiz <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            )}

            {step === 'QUIZ' && (
                <div className="w-full max-w-xl animate-in slide-in-from-right duration-500">
                    <div className="mb-8 flex justify-between items-end">
                        <span className="text-pink-500 font-bold text-xl">0{quizIndex + 1}</span>
                        <span className="text-gray-600 text-xs uppercase tracking-widest">Question {quizIndex + 1}/{QUESTIONS.length}</span>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-tight">
                        {QUESTIONS[quizIndex].text}
                    </h2>

                    <div className="space-y-4">
                        {QUESTIONS[quizIndex].options.map((opt, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleAnswer(opt.value)}
                                className="w-full text-left p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-pink-600 hover:border-pink-500 transition-all group flex justify-between items-center"
                            >
                                <span className="font-medium text-gray-200 group-hover:text-white">{opt.text}</span>
                                <div className="w-4 h-4 rounded-full border border-white/30 group-hover:bg-white transition-colors"></div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 'RESULT' && matchedIdol && (
                <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in duration-700">
                    {/* Idol Image */}
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                        <img src={matchedIdol.image} alt={matchedIdol.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                        <div className="absolute bottom-6 left-6">
                            <p className="text-pink-500 font-bold tracking-widest text-xs mb-1">{matchedIdol.group}</p>
                            <h2 className="text-4xl font-black italic">{matchedIdol.name}</h2>
                        </div>
                    </div>

                    {/* Info */}
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center gap-2 text-pink-500 mb-4">
                                <Sparkles size={20} />
                                <span className="font-bold uppercase tracking-widest text-xs">Your Match</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-200">"{matchedIdol.quote}"</h3>
                            <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-pink-500 pl-4">
                                {matchedIdol.scentDesc}
                            </p>
                        </div>

                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Công Thức Đề Xuất</h4>
                            <div className="flex flex-wrap gap-2">
                                {matchedIdol.notes.map(note => (
                                    <span key={note} className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-pink-300 border border-white/5">
                                        {note}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => setStep('WELCOME')} className="flex-1 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition-all font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                                <RefreshCw size={16} /> Thử lại
                            </button>
                            <button className="flex-1 py-4 rounded-xl bg-pink-600 hover:bg-pink-500 text-white transition-all font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-pink-900/20">
                                <Heart size={16} /> Lưu kết quả
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </div>
  );
};
