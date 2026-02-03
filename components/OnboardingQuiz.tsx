
import React, { useState } from 'react';
import { ArrowRight, Sparkles, Fingerprint, BrainCircuit, Check } from 'lucide-react';
import { UserProfile, QuizAnswer } from '../types';

interface OnboardingQuizProps {
  accessCode: string;
  onComplete: (profile: UserProfile) => void;
}

const QUESTIONS = [
  {
    id: 'element',
    text: "Yếu tố tự nhiên nào đại diện cho nội tâm của bạn?",
    options: [
      { text: "Lửa (Nhiệt huyết, Tiên phong)", value: "FIRE" },
      { text: "Nước (Sâu lắng, Bí ẩn)", value: "WATER" },
      { text: "Đất (Vững chãi, Cổ điển)", value: "EARTH" },
      { text: "Khí (Tự do, Phóng khoáng)", value: "AIR" }
    ]
  },
  {
    id: 'memory',
    text: "Ký ức khứu giác mạnh mẽ nhất của bạn gắn liền với...",
    options: [
      { text: "Những chuyến đi xa & Khám phá", value: "ADVENTURE" },
      { text: "Sự êm ấm của gia đình", value: "HOME" },
      { text: "Những đêm tiệc lộng lẫy", value: "GLAMOUR" },
      { text: "Khoảng lặng bình yên một mình", value: "SOLITUDE" }
    ]
  },
  {
    id: 'texture',
    text: "Nếu mùi hương có kết cấu, bạn muốn nó chạm vào da như thế nào?",
    options: [
      { text: "Mượt mà như Lụa (Silk)", value: "SILK" },
      { text: "Ấm áp như Nhung (Velvet)", value: "VELVET" },
      { text: "Mát lạnh như Linen", value: "LINEN" },
      { text: "Trần trụi như Da thuộc", value: "LEATHER" }
    ]
  }
];

const AURAS: Record<string, { name: string; desc: string }> = {
  FIRE: { name: "The Solar Monarch", desc: "Hào quang của sự quyền lực và rực rỡ. Bạn thu hút mọi ánh nhìn." },
  WATER: { name: "Midnight Mystic", desc: "Hào quang của sự bí ẩn và quyến rũ ngầm. Bạn là một câu đố không lời giải." },
  EARTH: { name: "Velvet Roots", desc: "Hào quang của sự sang trọng, vững chãi và cổ điển. Một vẻ đẹp vượt thời gian." },
  AIR: { name: "Ethereal Muse", desc: "Hào quang của sự tự do, bay bổng và đầy chất thơ." }
};

export const OnboardingQuiz: React.FC<OnboardingQuizProps> = ({ accessCode, onComplete }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [userName, setUserName] = useState('');

  const handleSelect = (option: any) => {
    const currentQ = QUESTIONS[step];
    const newAnswer: QuizAnswer = {
      questionId: currentQ.id,
      questionText: currentQ.text,
      answerText: option.text,
      value: option.value
    };
    
    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setShowResult(true);
      }, 2500); // Fake analysis time
    }
  };

  const finishProfile = () => {
    if (!userName.trim()) {
        alert("Vui lòng nhập tên để chúng tôi xưng hô với bạn.");
        return;
    }

    // Determine Aura based on first answer (Element)
    const elementVal = answers.find(a => a.questionId === 'element')?.value || 'AIR';
    const aura = AURAS[elementVal];

    const profile: UserProfile = {
      accessCode,
      name: userName,
      auraName: aura.name,
      auraDescription: aura.desc,
      answers,
      loginCount: 1,
      occasions: [],
      lastLogin: new Date().toISOString()
    };

    onComplete(profile);
  };

  if (isAnalyzing) {
    return (
      <div className="fixed inset-0 z-[12000] bg-[#050505] flex flex-col items-center justify-center text-white">
        <div className="relative mb-8">
            <div className="w-24 h-24 border-t-2 border-[var(--gold)] rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <BrainCircuit className="text-[var(--gold)] animate-pulse" size={40} />
            </div>
        </div>
        <h2 className="font-['Be_Vietnam_Pro'] text-2xl animate-pulse text-center font-bold">
            Đang giải mã DNA khứu giác...
        </h2>
        <p className="text-[0.6rem] uppercase tracking-[3px] text-gray-500 mt-4 font-[Space_Grotesk]">
            Phân tích tương thích sinh học & ký ức
        </p>
      </div>
    );
  }

  if (showResult) {
    const elementVal = answers.find(a => a.questionId === 'element')?.value || 'AIR';
    const aura = AURAS[elementVal];

    return (
      <div className="fixed inset-0 z-[12000] bg-[#050505] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-[#111] border border-[var(--gold)]/30 p-8 md:p-12 rounded-3xl shadow-[0_0_60px_rgba(212,175,55,0.1)] text-center animate-in zoom-in duration-700">
            <Sparkles className="mx-auto text-[var(--gold)] mb-6 animate-pulse" size={40} />
            
            <p className="text-[0.6rem] uppercase tracking-[4px] text-gray-400 mb-2 font-[Space_Grotesk]">Hồ Sơ Mùi Hương Của Bạn</p>
            <h1 className="font-['Be_Vietnam_Pro'] text-3xl md:text-4xl text-white font-bold mb-4 leading-tight">
                {aura.name}
            </h1>
            <div className="w-16 h-[1px] bg-[var(--gold)] mx-auto mb-6"></div>
            <p className="text-gray-300 font-['Be_Vietnam_Pro'] italic mb-10 text-sm leading-relaxed">
                "{aura.desc}"
            </p>

            <div className="text-left bg-white/5 p-6 rounded-xl border border-white/10 mb-8">
                <label className="block text-[0.6rem] uppercase tracking-widest text-[var(--gold)] font-bold mb-2 font-[Space_Grotesk]">
                    Tên của bạn là gì?
                </label>
                <input 
                    type="text" 
                    autoFocus
                    className="w-full bg-transparent border-b border-gray-600 text-white text-xl font-['Be_Vietnam_Pro'] p-2 outline-none focus:border-[var(--gold)] transition-colors placeholder:text-gray-700 font-bold"
                    placeholder="Nhập tên..."
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && finishProfile()}
                />
            </div>

            <button 
                onClick={finishProfile}
                className="w-full py-4 bg-[var(--gold)] text-black font-bold text-xs uppercase tracking-[3px] rounded-xl hover:bg-white transition-all shadow-lg font-[Space_Grotesk]"
            >
                Bắt Đầu Sáng Tạo
            </button>
        </div>
      </div>
    );
  }

  const currentQ = QUESTIONS[step];

  return (
    <div className="fixed inset-0 z-[12000] bg-[#050505] flex items-center justify-center p-6">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/30 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[var(--gold)]/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-2xl w-full relative z-10 animate-in slide-in-from-bottom-8 duration-500">
            <div className="flex justify-between items-center mb-12">
                <span className="text-[0.6rem] text-gray-500 font-['Space_Grotesk'] uppercase tracking-[3px]">
                    Analysis Step {step + 1} / {QUESTIONS.length}
                </span>
                <Fingerprint className="text-[var(--gold)] opacity-50" size={24} />
            </div>

            <h2 className="font-['Be_Vietnam_Pro'] text-2xl md:text-4xl text-white font-bold mb-10 leading-tight">
                {currentQ.text}
            </h2>

            <div className="grid grid-cols-1 gap-4">
                {currentQ.options.map((opt, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSelect(opt)}
                        className="group flex items-center justify-between p-6 rounded-xl border border-white/10 hover:bg-white/5 hover:border-[var(--gold)]/50 transition-all duration-300 text-left"
                    >
                        <span className="text-gray-300 group-hover:text-white font-['Be_Vietnam_Pro'] text-sm tracking-wide font-medium">
                            {opt.text}
                        </span>
                        <ArrowRight size={16} className="text-[var(--gold)] opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                    </button>
                ))}
            </div>
        </div>
    </div>
  );
};
