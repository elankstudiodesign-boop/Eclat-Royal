
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import * as d3 from 'd3';
import { GlobalStyles } from './components/GlobalStyles';
import { AuthOverlay } from './components/AuthOverlay';
import { Sidebar } from './components/Sidebar';
import { D3Chart } from './components/D3Chart';
import { BrandOverlay } from './components/BrandOverlay';
import { LandingPage } from './components/LandingPage';
import { CheckoutModal } from './components/CheckoutModal';
import { OnboardingQuiz } from './components/OnboardingQuiz';
import { OccasionModal } from './components/OccasionModal';
import { PerfumeLibrary } from './components/PerfumeLibrary';
import { NodeData, Recipe, Season, SkinType, Ingredient, CartItem, UserProfile } from './types';
import { Crown, LogOut, ChevronDown } from 'lucide-react';
import { MASTER_NODES } from './utils/contentData';
import { FAMOUS_PERFUMES } from './utils/scentAlgo';

// Map MASTER_NODES to the App's internal NodeData structure
const NODES: NodeData[] = MASTER_NODES.map(node => ({
    id: node.id,
    name: node.name,
    layer: node.layer as any,
    season: ['BRG', 'GTE', 'ROS', 'PEO'].includes(node.id) ? 'SP' : 
            ['LMN', 'LAV', 'WMK'].includes(node.id) ? 'SU' : 
            ['SDW', 'AMB', 'VET', 'VNL'].includes(node.id) ? 'AU' : 'WI',
    long: ['PAT', 'LTH', 'CDW', 'SDW', 'AMB'].includes(node.id) ? 9 : 
          ['WMK', 'VET', 'VNL'].includes(node.id) ? 8 :
          ['ROS', 'JAS', 'BPP'].includes(node.id) ? 6 : 4,
    sill: ['JAS', 'LMN', 'BPP'].includes(node.id) ? 8 : 
          ['ROS', 'LAV'].includes(node.id) ? 6 : 4
}));

// Logic Functions (Unchanged)
function calculateLogic(sel: NodeData[], skin: SkinType, totalVolume: number, concentration: number): Ingredient[] {
    const oilConc = concentration / 100;
    const totalOilVolume = totalVolume * oilConc;
    const alcoholVolume = totalVolume - totalOilVolume;

    let totalParts = 0;
    const partValues = sel.map((n) => {
        let p = n.layer === "Base" ? 5 : n.layer === "Mid" ? 3 : 2;
        if (skin === "DRY" && n.layer === "Base") p += 2;
        if (skin === "OIL" && n.layer === "Top") p += 2;
        totalParts += p;
        return p;
    });

    const ingredients: Ingredient[] = sel.map((n, i) => {
        const pctOfOil = partValues[i] / totalParts;
        return {
            name: n.name,
            pct: (pctOfOil * oilConc * 100).toFixed(1),
            gram: (pctOfOil * totalOilVolume).toFixed(2),
        };
    });

    ingredients.push({
        name: "Cồn (96°)",
        pct: ((alcoholVolume / totalVolume) * 100).toFixed(1),
        gram: alcoholVolume.toFixed(2),
        isAlcohol: true,
    });

    return ingredients;
}

function calculatePerformance(selectedNodes: NodeData[], skin: SkinType) {
    let baseLong = (d3 as any).mean(selectedNodes, (d: any) => d.long) || 0;
    baseLong = baseLong * 1.1;
    if (skin === "DRY") baseLong += 1.2;
    let sillageFactor = (d3 as any).mean(selectedNodes, (d: any) => d.sill) || 0;
    let dist = sillageFactor * 0.25;
    if (skin === "OIL") dist *= 1.4;
    if (skin === "DRY") dist *= 0.8;
    return {
        longevity: `${baseLong.toFixed(1)}h`,
        distance: `${dist.toFixed(1)}m`,
    };
}

const App: React.FC = () => {
  const [unlocked, setUnlocked] = useState(false);
  const [currentAccessCode, setCurrentAccessCode] = useState<string>(''); 
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  
  // User Profiling States
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showOccasion, setShowOccasion] = useState(false);

  // Feature Modal States
  const [showLibrary, setShowLibrary] = useState(false); 

  const [season, setSeason] = useState<Season>('AU');
  const [skin, setSkin] = useState<SkinType>('OIL');
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [showBrand, setShowBrand] = useState(false);
  
  // --- RESIZABLE SIDEBAR STATE ---
  // Lazy initialization with robust checking
  const [sidebarWidth, setSidebarWidth] = useState(() => {
      if (typeof window === 'undefined') return 450;
      try {
          const savedWidth = localStorage.getItem('app_sidebar_width');
          const parsed = savedWidth ? parseInt(savedWidth) : 450;
          return (!isNaN(parsed) && parsed >= 300 && parsed <= 800) ? parsed : 450;
      } catch {
          return 450;
      }
  });
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // --- PERSISTENCE EFFECTS ---
  useEffect(() => {
      localStorage.setItem('app_sidebar_width', sidebarWidth.toString());
  }, [sidebarWidth]);

  // Cart State with robust initialization
  const [cart, setCart] = useState<CartItem[]>(() => {
      try {
          const savedCart = localStorage.getItem('cart');
          const parsed = savedCart ? JSON.parse(savedCart) : [];
          return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
          console.error("Error loading cart:", e);
          return [];
      }
  });

  // Saved Recipes State with robust initialization
  const [savedRecipeIds, setSavedRecipeIds] = useState<number[]>(() => {
      try {
          const savedRecipes = localStorage.getItem('saved_recipes');
          const parsed = savedRecipes ? JSON.parse(savedRecipes) : [];
          return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
          console.error("Error loading recipes:", e);
          return [];
      }
  });

  useEffect(() => {
      localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
      localStorage.setItem('saved_recipes', JSON.stringify(savedRecipeIds));
  }, [savedRecipeIds]);

  // --- RESIZE HANDLERS ---
  const startResizing = useCallback(() => {
      setIsResizing(true);
  }, []);

  const stopResizing = useCallback(() => {
      setIsResizing(false);
  }, []);

  const resize = useCallback((mouseMoveEvent: MouseEvent) => {
      if (isResizing) {
          const newWidth = mouseMoveEvent.clientX;
          if (newWidth >= 300 && newWidth <= 800) {
              setSidebarWidth(newWidth);
          }
      }
  }, [isResizing]);

  useEffect(() => {
      window.addEventListener("mousemove", resize);
      window.addEventListener("mouseup", stopResizing);
      return () => {
          window.removeEventListener("mousemove", resize);
          window.removeEventListener("mouseup", stopResizing);
      };
  }, [resize, stopResizing]);


  const toggleSaveRecipe = (recipeId: number) => {
      if (savedRecipeIds.includes(recipeId)) {
          setSavedRecipeIds(prev => prev.filter(id => id !== recipeId));
      } else {
          setSavedRecipeIds(prev => [...prev, recipeId]);
          playSuccess(); 
      }
  };

  const addToCart = (newItem: CartItem) => {
      setCart(prev => {
          const exists = prev.find(item => item.id === newItem.id);
          if (exists) {
              return prev.map(item => 
                  item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
              );
          }
          return [...prev, newItem];
      });
      alert(`Đã thêm "${newItem.name}" vào giỏ hàng.`);
  };

  const removeFromCart = (id: string) => {
      setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  // Sounds
  const clickSound = useRef<HTMLAudioElement | null>(null);
  const successSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    clickSound.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3");
    successSound.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3");
  }, []);

  const playClick = () => {
    if (clickSound.current) {
        clickSound.current.currentTime = 0;
        clickSound.current.play().catch(() => {});
    }
  };

  const playSuccess = () => {
    if (successSound.current) successSound.current.play().catch(() => {});
  };

  // GENERATE RECIPES ON MOUNT
  useEffect(() => {
    const newRecipes: Recipe[] = [];
    let idCounter = 0;

    // 1. ADD REAL FAMOUS PERFUMES
    FAMOUS_PERFUMES.forEach((perfume) => {
        const mappedNodes: NodeData[] = [];
        perfume.notes.forEach(noteId => {
            const found = NODES.find(n => n.id === noteId);
            if (found) mappedNodes.push(found);
        });

        if (mappedNodes.length >= 2) {
            newRecipes.push({
                id: idCounter++,
                ids: mappedNodes.map(n => n.id),
                rawSelected: mappedNodes,
                primarySeason: mappedNodes[0].season, 
            });
        }
    });

    // 2. PROCEDURAL GENERATION
    const targetTotal = 420;
    const remaining = targetTotal - newRecipes.length;

    const tops = NODES.filter(n => n.layer === 'Top');
    const mids = NODES.filter(n => n.layer === 'Mid');
    const bases = NODES.filter(n => n.layer === 'Base');

    for (let i = 0; i < remaining; i++) {
        let selected: NodeData[] = [];
        const structureType = Math.random();

        if (structureType < 0.4) {
            selected.push(tops[Math.floor(Math.random() * tops.length)]);
            selected.push(mids[Math.floor(Math.random() * mids.length)]);
            selected.push(bases[Math.floor(Math.random() * bases.length)]);
        } 
        else if (structureType < 0.7) {
            selected.push(mids[Math.floor(Math.random() * mids.length)]);
            selected.push(bases[Math.floor(Math.random() * bases.length)]);
            selected.push(bases[Math.floor(Math.random() * bases.length)]);
        }
        else {
            selected.push(tops[Math.floor(Math.random() * tops.length)]);
            selected.push(tops[Math.floor(Math.random() * tops.length)]);
            selected.push(mids[Math.floor(Math.random() * mids.length)]);
        }

        selected = [...new Set(selected)];

        if (selected.length >= 2) {
            newRecipes.push({
              id: idCounter++,
              ids: selected.map((n) => n.id),
              rawSelected: selected,
              primarySeason: selected[0].season,
            });
        }
    }
    
    setRecipes(newRecipes);
  }, []);

  useEffect(() => {
    const colors = {
        'SP': 'var(--accent-sp)',
        'SU': 'var(--accent-su)',
        'AU': 'var(--accent-au)',
        'WI': 'var(--accent-wi)'
    };
    document.documentElement.style.setProperty('--active-color', colors[season]);
  }, [season]);

  const handleUnlock = (code?: string) => {
    playSuccess();
    const finalCode = code || 'GUEST';
    setCurrentAccessCode(finalCode);
    setShowLoginModal(false);

    const rawProfiles = localStorage.getItem('user_profiles');
    const allProfiles = rawProfiles ? JSON.parse(rawProfiles) : [];
    const existingProfile = Array.isArray(allProfiles) ? allProfiles.find((p: UserProfile) => p.accessCode === finalCode) : null;

    if (existingProfile) {
        existingProfile.loginCount += 1;
        existingProfile.lastLogin = new Date().toISOString();
        
        // Safety check for allProfiles being array
        const safeProfiles = Array.isArray(allProfiles) ? allProfiles : [];
        const updatedProfiles = safeProfiles.map((p: UserProfile) => p.accessCode === finalCode ? existingProfile : p);
        localStorage.setItem('user_profiles', JSON.stringify(updatedProfiles));
        
        setUserProfile(existingProfile);
        setShowOccasion(true); 
    } else {
        setShowQuiz(true);
    }
  };

  const handleQuizComplete = (profile: UserProfile) => {
      setUserProfile(profile);
      setShowQuiz(false);
      
      const rawProfiles = localStorage.getItem('user_profiles');
      const allProfiles = rawProfiles ? JSON.parse(rawProfiles) : [];
      const safeProfiles = Array.isArray(allProfiles) ? allProfiles : [];
      
      safeProfiles.push(profile);
      localStorage.setItem('user_profiles', JSON.stringify(safeProfiles));
      
      setUnlocked(true); 
  };

  const handleOccasionSelect = (occasion: string) => {
      if (userProfile) {
          const updatedProfile = { 
              ...userProfile, 
              occasions: [...userProfile.occasions, occasion] 
          };
          setUserProfile(updatedProfile);
          
          const rawProfiles = localStorage.getItem('user_profiles');
          const allProfiles = rawProfiles ? JSON.parse(rawProfiles) : [];
          const safeProfiles = Array.isArray(allProfiles) ? allProfiles : [];
          
          const updatedAll = safeProfiles.map((p: UserProfile) => p.accessCode === currentAccessCode ? updatedProfile : p);
          localStorage.setItem('user_profiles', JSON.stringify(updatedAll));
      }
      setShowOccasion(false);
      setUnlocked(true); 
  };

  const handleBackToHome = () => {
      setUnlocked(false);
      setActiveNodeId(null);
  };

  const handleSeasonChange = (s: Season) => {
    playClick();
    setSeason(s);
    setActiveNodeId(null);
  };

  const handleSkinChange = (s: SkinType) => {
    playClick();
    setSkin(s);
  };

  const handleNodeClick = (id: string) => {
    playClick();
    setActiveNodeId(id);
    // On mobile portrait, scroll to sidebar logic
    // On mobile landscape or desktop, we don't necessarily need to scroll if side-by-side
    if (window.innerWidth < 768 && window.innerHeight > window.innerWidth) {
        const infoPanel = document.getElementById('info-panel');
        if (infoPanel) infoPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeNodeData = useMemo(() => 
    NODES.find(n => n.id === activeNodeId), 
  [activeNodeId]);

  return (
    <>
      <GlobalStyles />
      
      {showCheckout && (
          <CheckoutModal 
            cart={cart} 
            onClose={() => setShowCheckout(false)} 
            onClearCart={clearCart} 
            onRemoveItem={removeFromCart}
            onAddToCart={addToCart}
          />
      )}

      {/* Main Flow Logic */}
      {showQuiz ? (
          <OnboardingQuiz accessCode={currentAccessCode} onComplete={handleQuizComplete} />
      ) : showOccasion && userProfile ? (
          <OccasionModal userName={userProfile.name} onSelect={handleOccasionSelect} />
      ) : !unlocked ? (
        <>
            <LandingPage 
                onOpenLogin={() => setShowLoginModal(true)} 
                cart={cart}
                onAddToCart={addToCart}
                onOpenCart={() => setShowCheckout(true)}
            />
            {showLoginModal && (
                <AuthOverlay 
                    onUnlock={(code) => handleUnlock(code)} 
                    onClose={() => setShowLoginModal(false)}
                />
            )}
        </>
      ) : (
        <>
          {showBrand && <BrandOverlay onClose={() => setShowBrand(false)} />}
          {showLibrary && <PerfumeLibrary onClose={() => setShowLibrary(false)} />}
          
          {/* Main Layout - Optimized for Mobile Scrolling */}
          {/* Use min-h-screen for mobile to allow body scroll, fixed height for desktop */}
          <div className="wrapper unlocked flex flex-col md:flex-row landscape:flex-row w-full bg-[#0a0a0a] min-h-screen md:h-screen landscape:h-screen md:overflow-hidden landscape:overflow-hidden" onMouseUp={stopResizing}>
            
            {/* Mobile Header - Compact (Hidden on Desktop) */}
            <div className="md:hidden w-full p-4 border-b border-[var(--border)] bg-[#0a0a0a] z-20 flex flex-row justify-between items-center shrink-0 sticky top-0 backdrop-blur-md bg-[#0a0a0a]/90">
                <div>
                  <h1 className="font-[Radley] font-normal text-xl text-[var(--gold)] tracking-[2px] m-0">
                    ÉCLAT ROYAL
                  </h1>
                  <div className="text-[0.5rem] tracking-[4px] text-[#666] uppercase mt-1 pl-1 font-[Space_Grotesk]">
                    Maison Fondée en 1809
                  </div>
                </div>
                <button 
                    onClick={handleBackToHome}
                    className="text-gray-500 hover:text-[var(--gold)] transition-colors p-2"
                    title="Trở về trang chủ"
                >
                    <LogOut size={18} />
                </button>
            </div>

            {/* D3 Chart Area - Mobile: Top, Desktop/Landscape: Left/Right Flex */}
            <div className="relative bg-[#0a0a0a] order-1 md:order-2 landscape:order-2 shrink-0 md:flex-1 landscape:flex-1 w-full h-[60vh] md:h-full landscape:h-full overflow-hidden">
                <D3Chart 
                    nodes={NODES}
                    recipes={recipes}
                    currentSeason={season}
                    activeNodeId={activeNodeId}
                    onNodeHover={handleNodeClick}
                    onNodeClick={handleNodeClick}
                />
                
                {/* Scroll hint for mobile portrait only */}
                <div className="absolute bottom-4 left-0 w-full text-center md:hidden landscape:hidden pointer-events-none animate-bounce">
                    <div className="bg-black/50 text-[var(--gold)] px-3 py-1 rounded-full inline-flex items-center gap-1 text-[0.6rem] uppercase tracking-widest border border-[var(--gold)]/20">
                        <ChevronDown size={12} /> Xem công thức
                    </div>
                </div>
            </div>

            {/* Resizable Sidebar Container */}
            <div 
                ref={sidebarRef}
                className="sidebar-container order-2 md:order-1 landscape:order-1 relative z-10 flex bg-[#0a0a0a] border-t md:border-t-0 landscape:border-t-0 md:border-r landscape:border-r border-[var(--border)]"
                style={{ 
                    // Responsive Logic:
                    // Desktop (md): Dynamic width
                    // Mobile Portrait: Full width, auto height to allow scroll
                    // Mobile Landscape: Fixed width (like desktop sidebar)
                    width: window.innerWidth >= 768 ? `${sidebarWidth}px` : (window.innerHeight < 600 ? '350px' : '100%'),
                    minWidth: '300px', 
                    maxWidth: '800px',
                    // Desktop/Landscape: Full height
                    // Mobile Portrait: Auto height (to expand with content and scroll with body)
                    height: window.innerWidth >= 768 || window.innerHeight < 600 ? '100%' : 'auto' 
                }}
            >
                {/* Sidebar Content */}
                <div className="w-full md:h-full landscape:h-full flex-1 overflow-hidden">
                    <Sidebar 
                        season={season}
                        setSeason={handleSeasonChange}
                        skin={skin}
                        setSkin={handleSkinChange}
                        activeNodeId={activeNodeId}
                        activeNodeData={activeNodeData}
                        recipes={recipes}
                        onCalculate={calculateLogic}
                        onPerformance={calculatePerformance}
                        onOpenBrand={() => setShowBrand(true)}
                        onOpenLibrary={() => setShowLibrary(true)} 
                        userProfile={userProfile}
                        savedRecipeIds={savedRecipeIds}
                        onToggleSave={toggleSaveRecipe}
                        onBackToHome={handleBackToHome}
                    />
                </div>
                
                {/* Drag Handle (Desktop Only) */}
                <div 
                    className="hidden md:block w-[4px] h-full cursor-col-resize bg-[#151515] hover:bg-[var(--gold)] active:bg-[var(--gold)] transition-colors shrink-0 z-50 shadow-xl"
                    onMouseDown={startResizing}
                    title="Kéo để thay đổi kích thước"
                />
            </div>

          </div>
        </>
      )}
    </>
  );
};

export default App;
