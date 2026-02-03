
import React, { useState } from 'react';
import { Wine, Briefcase, Moon, Sun, Heart, Sparkles } from 'lucide-react';

interface OccasionModalProps {
  userName: string;
  onSelect: (occasion: string) => void;
}

const OCCASIONS = [
  { id: 'date', label: 'Hẹn Hò Lãng Mạn', icon: Heart, color: 'text-red-400' },
  { id: 'work', label: 'Công Việc / Họp', icon: Briefcase, color: 'text-blue-400' },
  { id: 'daily', label: 'Thường Ngày', icon: Sun, color: 'text-yellow-400' },
  { id: 'party', label: 'Tiệc Tối / Sự Kiện', icon: Wine, color: 'text-purple-400' },
  { id: 'relax', label: 'Thư Giãn / Ngủ', icon: Moon, color: 'text-indigo-400' },
  { id: 'signature', label: 'Tìm Signature Scent', icon: Sparkles, color: 'text-[var(--gold)]' },
];

export const OccasionModal: React.FC<OccasionModalProps> = ({ userName, onSelect }) => {
  
  return (
    <div className="fixed inset-0 z-[12000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="max-w-3xl w-full text-center">
        <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-white font-bold mb-4">
          Chào mừng trở lại, {userName}.
        </h2>
        <p className="text-zinc-400 font-['Inter'] text-sm md:text-lg font-light mb-12">
          Hôm nay, bạn muốn điều chế mùi hương cho dịp gì?
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {OCCASIONS.map((occ) => (
            <button
              key={occ.id}
              onClick={() => onSelect(occ.label)}
              className="bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/30 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 transition-all group"
            >
              <div className={`p-3 rounded-full bg-black/50 group-hover:scale-110 transition-transform ${occ.color}`}>
                <occ.icon size={24} />
              </div>
              <span className="text-gray-300 font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                {occ.label}
              </span>
            </button>
          ))}
        </div>
        
        <p className="mt-8 text-[0.6rem] text-gray-600 uppercase tracking-[2px]">
            Hệ thống sẽ tối ưu hóa gợi ý dựa trên lựa chọn của bạn.
        </p>
      </div>
    </div>
  );
};
