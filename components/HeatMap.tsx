import React, { useMemo } from 'react';
import { NodeData } from '../types';

interface HeatMapProps {
  nodes?: NodeData[];
}

export const HeatMap: React.FC<HeatMapProps> = ({ nodes = [] }) => {
  
  // Scientific Scent Application Logic
  const { points, advice, intensity, pointType } = useMemo(() => {
    const activePoints = [];
    let adviceText = "";
    
    // Analyze composition
    const topNotes = nodes.filter(n => n.layer === 'Top');
    const midNotes = nodes.filter(n => n.layer === 'Mid');
    const baseNotes = nodes.filter(n => n.layer === 'Base');
    const season = nodes[0]?.season || 'AU'; 
    
    // Volatility Score (1-10)
    // High top notes = High volatility (Needs pulse points)
    // High base notes = Low volatility (Needs heat zones)
    const total = nodes.length || 1;
    const volatility = (topNotes.length * 3 + midNotes.length * 2 + baseNotes.length * 1) / total;

    // Logic định vị khoa học
    if (baseNotes.length > topNotes.length || season === 'WI') {
        // Hương ấm/nặng hoặc mùa đông: Cần vùng nhiệt lớn để bốc hơi.
        activePoints.push('chest', 'neck');
        adviceText = "Các phân tử hương nền (Base notes) có trọng lượng nặng. Hãy tập trung vào vùng Ngực và Gáy - nơi có nhiệt độ cơ thể cao nhất để 'nung nóng' và giải phóng hương thơm từ từ.";
    } else {
        // Hương nhẹ/bay hơi nhanh: Cần mạch đập để tán hương.
        activePoints.push('wrists', 'innerElbows', 'behindEars');
        adviceText = "Các nốt hương đầu (Top notes) rất dễ bay hơi. Hãy xịt vào Cổ tay, Khuỷu tay trong và Sau tai. Sự chuyển động và mạch đập tại các vị trí này đóng vai trò như 'máy bơm' khuếch tán hương thơm.";
    }

    return { 
        points: activePoints, 
        advice: adviceText,
        intensity: Math.min(0.8, 0.4 + (baseNotes.length * 0.1)), // Base notes create deeper heat
        pointType: baseNotes.length > topNotes.length ? 'diffuse' : 'sharp'
    };
  }, [nodes]);

  return (
    <div className="flex flex-col gap-3">
        <div className="relative w-full h-[340px] bg-[#fafafa] rounded-xl overflow-hidden border border-gray-100 flex items-center justify-center group">
        
        {/* Decorative Background Grid */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{
                 backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', 
                 backgroundSize: '40px 40px'
             }}>
        </div>

        <svg 
            viewBox="0 0 120 280" 
            className="h-full w-[140px] drop-shadow-2xl relative z-10"
            preserveAspectRatio="xMidYMid meet"
        >
            <defs>
                {/* 1. Body Mask: Ensures heat stays inside outline */}
                <mask id="bodyMaskSmooth">
                    <path 
                    d="M60,15 C70,15 78,22 78,32 C78,42 72,48 60,48 C48,48 42,42 42,32 C42,22 50,15 60,15 M60,48 C85,52 95,65 98,90 L92,160 L80,155 L85,95 C80,80 75,70 75,130 L75,260 L45,260 L45,130 C45,70 40,80 35,95 L40,155 L28,160 L22,90 C25,65 35,52 60,48" 
                    fill="white"
                    />
                </mask>

                {/* 2. Thermal Gradient: The "Loang màu" effect */}
                {/* Center is Gold/Amber, fading to transparent */}
                <radialGradient id="heatGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity={intensity} /> 
                    <stop offset="40%" stopColor="#d4af37" stopOpacity={intensity * 0.6} />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                </radialGradient>

                {/* 3. Pulse Point Gradient: Sharper, more intense center */}
                <radialGradient id="pulseGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                    <stop offset="0%" stopColor="#ff4d4d" stopOpacity={intensity * 1.2} />
                    <stop offset="30%" stopColor="#d4af37" stopOpacity={intensity * 0.5} />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* Silhouette Outline */}
            <path 
                d="M60,15 C70,15 78,22 78,32 C78,42 72,48 60,48 C48,48 42,42 42,32 C42,22 50,15 60,15 M60,48 C85,52 95,65 98,90 L92,160 L80,155 L85,95 C80,80 75,70 75,130 L75,260 L45,260 L45,130 C45,70 40,80 35,95 L40,155 L28,160 L22,90 C25,65 35,52 60,48" 
                fill="#ffffff"
                stroke="#e0e0e0"
                strokeWidth="0.8"
                className="drop-shadow-sm"
            />

            {/* Heat Zones Layer */}
            <g mask="url(#bodyMaskSmooth)">
                
                {/* Behind Ears / Neck (Pulse) */}
                {(points.includes('neck') || points.includes('behindEars')) && (
                    <g>
                        <circle cx="50" cy="35" r="12" fill="url(#heatGradient)">
                            <animate attributeName="r" values="10;13;10" dur="4s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.8;1;0.8" dur="4s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="70" cy="35" r="12" fill="url(#heatGradient)">
                            <animate attributeName="r" values="10;13;10" dur="4s" repeatCount="indefinite" begin="0.5s"/>
                            <animate attributeName="opacity" values="0.8;1;0.8" dur="4s" repeatCount="indefinite" begin="0.5s"/>
                        </circle>
                    </g>
                )}

                {/* Chest (Diffusion Zone - Large) */}
                {points.includes('chest') && (
                    <circle cx="60" cy="75" r="25" fill="url(#heatGradient)">
                        <animate attributeName="r" values="24;28;24" dur="6s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.7;0.9;0.7" dur="6s" repeatCount="indefinite" />
                    </circle>
                )}

                {/* Inner Elbows (Mix) */}
                {points.includes('innerElbows') && (
                    <g>
                        <circle cx="38" cy="95" r="15" fill="url(#heatGradient)" opacity="0.8" />
                        <circle cx="82" cy="95" r="15" fill="url(#heatGradient)" opacity="0.8" />
                    </g>
                )}

                {/* Wrists (Pulse Point - Sharp) */}
                {points.includes('wrists') && (
                    <g>
                        <circle cx="28" cy="155" r="10" fill={pointType === 'sharp' ? "url(#pulseGradient)" : "url(#heatGradient)"}>
                             <animate attributeName="r" values="8;11;8" dur="3s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="92" cy="155" r="10" fill={pointType === 'sharp' ? "url(#pulseGradient)" : "url(#heatGradient)"}>
                             <animate attributeName="r" values="8;11;8" dur="3s" repeatCount="indefinite" />
                        </circle>
                    </g>
                )}
            </g>
        </svg>

        <div className="absolute bottom-3 left-0 right-0 text-center">
            <p className="text-[0.55rem] uppercase tracking-[3px] font-bold text-gray-400 font-[Space_Grotesk]">Vùng Tỏa Nhiệt Tối Ưu</p>
        </div>
        </div>
        
        {/* Scientific Explanation */}
        <div className="mt-1 bg-white p-4 rounded-xl border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-dashed border-gray-100">
                <span className={`w-2 h-2 rounded-full ${pointType === 'sharp' ? 'bg-red-400 animate-pulse' : 'bg-[#d4af37] animate-[pulse_3s_infinite]'}`}></span>
                <strong className="text-black uppercase tracking-widest text-[0.6rem] font-[Space_Grotesk]">Cơ chế khuếch tán</strong> 
            </div>
            <p className="text-[0.7rem] text-gray-600 leading-relaxed text-justify font-[Inter] font-light">
                {advice}
            </p>
        </div>
    </div>
  );
};