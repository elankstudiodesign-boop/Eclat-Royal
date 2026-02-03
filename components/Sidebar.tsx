
import React, { useState, useEffect } from 'react';
import { Ingredient, NodeData, Recipe, Season, SkinType, UserProfile } from '../types/index';
import { Search, FlaskConical, Droplets, User, Beaker, SlidersHorizontal, Sparkles, BookOpen, Heart, LogOut } from 'lucide-react';
import { RecipeCard } from './RecipeCard';

interface SidebarProps {
  season: Season;
  setSeason: (s: Season) => void;
  skin: SkinType;
  setSkin: (s: SkinType) => void;
  activeNodeId: string | null;
  activeNodeData: NodeData | undefined;
  recipes: Recipe[];
  onCalculate: (nodes: NodeData[], skin: SkinType, weight: number, conc: number) => Ingredient[];
  onPerformance: (nodes: NodeData[], skin: SkinType) => { longevity: string; distance: string };
  onOpenBrand: () => void;
  onOpenLibrary?: () => void; 
  userProfile?: UserProfile | null;
  savedRecipeIds?: number[];
  onToggleSave?: (id: number) => void;
  onBackToHome?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  season,
  setSeason,
  skin,
  setSkin,
  activeNodeId,
  activeNodeData,
  recipes,
  onCalculate,
  onPerformance,
  onOpenBrand,
  onOpenLibrary,
  userProfile,
  savedRecipeIds = [],
  onToggleSave,
  onBackToHome
}) => {
  // --- PERSISTENT STATE WITH LAZY INITIALIZATION ---
  // Ensure we check LocalStorage first before using default values, with robustness
  const [weight, setWeight] = useState(() => {
      try {
          const saved = localStorage.getItem('lab_weight');
          const parsed = saved ? parseFloat(saved) : 10;
          return !isNaN(parsed) && parsed > 0 ? parsed : 10;
      } catch {
          return 10;
      }
  });

  const [concentration, setConcentration] = useState(() => {
      try {
          const saved = localStorage.getItem('lab_conc');
          const parsed = saved ? parseInt(saved) : 15;
          return !isNaN(parsed) && parsed > 0 ? parsed : 15;
      } catch {
          return 15;
      }
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [activeColor, setActiveColor] = useState('var(--active-color)');

  // Save changes to LocalStorage whenever they change
  useEffect(() => {
      localStorage.setItem('lab_weight', weight.toString());
  }, [weight]);

  useEffect(() => {
      localStorage.setItem('lab_conc', concentration.toString());
  }, [concentration]);

  useEffect(() => {
      const styles = getComputedStyle(document.documentElement);
      const color = styles.getPropertyValue('--active-color').trim();
      setActiveColor(color);
  }, [season]);

  const filteredRecipes = recipes.filter(r => {
    // 1. Filter by Favorites
    if (showFavorites && !savedRecipeIds.includes(r.id)) {
        return false;
    }

    // 2. Filter by Node + Season (Standard behavior)
    const matchesNode = activeNodeId ? r.ids.includes(activeNodeId) : false;
    const matchesSeason = r.primarySeason === season;
    
    // If showing favorites, we ignore season/node filter unless explicitly searching
    if (showFavorites) return true;

    if (activeNodeId) return matchesNode && matchesSeason;
    return false;
  }).filter(r => {
      // 3. Filter by Search
      if (!searchTerm) return true;
      return r.rawSelected.some(n => n.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }).slice(0, 50); // Increased limit to 50 for better mobile browsing experience

  const getConcLabel = (val: number) => {
    if (val === 10) return "Eau de Toilette";
    if (val === 15) return "Eau de Parfum";
    if (val >= 20) return "Extrait de Parfum";
    return "Cologne";
  };

  // Helper for dynamic slider fill background
  const getSliderBackground = (value: number, min: number, max: number) => {
      const percentage = ((value - min) / (max - min)) * 100;
      // White fill on left, dark grey on right
      return `linear-gradient(to right, #ffffff 0%, #ffffff ${percentage}%, rgba(255, 255, 255, 0.15) ${percentage}%, rgba(255, 255, 255, 0.15) 100%)`;
  };

  const skinTypes: { id: SkinType; label: string }[] = [
    { id: 'DRY', label: 'Da Khô' },
    { id: 'OIL', label: 'Da Dầu' },
    { id: 'COM', label: 'Hỗn Hợp' }
  ];

  // RESTORED SEASON NAMES & SUBTITLES (FULL VERSION)
  const seasons: { id: Season; label: string; sub: string }[] = [
    { id: 'SP', label: 'Radiant', sub: 'Tinh khôi - Rạng rỡ' },
    { id: 'SU', label: 'Vibrant', sub: 'Sống động - Phóng khoáng' },
    { id: 'AU', label: 'Mellow', sub: 'Trầm lắng - Chiều sâu' },
    { id: 'WI', label: 'Opulent', sub: 'Nồng nàn - Bí ẩn' }
  ];

  return (
    // Note: On mobile, we use h-auto to allow document scroll. On desktop, h-full + overflow for internal scroll.
    <aside className="sidebar w-full h-auto md:h-full flex flex-col z-50 relative shadow-2xl bg-[#0a0a0a] border-r border-[#222]">
      
      {/* Brand Header */}
      <div className="hidden md:block p-6 pb-4 shrink-0 bg-[#0a0a0a] z-20 border-b border-[#222]">
        <div className="flex justify-between items-start">
            <h1 className="font-[Radley] font-normal text-3xl text-white tracking-[2px] m-0">
            ÉCLAT ROYAL
            </h1>
            {onBackToHome && (
                <button 
                    onClick={onBackToHome}
                    className="text-gray-500 hover:text-white transition-colors p-1"
                    title="Trở về trang chủ"
                >
                    <LogOut size={18} />
                </button>
            )}
        </div>
        <div className="flex items-center gap-2 mt-2 justify-between">
            <div className="flex items-center gap-2">
                <div className="h-[1px] w-8 bg-white"></div>
                <div className="text-[0.6rem] tracking-[4px] text-[#666] uppercase font-[Space_Grotesk]">
                Bespoke Perfumery
                </div>
            </div>
            {/* User Greeting */}
            {userProfile && (
                <div className="text-right">
                    <div className="text-[0.6rem] font-bold text-white uppercase font-[Space_Grotesk] flex items-center gap-1 justify-end">
                        <Sparkles size={10} /> {userProfile.auraName}
                    </div>
                </div>
            )}
        </div>
      </div>

      {/* Content Container - Auto height on mobile, Scrolling on Desktop */}
      <div className="flex-1 md:overflow-y-auto md:custom-scrollbar px-4 md:px-6 pb-6 pt-4 md:pt-0">
        
        {/* Control Center */}
        <div className="space-y-6 mb-8 mt-2 md:mt-6">
            
            {/* Library Button */}
            <button 
                onClick={onOpenLibrary}
                className="w-full bg-[#111] border border-[#333] hover:border-white hover:text-white text-gray-400 py-3 rounded-lg flex items-center justify-center gap-2 transition-all group shadow-sm"
            >
                <BookOpen size={16} className="text-gray-500 group-hover:text-white" />
                <span className="text-xs font-bold uppercase tracking-[2px] font-mono">Archives de Parfum</span>
            </button>

            {/* Search Input & Favorite Filter */}
            <div className="flex gap-2">
                <div className="relative group flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white transition-colors" size={16} strokeWidth={1.5} />
                    <input
                        type="text"
                        className="w-full bg-[#111] border border-[#333] py-3 pl-11 pr-4 text-white font-[Space_Grotesk] text-xs font-bold uppercase rounded-lg focus:border-white transition-all placeholder:text-gray-600 outline-none"
                        placeholder="TÌM KIẾM..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button 
                    onClick={() => setShowFavorites(!showFavorites)}
                    className={`px-3 rounded-lg border flex items-center justify-center transition-all ${showFavorites ? 'bg-white text-black border-white' : 'bg-[#111] border-[#333] text-gray-500 hover:text-white'}`}
                    title="Đã lưu"
                >
                    <Heart size={18} fill={showFavorites ? "currentColor" : "none"} />
                </button>
            </div>

            {/* Lab Config - Clean & Minimal */}
            <div className="bg-[#111] p-5 rounded-xl border border-[#222]">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2 text-white">
                        <FlaskConical size={14} className="text-white" />
                        <span className="text-[0.65rem] font-bold tracking-[2px] uppercase">Cấu hình Lab</span>
                    </div>
                    <SlidersHorizontal size={14} className="text-gray-600"/>
                </div>
                
                {/* Sliders Area */}
                <div className="space-y-6">
                    {/* Volume Input */}
                    <div className="flex justify-between items-center">
                         <label className="text-[0.6rem] text-gray-500 uppercase tracking-widest font-bold whitespace-nowrap">Thể tích</label>
                         <div className="flex items-center gap-1 border-b border-[#333] px-2">
                            <input
                                type="number"
                                className="w-12 bg-transparent text-right text-white font-mono text-sm outline-none font-bold"
                                value={weight}
                                min={0.1}
                                step={0.1}
                                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                            />
                            <span className="text-[0.6rem] text-gray-500">ml</span>
                         </div>
                    </div>

                    {/* Concentration Slider */}
                    <div>
                        <div className="flex justify-between items-end mb-3">
                            <label className="text-[0.6rem] text-gray-500 uppercase tracking-widest font-bold whitespace-nowrap">Nồng độ</label>
                            <div className="text-right">
                                <span className="text-[0.7rem] font-bold text-white block whitespace-nowrap">{getConcLabel(concentration)}</span>
                                <span className="text-[0.6rem] text-gray-600 font-mono">{concentration}% Essence</span>
                            </div>
                        </div>
                        <input
                            type="range"
                            min="5"
                            max="30"
                            step="5"
                            className="w-full h-1.5 appearance-none cursor-pointer rounded-full outline-none"
                            style={{
                                background: getSliderBackground(concentration, 5, 30)
                            }}
                            value={concentration}
                            onChange={(e) => setConcentration(parseInt(e.target.value))}
                        />
                        <div className="flex justify-between text-[0.5rem] text-gray-600 font-mono mt-2 uppercase tracking-wide">
                            <span>Light (5%)</span>
                            <span>Intense (30%)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Season Selector - Restored Names & Subtitles */}
            <div className="grid grid-cols-4 gap-1 bg-[#111] p-1 rounded-lg border border-[#222]">
                {seasons.map((s) => (
                    <button
                        key={s.id}
                        onClick={() => setSeason(s.id)}
                        className={`
                            py-3 flex flex-col items-center justify-center gap-1 rounded-md transition-all duration-300
                            ${season === s.id ? 'bg-white text-black font-bold shadow-sm' : 'text-gray-600 hover:text-white'}
                        `}
                    >
                        <span className="text-[0.65rem] font-bold uppercase tracking-wider">{s.label}</span>
                        <span className={`text-[0.45rem] uppercase tracking-wide font-[Space_Grotesk] text-center px-1 leading-tight ${season === s.id ? 'text-black/60' : 'text-gray-600'} hidden md:block`}>
                            {s.sub}
                        </span>
                    </button>
                ))}
            </div>

            {/* Skin Type - Chips */}
            <div>
                <label className="block text-[0.6rem] text-gray-500 mb-3 tracking-widest uppercase font-bold pl-1 whitespace-nowrap">Loại Da (Skin Chemistry)</label>
                <div className="flex gap-2">
                    {skinTypes.map((s) => (
                        <button
                        key={s.id}
                        onClick={() => setSkin(s.id)}
                        className={`flex-1 py-2 text-[0.6rem] text-center uppercase font-bold tracking-wider rounded-md border transition-all ${
                            skin === s.id 
                            ? 'bg-white text-black border-white' 
                            : 'bg-transparent text-gray-600 border-[#333] hover:border-gray-600'
                        }`}
                        >
                        {s.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
      
        {/* Results Header */}
        <div className="flex items-center justify-between mb-4 pt-6 border-t border-[#222]">
                <div className="flex items-center gap-2">
                    <Beaker size={14} className="text-white" />
                    <span className="text-[0.7rem] font-bold tracking-[2px] text-white">
                        {showFavorites ? "ĐÃ LƯU" : "CÔNG THỨC"}
                    </span>
                </div>
                {(activeNodeId || showFavorites) && (
                    <span className="bg-[#222] text-gray-300 text-[0.55rem] px-2 py-0.5 rounded font-mono border border-[#333]">
                        {filteredRecipes.length} KẾT QUẢ
                    </span>
                )}
        </div>

        {/* Content Area - Results */}
        {/* Added pb-24 for mobile to prevent cutoff by browser bars */}
        <div id="info-panel" className="pb-24 md:pb-8">
            {!activeNodeId && !showFavorites ? (
            <div className="h-[200px] flex flex-col items-center justify-center text-gray-600 space-y-4 border-2 border-dashed border-[#222] rounded-xl">
                <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center">
                    <Droplets size={20} strokeWidth={1.5} />
                </div>
                <p className="text-[0.6rem] tracking-[2px] text-center max-w-[150px] font-mono uppercase">
                    Chọn nốt hương để bắt đầu
                </p>
            </div>
            ) : (
            <div className="space-y-6">
                {filteredRecipes.length > 0 ? filteredRecipes.map((r) => {
                    const ingredients = onCalculate(r.rawSelected, skin, weight, concentration);
                    const perf = onPerformance(r.rawSelected, skin);
                    const isSaved = savedRecipeIds.includes(r.id);
                    
                    return (
                        <RecipeCard 
                            key={r.id}
                            recipe={r}
                            skin={skin}
                            ingredients={ingredients}
                            performance={perf}
                            color={activeColor}
                            isSaved={isSaved}
                            onToggleSave={onToggleSave}
                        />
                    );
                }) : (
                    <div className="text-center text-gray-500 py-12 text-xs font-mono">
                        {showFavorites ? "Danh sách lưu trống." : "Không tìm thấy công thức phù hợp."}
                    </div>
                )}
            </div>
            )}
        </div>
      </div>
    </aside>
  );
};
