
import React, { useState, useEffect } from 'react';
import { X, Check, RefreshCw, Beaker, Info, TrendingUp } from 'lucide-react';
import { MASTER_NODES } from '../utils/contentData';

interface OilSelectionModalProps {
  planName: string;
  limit: number;
  defaultSelection: string[];
  onConfirm: (selectedIds: string[]) => void;
  onClose: () => void;
}

export const OilSelectionModal: React.FC<OilSelectionModalProps> = ({ planName, limit, defaultSelection, onConfirm, onClose }) => {
  const [selected, setSelected] = useState<string[]>([]);

  // Init with default selection
  useEffect(() => {
    setSelected(defaultSelection);
  }, [defaultSelection]);

  const toggleSelection = (id: string) => {
    if (selected.includes(id)) {
        setSelected(selected.filter(s => s !== id));
    } else {
        if (selected.length < limit) {
            setSelected([...selected, id]);
        } else {
            alert(`Bạn chỉ được chọn tối đa ${limit} loại tinh dầu cho gói này.`);
        }
    }
  };

  const generateExpertSelection = () => {
      // Logic for Perfume Pyramid Ratio: ~20% Top / 30% Mid / 50% Base
      // Adjust counts based on limit
      let topCount = Math.max(1, Math.round(limit * 0.2));
      let midCount = Math.max(1, Math.round(limit * 0.3));
      let baseCount = limit - topCount - midCount;

      // Ensure base is dominant for fixative properties
      if (baseCount < midCount) {
          const diff = midCount - baseCount;
          baseCount += diff;
          midCount -= diff;
      }

      const allTops = MASTER_NODES.filter(n => n.layer === 'Top').map(n => n.id);
      const allMids = MASTER_NODES.filter(n => n.layer === 'Mid').map(n => n.id);
      const allBases = MASTER_NODES.filter(n => n.layer === 'Base').map(n => n.id);

      const tops = allTops.slice(0, topCount);
      const mids = allMids.slice(0, midCount);
      const bases = allBases.slice(0, baseCount);

      return [...tops, ...mids, ...bases];
  };

  const resetToExpert = () => {
      // Prefer the props default if it's set well, otherwise generate dynamic
      const expertSet = (defaultSelection && defaultSelection.length === limit) ? defaultSelection : generateExpertSelection();
      setSelected(expertSet);
  };

  const handleConfirm = () => {
      if (selected.length < limit) {
          if(!confirm(`Bạn mới chọn ${selected.length}/${limit} loại. Bạn có chắc muốn tiếp tục không? (Chúng tôi sẽ chọn ngẫu nhiên cho các vị trí còn thiếu)`)) {
              return;
          }
      }
      onConfirm(selected);
  };

  // Group nodes by layer for display
  const topNotes = MASTER_NODES.filter(n => n.layer === 'Top');
  const midNotes = MASTER_NODES.filter(n => n.layer === 'Mid');
  const baseNotes = MASTER_NODES.filter(n => n.layer === 'Base');

  // Calculate Pyramid Stats
  const selectedNodes = MASTER_NODES.filter(n => selected.includes(n.id));
  const sTop = selectedNodes.filter(n => n.layer === 'Top').length;
  const sMid = selectedNodes.filter(n => n.layer === 'Mid').length;
  const sBase = selectedNodes.filter(n => n.layer === 'Base').length;

  const renderSection = (title: string, nodes: typeof MASTER_NODES, color: string, currentCount: number) => (
      <div className="mb-6">
          <h4 className={`text-[0.6rem] font-bold uppercase tracking-[3px] mb-3 flex items-center justify-between`} style={{ color }}>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span> {title}</span>
              <span className="bg-white/5 px-2 py-0.5 rounded text-white/50">{currentCount} đang chọn</span>
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {nodes.map(node => {
                  const isSelected = selected.includes(node.id);
                  return (
                      <div 
                          key={node.id}
                          onClick={() => toggleSelection(node.id)}
                          className={`
                              relative cursor-pointer border rounded-lg p-2 flex items-center gap-3 transition-all group overflow-hidden
                              ${isSelected ? 'bg-white border-black shadow-md' : 'bg-[#1a1a1a] border-white/10 hover:border-white/30'}
                          `}
                      >
                          <div className="w-10 h-10 rounded-md overflow-hidden shrink-0 bg-gray-800">
                              <img src={node.img} alt={node.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="flex-1 min-w-0">
                              <div className={`text-xs font-bold truncate ${isSelected ? 'text-black' : 'text-white'}`}>{node.name}</div>
                              <div className={`text-[0.55rem] truncate ${isSelected ? 'text-gray-500' : 'text-gray-500'}`}>{node.desc}</div>
                          </div>
                          {isSelected && (
                              <div className="absolute top-2 right-2 text-black animate-in zoom-in duration-200">
                                  <Check size={14} />
                              </div>
                          )}
                      </div>
                  )
              })}
          </div>
      </div>
  );

  return (
    <div className="fixed inset-0 z-[12000] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-[#050505] border border-white/10 rounded-2xl shadow-2xl flex flex-col h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-[#0a0a0a] flex justify-between items-center shrink-0">
            <div>
                <h2 className="text-xl font-['Be_Vietnam_Pro'] font-bold text-white mb-1">Tùy Chỉnh Bộ Kit</h2>
                <p className="text-gray-500 text-xs font-[Space_Grotesk] uppercase tracking-wider">
                    Gói {planName} • Chọn <span className="text-[var(--gold)] font-bold">{selected.length}/{limit}</span> nốt hương
                </p>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
                <X size={24} />
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            
            {/* Analysis Bar - Scientific Ratio */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="col-span-2 bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2 text-[var(--gold)]">
                            <TrendingUp size={16} />
                            <span className="text-xs font-bold uppercase tracking-wider">Cấu Trúc Tầng Hương</span>
                        </div>
                        <div className="text-[0.55rem] text-gray-400 uppercase tracking-widest">
                            Tỷ lệ đề xuất: 20% - 30% - 50%
                        </div>
                    </div>
                    
                    {/* Visual Bar */}
                    <div className="h-4 bg-gray-800 rounded-full overflow-hidden flex w-full">
                        {selected.length > 0 ? (
                            <>
                                <div style={{ width: `${(sTop/selected.length)*100}%` }} className="bg-yellow-400 h-full transition-all duration-500" title="Top Notes"></div>
                                <div style={{ width: `${(sMid/selected.length)*100}%` }} className="bg-pink-400 h-full transition-all duration-500" title="Mid Notes"></div>
                                <div style={{ width: `${(sBase/selected.length)*100}%` }} className="bg-amber-700 h-full transition-all duration-500" title="Base Notes"></div>
                            </>
                        ) : (
                            <div className="w-full h-full bg-gray-800"></div>
                        )}
                    </div>
                    
                    <div className="flex justify-between mt-2 text-[0.6rem] font-bold font-[Space_Grotesk]">
                        <span className="text-yellow-400">TOP: {sTop}</span>
                        <span className="text-pink-400">HEART: {sMid}</span>
                        <span className="text-amber-700">BASE: {sBase}</span>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-center gap-2">
                    <p className="text-gray-400 text-xs leading-relaxed">
                        Khoa học đã chứng minh tỷ lệ <strong>2:3:5</strong> giúp tối ưu hóa độ lưu hương và tỏa hương.
                    </p>
                    <button 
                        onClick={resetToExpert}
                        className="text-[0.6rem] uppercase tracking-widest font-bold text-[var(--gold)] flex items-center gap-2 hover:bg-[var(--gold)]/10 p-2 rounded transition-colors w-fit"
                    >
                        <RefreshCw size={12} /> Áp dụng Tỷ lệ Vàng
                    </button>
                </div>
            </div>

            {renderSection("Hương Đầu (Top Notes)", topNotes, "#ffd700", sTop)}
            {renderSection("Hương Giữa (Heart Notes)", midNotes, "#ff69b4", sMid)}
            {renderSection("Hương Nền (Base Notes)", baseNotes, "#8b4513", sBase)}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-[#0a0a0a] shrink-0">
            <div className="flex justify-between items-center gap-6">
                <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-[var(--gold)] transition-all duration-500 ease-out" 
                        style={{ width: `${(selected.length / limit) * 100}%` }}
                    ></div>
                </div>
                <button 
                    onClick={handleConfirm}
                    disabled={selected.length === 0}
                    className="px-8 py-3 bg-[var(--gold)] text-black font-bold text-xs uppercase tracking-[3px] rounded hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Xác Nhận ({selected.length}/{limit})
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};
