
import React from 'react';

export const GlobalStyles: React.FC = () => {
  return (
    <style dangerouslySetInnerHTML={{ __html: `
      :root {
        --bg: #050505;
        
        /* MONOCHROME LUXURY PALETTE */
        /* Remapping Gold to White/Silver for Professional Lab Look */
        --gold: #ffffff; 
        --gold-bright: #ffffff;
        --gold-dim: rgba(255, 255, 255, 0.15);
        
        --glass: rgba(10, 10, 10, 0.95);
        --border: rgba(255, 255, 255, 0.15);
        --glass-border: rgba(255, 255, 255, 0.15);
        
        /* Seasonal Colors - Desaturated/White based for consistency */
        --accent-sp: #ffffff;
        --accent-su: #f0f0f0;
        --accent-au: #e0e0e0;
        --accent-wi: #cccccc;
        
        --active-color: #ffffff;
        --error: #ff4d4d;
      }

      html {
        scroll-behavior: smooth;
        height: 100%;
        overflow-x: hidden;
      }

      body {
        background: var(--bg);
        color: #e5e5e5;
        font-family: "Inter", sans-serif;
        margin: 0;
        padding: 0;
        overflow-x: hidden; 
        width: 100%;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-rendering: optimizeLegibility;
      }

      /* Typography Utilities */
      .font-serif { font-family: "Playfair Display", serif; }
      .font-mono { font-family: "Space Grotesk", monospace; }
      .font-sans { font-family: "Be Vietnam Pro", sans-serif; }
      
      .tracking-luxury { letter-spacing: 0.2em; }

      /* --- LUXURY SCROLLBAR (Minimalist White) --- */
      * {
        scrollbar-width: thin;
        scrollbar-color: #333 transparent;
      }
      ::-webkit-scrollbar {
        width: 4px;
        height: 4px;
      }
      ::-webkit-scrollbar-track {
        background: transparent;
      }
      ::-webkit-scrollbar-thumb {
        background-color: rgba(255, 255, 255, 0.2);
        border-radius: 10px;
        transition: background-color 0.3s ease;
      }
      ::-webkit-scrollbar-thumb:hover {
        background-color: #ffffff;
      }

      /* Hide scrollbar utility */
      .hide-scrollbar::-webkit-scrollbar { display: none; }
      .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

      /* --- ADVANCED RANGE SLIDER (Pure CSS) --- */
      input[type=range] {
        -webkit-appearance: none; 
        width: 100%; 
        background: transparent; 
        cursor: pointer;
      }

      /* Thumb Styling - The knob */
      input[type=range]::-webkit-slider-thumb {
        -webkit-appearance: none;
        height: 16px;
        width: 16px;
        border-radius: 50%;
        background: #ffffff;
        margin-top: -7px; /* Center thumb on track */
        box-shadow: 0 0 10px rgba(255, 255, 255, 0.5); /* Glowing effect */
        border: 2px solid #000; /* Contrast border */
        transition: transform 0.1s ease, box-shadow 0.2s ease;
      }

      input[type=range]::-webkit-slider-thumb:hover {
        transform: scale(1.2);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.8);
      }

      /* Track Styling - The bar */
      input[type=range]::-webkit-slider-runnable-track {
        width: 100%;
        height: 2px;
        background: rgba(255,255,255,0.15); /* Default gray track */
        border-radius: 2px;
        border: none;
      }

      input[type=range]:focus {
        outline: none;
      }

      /* Animations */
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .animate-fade-up {
        animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }

      /* Selection Color */
      ::selection {
        background: #ffffff;
        color: black;
      }

      /* Glass Panel Utilities */
      .glass-panel {
        background: rgba(10, 10, 10, 0.8);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid var(--glass-border);
      }
      
      /* Wrapper & Sidebar Layout */
      .wrapper {
        display: flex;
        flex-direction: column;
        min-height: 100vh; /* Mobile: Allow natural scroll */
        width: 100%;
        overflow-x: hidden;
      }
      @media (min-width: 768px) {
        .wrapper {
          flex-direction: row;
          height: 100vh; /* Desktop: Fixed height */
          overflow: hidden; /* Desktop: No window scroll, internal scroll only */
        }
      }
    `}} />
  );
};
