
import React, { useState, useRef } from 'react';
import { Ingredient, Recipe, SkinType, NodeData } from '../types/index';
import { Download, ChevronDown, ChevronUp, Sparkles, Flame, Dna, Droplets, Share2, Heart, Plane, QrCode, Flower2, Crown, Feather } from 'lucide-react';
import html2canvas from 'html2canvas';
import { HeatMap } from './HeatMap';
import { getSimilarPerfumes, generateScentDescription, getOlfactoryFamily, getNodeColor } from '../utils/scentAlgo';

interface RecipeCardProps {
  recipe: Recipe;
  skin: SkinType;
  ingredients: Ingredient[];
  performance: { longevity: string; distance: string };
  color: string;
  isSaved?: boolean;
  onToggleSave?: (id: number) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, skin, ingredients, performance, color, isSaved, onToggleSave }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showHeatMap, setShowHeatMap] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Scientific Analysis
  const similarPerfumes = getSimilarPerfumes(recipe.rawSelected);
  const description = generateScentDescription(recipe.rawSelected);
  const family = getOlfactoryFamily(recipe.rawSelected);

  // QR Code for Fanpage
  const fanpageUrl = "https://www.facebook.com/eclatroyal1809";
  // Generates a QR code image pointing to the fanpage
  const qrCodeApi = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(fanpageUrl)}&bgcolor=FFFFFF&color=000000&margin=2`;

  const handleExport = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    
    // Expand for capture
    const wasExpanded = isExpanded;
    setIsExpanded(true);

    setTimeout(async () => {
        try {
            const canvas = await html2canvas(cardRef.current!, {
                scale: 2, // High resolution
                backgroundColor: null, 
                useCORS: true,
                logging: false,
                onclone: (clonedDoc) => {
                    const clonedNode = clonedDoc.querySelector(`[data-recipe-id="${recipe.id}"]`) as HTMLElement;
                    if(clonedNode) {
                        // FORCE STYLE OVERRIDES FOR EXPORT
                        // Wide format to fit ingredients comfortably
                        clonedNode.style.width = '1000px'; 
                        clonedNode.style.height = '420px'; 
                        clonedNode.style.borderRadius = '0';
                        clonedNode.style.border = 'none';
                        clonedNode.style.boxShadow = 'none';
                        clonedNode.style.margin = '0';
                        clonedNode.style.display = 'block';
                    }
                }
            });

            const image = canvas.toDataURL("image/png");
            const link = document.createElement("a");
            link.href = image;
            link.download = `ECLAT_ROYAL_RECIPE_${recipe.id + 1000}.png`;
            link.click();
        } catch (err) {
            console.error("Export failed:", err);
            alert("Không thể lưu ảnh. Vui lòng thử lại.");
        } finally {
            setIsExpanded(wasExpanded);
            setIsExporting(false);
        }
    }, 500);
  };

  return (
    <div 
        ref={cardRef}
        data-recipe-id={recipe.id}
        className={`perf-card transition-all duration-500 mb-4 flex flex-col relative
        ${isExporting 
            ? '!w-[1000px] !h-[420px] bg-transparent' // Large fixed dimensions for export
            : 'bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md overflow-hidden'
        }`}
    >
      {isExporting ? (
          /* --- EXPORT DESIGN: ÉCLAT ROYAL INVITATION STYLE --- */
          <div className="w-full h-full flex bg-[#fffbf0] rounded-none overflow-hidden shadow-2xl relative font-sans">
              {/* Decorative Header Bar */}
              <div className="absolute top-0 left-0 right-0 h-3 bg-[#1a1a1a]"></div>
              <div className="absolute top-3 left-0 right-0 h-[1px] bg-[#d4af37]"></div>
              
              {/* LEFT PART: MAIN PASSPORT (75%) */}
              <div className="flex-[7.5] p-8 pr-0 flex flex-col relative border-r-2 border-dashed border-[#d4af37]/40 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]">
                  {/* Watermark Logo */}
                  <div className="absolute bottom-[-20px] left-[-20px] opacity-[0.03] pointer-events-none">
                      <Crown size={300} className="text-black" />
                  </div>

                  {/* Top Row: Brand & Heritage */}
                  <div className="flex justify-between items-start mb-6 pr-8 relative z-10">
                      <div className="flex items-center gap-5">
                          <div className="border border-black p-2 rounded-full">
                            <Crown className="text-black" size={36} strokeWidth={1} /> 
                          </div>
                          <div>
                              <h2 className="text-3xl font-normal tracking-[0.1em] text-black uppercase font-[Radley] leading-none">ÉCLAT ROYAL</h2>
                              <p className="text-[0.6rem] tracking-[4px] text-[#666] uppercase mt-2 font-[Space_Grotesk]">Maison de Parfumerie • 1809</p>
                          </div>
                      </div>
                      <div className="text-right">
                          <h3 className="text-xl font-bold text-[#d4af37] uppercase tracking-widest font-['Playfair_Display']">Le Sur-Mesure</h3>
                          <p className="text-[0.6rem] text-black font-bold uppercase tracking-[2px] mt-1">Bespoke Creation</p>
                      </div>
                  </div>

                  {/* Middle Row: Client Details */}
                  <div className="grid grid-cols-4 gap-6 mb-6 pr-8 relative z-10">
                      <div className="col-span-2">
                          <p className="text-[0.55rem] text-[#888] uppercase tracking-widest mb-1 font-[Space_Grotesk]">Propriétaire / Chủ nhân</p>
                          <p className="text-lg font-bold text-black uppercase font-['Playfair_Display']">VALUED MEMBER</p>
                      </div>
                      <div>
                          <p className="text-[0.55rem] text-[#888] uppercase tracking-widest mb-1 font-[Space_Grotesk]">Code Ref.</p>
                          <p className="text-lg font-bold text-black font-mono">ER-{recipe.id + 1000}</p>
                      </div>
                      <div>
                          <p className="text-[0.55rem] text-[#888] uppercase tracking-widest mb-1 font-[Space_Grotesk]">Date</p>
                          <p className="text-lg font-bold text-black">{new Date().toLocaleDateString('vi-VN')}</p>
                      </div>
                  </div>

                  {/* FORMULA MANIFEST SECTION */}
                  <div className="bg-white p-5 rounded-sm border border-[#1a1a1a]/10 relative z-10 flex-1 flex flex-col shadow-sm">
                      <div className="flex justify-between items-center mb-3 pb-2 border-b border-black/10">
                          <h4 className="text-[0.7rem] font-bold uppercase tracking-[3px] text-black flex items-center gap-2">
                              <Feather size={12} /> Composition Olfactive
                          </h4>
                          <span className="text-[0.65rem] font-bold text-black bg-[#f5f5f5] px-2 py-0.5 uppercase tracking-wider font-mono">
                              Vol: {ingredients.reduce((a,b) => a + parseFloat(b.gram), 0).toFixed(1)}ml
                          </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                          {ingredients.map((ing, idx) => (
                              <div key={idx} className="flex justify-between items-center text-[0.75rem] text-[#1a1a1a] border-b border-dashed border-[#ddd] pb-1 last:border-0 font-['Be_Vietnam_Pro']">
                                  <span className="font-semibold">{ing.name.replace(" (96°)", "")}</span>
                                  <div className="flex items-center gap-4">
                                      <span className="font-mono text-[#888] text-[0.65rem]">{ing.pct}%</span>
                                      <span className="font-bold text-black min-w-[40px] text-right font-mono">{ing.gram}ml</span>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>

              {/* RIGHT PART: STUB (25%) */}
              <div className="flex-[2.5] bg-[#1a1a1a] text-[#fffbf0] p-6 flex flex-col items-center justify-between relative overflow-hidden">
                  {/* Decorative Elements */}
                  <div className="absolute inset-0 border-[3px] border-[#d4af37]/30 m-2 pointer-events-none"></div>
                  
                  <div className="w-full text-center relative z-10 mt-6">
                      <h4 className="text-xl font-['Radley'] text-[#d4af37] mb-1 tracking-wider">L'Invitation</h4>
                      <p className="text-[0.55rem] uppercase text-white/50 tracking-[3px]">Thẻ Công Thức</p>
                  </div>

                  {/* QR Code Container */}
                  <div className="bg-white p-2 relative z-10 my-4 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                      <img src={qrCodeApi} alt="Fanpage QR" className="w-32 h-32 object-contain" />
                  </div>

                  <div className="w-full text-center relative z-10 mb-6">
                      <p className="text-[0.6rem] uppercase tracking-widest text-[#d4af37] mb-3 font-[Space_Grotesk]">Scan for Support</p>
                      <div className="w-12 h-[1px] bg-[#d4af37] mx-auto mb-3"></div>
                      <div className="text-[0.6rem] text-white/60 italic font-serif">
                          "Memory is the perfume of the soul."
                      </div>
                  </div>
              </div>
          </div>
      ) : (
        /* --- NORMAL DESIGN --- */
        <>
            {/* Visual DNA Bar */}
            <div className="h-1.5 w-full flex">
                {recipe.rawSelected.map((node, idx) => (
                    <div key={idx} style={{backgroundColor: getNodeColor(node.id), flex: 1}} />
                ))}
            </div>

            {/* Header Section */}
            <div className="p-4 border-b border-gray-100">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3 w-full">
                        <div className="w-8 h-8 rounded bg-black text-white flex items-center justify-center font-bold font-[Space_Grotesk] text-xs shrink-0">
                            #{recipe.id + 1000}
                        </div>
                        <div className="w-full min-w-0">
                            <span className="text-[0.55rem] text-gray-400 uppercase tracking-[2px] font-[Space_Grotesk] block mb-1 truncate">
                                {family}
                            </span>
                            <div className="flex items-baseline gap-2">
                                <h3 className="text-sm font-bold text-black font-['Be_Vietnam_Pro'] truncate">
                                    {recipe.rawSelected[0].name} & {recipe.rawSelected[1]?.name}
                                </h3>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex gap-2 shrink-0">
                        {onToggleSave && (
                            <button 
                                onClick={() => onToggleSave(recipe.id)}
                                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all border border-gray-100 hover:border-red-200 ${isSaved ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-300 hover:text-red-400'}`}
                                title={isSaved ? "Bỏ lưu" : "Lưu công thức"}
                            >
                                <Heart size={14} fill={isSaved ? "currentColor" : "none"} />
                            </button>
                        )}
                        <button 
                            onClick={handleExport}
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-black text-[var(--gold)] hover:bg-[#333] transition-all border border-transparent shadow-sm"
                            title="Xuất thẻ công thức (Image)"
                        >
                            <Download size={14} />
                        </button>
                    </div>
                </div>

                {/* Compact Performance Bar */}
                <div className="mt-2 text-[0.65rem] bg-gray-50 text-gray-600 rounded px-3 py-1.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="uppercase tracking-wider font-[Space_Grotesk] text-[0.55rem] md:text-[0.65rem]">Lưu hương:</span>
                        <span className="font-bold font-[Space_Grotesk] text-black">{performance.longevity}</span>
                    </div>
                    <div className="w-px h-3 bg-gray-300"></div>
                    <div className="flex items-center gap-2">
                        <span className="uppercase tracking-wider font-[Space_Grotesk] text-[0.55rem] md:text-[0.65rem]">Tỏa hương:</span>
                        <span className="font-bold font-[Space_Grotesk] text-black">{performance.distance}</span>
                    </div>
                </div>
            </div>

            {/* Ingredients List - Optimized for Mobile Wrapping and Robust Flexbox */}
            <div className="p-4 bg-white flex-1">
                <div className="space-y-2">
                    {ingredients.map((ing, idx) => (
                    <div 
                        key={idx} 
                        className={`flex justify-between items-start py-1 ${ing.isAlcohol ? 'mt-2 pt-2 border-t border-dashed border-gray-200' : ''}`}
                    >
                        <div className="flex items-start gap-3 flex-1 min-w-0 pr-2">
                            {!ing.isAlcohol && (
                                <div 
                                    className="w-2.5 h-2.5 rounded-full border border-gray-200 mt-1 shrink-0"
                                    style={{backgroundColor: getNodeColor(recipe.rawSelected[idx]?.id) || color}}
                                ></div>
                            )}
                            <div className="flex flex-col min-w-0">
                                <span className={`font-medium font-['Be_Vietnam_Pro'] text-gray-900 text-[0.8rem] leading-tight break-words hyphens-auto ${ing.isAlcohol ? 'uppercase font-bold tracking-wide text-xs' : ''}`}>
                                    {ing.name}
                                </span>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-3 shrink-0 pt-0.5">
                            <span className="font-[Space_Grotesk] text-gray-400 text-[0.65rem]">
                                {ing.pct}%
                            </span>
                            <span className="text-right font-bold font-[Space_Grotesk] text-black text-[0.8rem] min-w-[45px]">
                                {ing.gram}ml
                            </span>
                        </div>
                    </div>
                    ))}
                </div>

                {/* Expandable Content Trigger */}
                <button 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full mt-4 flex items-center justify-center gap-1 text-[0.6rem] text-gray-400 hover:text-black transition-colors py-2 uppercase tracking-[1px] font-bold border-t border-gray-100"
                >
                    {isExpanded ? 'Thu gọn' : 'Chi tiết & HDSD'} 
                    {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
            </div>

            {/* Detailed Analysis Section */}
            {isExpanded && (
                <div className="p-4 bg-[#fafafa] border-t border-gray-100 animate-in slide-in-from-top-2 fade-in duration-300">
                    {/* Description - Using text-left for mobile readability */}
                    <div className="mb-4">
                        <p className="text-[0.65rem] text-gray-500 font-['Inter'] italic leading-relaxed text-left break-words hyphens-auto">
                            "{description}"
                        </p>
                    </div>

                    {/* Similar Perfumes */}
                    <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2 text-black">
                            <Sparkles size={12} className="text-[#d4af37]" /> 
                            <span className="text-[0.6rem] font-bold tracking-[2px] uppercase font-[Space_Grotesk]">Gợi ý tương đồng</span>
                        </div>
                        <div className="space-y-2">
                            {similarPerfumes.length > 0 ? similarPerfumes.map((p, i) => (
                                <div key={i} className="bg-white border border-gray-200 p-2 rounded shadow-sm">
                                    <div className="text-[0.7rem] font-bold text-black font-['Be_Vietnam_Pro']">{p.name}</div>
                                </div>
                            )) : (
                                <div className="text-[0.65rem] text-gray-400 italic pl-2">Độc bản.</div>
                            )}
                        </div>
                    </div>

                    {/* Application Guide Toggle */}
                    <div className="mb-2">
                        <div className="flex items-center justify-between mb-2 text-black">
                            <div className="flex items-center gap-2">
                                <Flame size={12} className="text-[#ff4d4d]" /> 
                                <span className="text-[0.6rem] font-bold tracking-[2px] uppercase font-[Space_Grotesk]">Khoa học sử dụng</span>
                            </div>
                            <button 
                                onClick={() => setShowHeatMap(!showHeatMap)}
                                className={`text-[0.6rem] px-2 py-0.5 rounded border font-[Space_Grotesk] transition-colors ${showHeatMap ? 'bg-black text-white border-black' : 'bg-white text-black border-gray-300'}`}
                            >
                                {showHeatMap ? 'Ẩn' : 'Xem'}
                            </button>
                        </div>
                        
                        {/* Heat Map Visualization */}
                        {showHeatMap && (
                            <div className="animate-in zoom-in duration-300">
                                <HeatMap nodes={recipe.rawSelected} />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
      )}
    </div>
  );
};
