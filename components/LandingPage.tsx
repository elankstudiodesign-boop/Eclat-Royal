
import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ShoppingBag, ArrowLeft, Search, RefreshCw, Key, Menu, X, Instagram, Facebook, Fingerprint, ShieldCheck, Mail, FlaskConical, ArrowDown } from 'lucide-react';
import { DetailModal, ModalType } from './DetailModal';
import { OrderTrackingModal } from './OrderTrackingModal';
import { OilSelectionModal } from './OilSelectionModal';
import { CartItem } from '../types';
import { getShowcaseData, getSiteContent, getSiteText, getSubscriptions, getRenewals, CMS_UPDATE_EVENT } from '../utils/contentData';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

interface LandingPageProps {
  onOpenLogin: () => void;
  cart: CartItem[];
  onAddToCart: (item: CartItem) => void;
  onOpenCart: () => void;
}

// --- LUXURY ANIMATION COMPONENTS ---

interface FadeInUpProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

const FadeInUp: React.FC<FadeInUpProps> = ({ children, delay = 0, className = "" }) => (
    <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }} 
        className={className}
    >
        {children}
    </motion.div>
);

// Internal Toast
const Toast = ({ message, onClose }: { message: string; onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white text-black px-8 py-4 z-[13000] flex items-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20"
    >
      <span className="text-xs font-bold uppercase tracking-[2px] font-mono">{message}</span>
    </motion.div>
  );
};

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenLogin, cart, onAddToCart, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Data States
  const [showcaseProducts, setShowcaseProducts] = useState<any[]>([]);
  const [siteAssets, setSiteAssets] = useState<any[]>([]);
  const [siteText, setSiteText] = useState<any[]>([]);
  const [subscriptionPlans, setSubscriptionPlans] = useState<any[]>([]);
  const [renewalPlans, setRenewalPlans] = useState<any[]>([]);
  
  // Interaction States
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [showTracking, setShowTracking] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Oil Selection & Renewal
  const [customizingPlan, setCustomizingPlan] = useState<any | null>(null);
  const [showRenewalModal, setShowRenewalModal] = useState(false);
  const [selectedRenewalPlan, setSelectedRenewalPlan] = useState<any>(null);
  const [renewalCode, setRenewalCode] = useState('');

  // Scroll & Parallax Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: containerRef });
  
  // Parallax Animations
  const heroY = useTransform(scrollY, [0, 1000], [0, 400]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const textY = useTransform(scrollY, [0, 600], [0, 100]);

  // --- DATA LOADING ---
  useEffect(() => {
      const loadAllData = () => {
          setShowcaseProducts(getShowcaseData());
          setSiteAssets(getSiteContent());
          setSiteText(getSiteText());
          setSubscriptionPlans(getSubscriptions());
          setRenewalPlans(getRenewals());
      };
      loadAllData();
      if (typeof window !== 'undefined') {
          window.addEventListener(CMS_UPDATE_EVENT, loadAllData);
          window.addEventListener('storage', loadAllData);
      }
      return () => {
          if (typeof window !== 'undefined') {
              window.removeEventListener(CMS_UPDATE_EVENT, loadAllData);
              window.removeEventListener('storage', loadAllData);
          }
      };
  }, []);

  const getAsset = (id: string, fallback: string) => {
      const found = siteAssets.find(a => a.id === id);
      return found ? found.img : fallback;
  };

  const getText = (id: string, fallback: string) => {
      const found = siteText.find(t => t.id === id);
      const val = found ? found.content : fallback;
      // Safety guard against object content in text fields
      return typeof val === 'string' ? val : fallback;
  };

  const safeString = (val: any) => {
      if (val === null || val === undefined) return '';
      if (typeof val === 'object') return '';
      return String(val);
  };

  const safePrice = (val: any) => {
      if (typeof val === 'number') return val;
      if (typeof val === 'string') {
          const parsed = parseFloat(val.replace(/[^0-9.]/g, ''));
          return isNaN(parsed) ? 0 : parsed;
      }
      return 0;
  };

  useEffect(() => {
    const handleScroll = () => {
        if (containerRef.current) {
            setScrolled(containerRef.current.scrollTop > 50);
        }
    };
    const container = containerRef.current;
    if (container) container.addEventListener('scroll', handleScroll);
    return () => container?.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollShowcase = (direction: 'left' | 'right') => {
    if (showcaseRef.current) {
        const scrollAmount = direction === 'left' ? -400 : 400;
        showcaseRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const showToast = (msg: string) => {
      setToastMessage(null); 
      setTimeout(() => setToastMessage(msg), 10);
  };

  const handleAddToCart = (item: CartItem) => {
      onAddToCart(item);
      showToast(`Added ${item.name} to cart`);
  };

  // --- LOGIC FUNCTIONS ---
  const initSubscriptionAdd = (plan: any) => {
      if (plan.allowCustomization) {
          setCustomizingPlan(plan);
      } else {
          handleAddSubscription(plan, plan.defaultOils);
      }
  };

  const handleAddSubscription = (plan: any, selectedOils: string[]) => {
      handleAddToCart({
          id: plan.id,
          name: `MEMBERSHIP: ${safeString(plan.name)}`,
          sub: `${plan.bottleCount} Bottles Config`,
          price: safePrice(plan.price),
          quantity: 1,
          img: "https://images.unsplash.com/photo-1550525811-e5869dd03032?q=80&w=2670&auto=format&fit=crop",
          size: "FULL SET",
          selectedOils: selectedOils,
          compareAtPrice: plan.compareAtPrice ? safePrice(plan.compareAtPrice) : undefined
      });
      setCustomizingPlan(null);
      onOpenCart();
  };

  const initRenewalAdd = (plan: any) => {
      setSelectedRenewalPlan(plan);
      setShowRenewalModal(true);
      setRenewalCode('');
  };

  const confirmRenewalAdd = () => {
      if (!renewalCode.trim()) {
          alert("Vui lòng nhập mã tài khoản cần gia hạn.");
          return;
      }
      if (selectedRenewalPlan) {
          handleAddToCart({
              id: selectedRenewalPlan.id,
              name: `EXTENSION: ${safeString(selectedRenewalPlan.name)}`,
              sub: "Gia hạn quyền truy cập",
              price: safePrice(selectedRenewalPlan.price),
              quantity: 1,
              img: "https://images.unsplash.com/photo-1550525811-e5869dd03032?q=80&w=2670&auto=format&fit=crop",
              size: selectedRenewalPlan.period,
              renewalForCode: renewalCode.toUpperCase().trim(),
              compareAtPrice: selectedRenewalPlan.compareAtPrice ? safePrice(selectedRenewalPlan.compareAtPrice) : undefined
          });
          setShowRenewalModal(false);
          setSelectedRenewalPlan(null);
          onOpenCart();
      }
  };

  return (
    <div 
        ref={containerRef}
        className="h-[100dvh] w-full overflow-y-auto overflow-x-hidden bg-[#050505] text-[#f0f0f0] font-sans selection:bg-white selection:text-black scroll-smooth"
    >
      <AnimatePresence>
        {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
      </AnimatePresence>

      <DetailModal 
        type={activeModal} 
        onClose={() => setActiveModal(null)} 
        onSwitch={(type) => setActiveModal(type)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onOpenCart={onOpenCart}
      />

      {showTracking && <OrderTrackingModal onClose={() => setShowTracking(false)} />}

      {customizingPlan && (
          <OilSelectionModal 
            planName={safeString(customizingPlan.name)}
            limit={customizingPlan.bottleCount}
            defaultSelection={customizingPlan.defaultOils}
            onClose={() => setCustomizingPlan(null)}
            onConfirm={(selected) => handleAddSubscription(customizingPlan, selected)}
          />
      )}

      {/* Renewal Modal */}
      <AnimatePresence>
        {showRenewalModal && selectedRenewalPlan && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[13000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
            >
                <motion.div 
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="w-full max-w-md bg-black border border-white/20 p-10 text-center relative"
                >
                    <button onClick={() => setShowRenewalModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"><X size={20} /></button>
                    
                    <div className="mb-8">
                        <RefreshCw size={32} className="mx-auto text-white mb-4" strokeWidth={1} />
                        <h3 className="font-serif text-2xl text-white mb-2 tracking-wide">Gia Hạn Tài Khoản</h3>
                        <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">{safeString(selectedRenewalPlan.name)}</p>
                    </div>
                    
                    <div className="space-y-8">
                        <div className="relative group text-left">
                            <label className="block text-[0.6rem] uppercase tracking-[3px] text-gray-500 font-bold mb-3">Mã Truy Cập Cũ</label>
                            <input type="text" autoFocus className="w-full bg-transparent border-b border-gray-700 py-3 text-white text-lg font-mono tracking-[4px] outline-none focus:border-white transition-all placeholder:text-gray-800 uppercase" placeholder="ENTER CODE" value={renewalCode} onChange={(e) => setRenewalCode(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && confirmRenewalAdd()} />
                        </div>
                        <button onClick={confirmRenewalAdd} className="w-full py-4 bg-white text-black font-bold text-xs uppercase tracking-[3px] hover:bg-gray-200 transition-all">Xác Nhận</button>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 px-8 md:px-12 py-6 transition-all duration-700 flex justify-between items-center ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}
      >
        <div className="cursor-pointer group z-50" onClick={() => containerRef.current?.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="font-[Radley] text-2xl tracking-[2px] font-bold text-white relative">
                ÉCLAT ROYAL
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500"></span>
            </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12 text-xs uppercase tracking-[2px] font-bold text-gray-300 font-mono">
            {['GÓI HỘI VIÊN', 'CỬA HÀNG', 'THẾ GIỚI 1809'].map((item, idx) => (
                <button 
                    key={idx}
                    onClick={() => {
                        if (idx === 0) document.getElementById('subscriptions')?.scrollIntoView({behavior: 'smooth'});
                        if (idx === 1) document.getElementById('boutique-showcase')?.scrollIntoView({behavior: 'smooth'});
                        if (idx === 2) setActiveModal('atelier');
                    }}
                    className="hover:text-white transition-colors relative group"
                >
                    {item}
                    <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-white group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
                </button>
            ))}
            
            <div className="w-[1px] h-4 bg-gray-700 mx-2"></div>

            <div className="flex items-center gap-6">
                <button onClick={() => setShowTracking(true)} className="hover:text-white transition-colors"><Search size={16} /></button>
                <button onClick={onOpenCart} className="relative hover:text-white transition-colors">
                    <ShoppingBag size={16} />
                    {cart.length > 0 && <span className="absolute -top-2 -right-2 w-1.5 h-1.5 bg-white rounded-full"></span>}
                </button>
                <button onClick={onOpenLogin} className="border border-white/30 px-5 py-2 hover:bg-white hover:text-black transition-all text-xs font-bold tracking-widest">MEMBER ACCESS</button>
            </div>
        </div>

        <button className="md:hidden text-white z-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center space-y-8"
            >
                {['GÓI HỘI VIÊN', 'CỬA HÀNG', 'THẾ GIỚI 1809'].map((item, idx) => (
                    <button 
                        key={idx}
                        onClick={() => {
                            setMobileMenuOpen(false);
                            if (idx === 0) document.getElementById('subscriptions')?.scrollIntoView({behavior: 'smooth'});
                            if (idx === 1) document.getElementById('boutique-showcase')?.scrollIntoView({behavior: 'smooth'});
                            if (idx === 2) setActiveModal('atelier');
                        }}
                        className="font-serif text-3xl text-white hover:text-gray-300 transition-colors uppercase"
                    >
                        {item}
                    </button>
                ))}
                <button onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }} className="text-xs uppercase tracking-[3px] border border-white px-8 py-3 mt-8">Member Access</button>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - The "Showroom" */}
      <header className="relative h-[100dvh] flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY, opacity: heroOpacity }}>
            <img 
                src={getAsset('hero_bg', "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2574&auto=format&fit=crop")} 
                alt="Éclat Royal Hero" 
                className="w-full h-[120%] object-cover opacity-80 scale-105 img-reveal" // Color image, no filter
            />
            {/* Cinematic Grain Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#050505]"></div>
        </motion.div>

        <motion.div className="relative z-10 max-w-5xl space-y-10" style={{ y: textY }}>
            <FadeInUp delay={0.2}>
                <div className="inline-flex items-center gap-4 border border-white/20 px-6 py-2 bg-black/20 backdrop-blur-md rounded-full">
                    <span className="w-1 h-1 bg-white rounded-full animate-pulse"></span>
                    <span className="text-[0.6rem] uppercase tracking-[4px] font-mono text-white/80">Olfactory Engineering v2.0</span>
                </div>
            </FadeInUp>
            
            <motion.h1 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 1.2, ease: "circOut" }}
                className="text-6xl md:text-9xl font-serif font-medium text-white tracking-tight leading-[0.9] mix-blend-overlay"
                style={{ textWrap: "balance" }}
                dangerouslySetInnerHTML={{__html: getText('hero_title', 'The Art of <br/> <span class="italic font-light">Memory</span>')}}
            />
            
            <FadeInUp delay={0.6}>
                <p className="text-gray-300 max-w-lg mx-auto text-sm md:text-base font-light leading-relaxed tracking-wide break-words hyphens-auto">
                    Không chỉ là nước hoa. Đó là phòng thí nghiệm cá nhân, nơi bạn làm chủ nghệ thuật điều chế với sự hỗ trợ của khoa học dữ liệu.
                </p>
            </FadeInUp>

            <FadeInUp delay={0.8} className="flex flex-col md:flex-row items-center justify-center gap-6 pt-8">
                <button 
                    onClick={() => document.getElementById('subscriptions')?.scrollIntoView({behavior: 'smooth'})}
                    className="px-12 py-4 bg-white text-black font-bold text-xs uppercase tracking-[3px] hover:bg-gray-200 transition-colors duration-500"
                >
                    Khám Phá Các Gói
                </button>
                <button 
                    onClick={() => document.getElementById('boutique-showcase')?.scrollIntoView({behavior: 'smooth'})}
                    className="px-12 py-4 text-white border border-white/30 font-bold text-xs uppercase tracking-[3px] hover:border-white hover:bg-white/5 transition-all duration-500 flex items-center gap-4 group"
                >
                    Cửa Hàng <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
                </button>
            </FadeInUp>
        </motion.div>
        
        <motion.div style={{ opacity: heroOpacity }} className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
            <ArrowDown size={24} />
        </motion.div>
      </header>

      {/* L'Adhésion (Subscriptions) - The "Menu" Design */}
      <section id="subscriptions" className="py-40 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

        <div className="max-w-7xl mx-auto relative z-10">
            <FadeInUp className="text-center mb-32">
                <span className="text-white text-xs font-mono uppercase tracking-[4px] mb-6 block">Membership</span>
                <h2 className="text-5xl md:text-8xl font-serif text-white mb-8" style={{ textWrap: "balance" }}>L'Adhésion Privilège</h2>
                <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent mx-auto"></div>
            </FadeInUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10">
                {subscriptionPlans.map((plan, idx) => {
                    const price = safePrice(plan.price);
                    const compareAtPrice = safePrice(plan.compareAtPrice);
                    const isRecommended = plan.recommended;

                    return (
                    <FadeInUp delay={idx * 0.2} key={idx} className="h-full">
                        <div 
                            className={`
                                h-full relative p-10 transition-all duration-700 group flex flex-col justify-between
                                border-r border-b border-white/10 hover:bg-[#0a0a0a]
                                ${isRecommended ? 'bg-[#0a0a0a]' : 'bg-black'}
                            `}
                        >
                            {isRecommended && (
                                <div className="absolute top-4 right-4 text-black bg-white text-[0.55rem] font-bold uppercase tracking-[3px] px-2 py-1">
                                    Recommended
                                </div>
                            )}

                            <div>
                                <h3 className="text-3xl font-serif mb-2 text-white">{safeString(plan.name)}</h3>
                                <p className="text-[0.6rem] uppercase tracking-[3px] text-zinc-500 font-mono mb-8 border-b border-white/10 pb-8">{safeString(plan.sub)}</p>
                                
                                <div className="mb-10">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-light text-white font-serif">{(price / 1000).toLocaleString('en-US')}</span>
                                        <span className="text-zinc-500 text-xs font-bold uppercase">k VND</span>
                                    </div>
                                    {compareAtPrice > 0 && (
                                        <span className="text-xs text-zinc-600 line-through decoration-zinc-600 font-mono block mt-1">{(compareAtPrice / 1000).toLocaleString('en-US')}k VND</span>
                                    )}
                                </div>

                                <ul className="space-y-4 mb-10">
                                    {Array.isArray(plan.digital_features) && plan.digital_features.map((f: string, i: number) => (
                                        <li key={i} className="flex items-start gap-4 text-xs text-zinc-400 font-light tracking-wide break-words">
                                            <span className="w-1 h-1 bg-white rounded-full mt-1.5 shrink-0"></span>
                                            {safeString(f)}
                                        </li>
                                    ))}
                                    <li className="pt-4 border-t border-white/5"></li>
                                    {Array.isArray(plan.physical_gift) && plan.physical_gift.map((g: string, i: number) => (
                                        <li key={`g-${i}`} className="flex items-start gap-4 text-xs text-zinc-300 font-light tracking-wide break-words">
                                            <span className="w-1 h-1 bg-white/50 rounded-full mt-1.5 shrink-0"></span>
                                            {safeString(g)}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button 
                                onClick={() => initSubscriptionAdd(plan)} 
                                className={`
                                    w-full py-4 text-[0.6rem] font-bold uppercase tracking-[4px] transition-all duration-500 border
                                    bg-transparent text-white border-white/20 hover:border-white hover:bg-white hover:text-black
                                `}
                            >
                                Đăng Ký Ngay
                            </button>
                        </div>
                    </FadeInUp>
                )})}
            </div>
            
            {/* Minimal Renewal Section */}
            <div className="mt-32 border-t border-white/10 pt-20">
                <FadeInUp className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-md">
                        <h3 className="text-3xl font-serif text-white mb-4">Gia Hạn Tài Khoản</h3>
                        <p className="text-zinc-500 text-sm font-light">Dành cho thành viên đã sở hữu bộ Kit. Tiếp tục quyền truy cập với chi phí tối ưu.</p>
                    </div>
                    <div className="hidden md:block w-32 h-[1px] bg-white/20 mb-4"></div>
                </FadeInUp>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
                    {renewalPlans.map((plan, idx) => (
                        <button 
                            key={idx} 
                            onClick={() => initRenewalAdd(plan)} 
                            className="bg-[#050505] p-8 hover:bg-[#0a0a0a] transition-colors text-left group"
                        >
                            <span className="text-[0.6rem] uppercase tracking-[3px] text-zinc-500 block mb-2 group-hover:text-white transition-colors">{safeString(plan.name)}</span>
                            <div className="flex justify-between items-end">
                                <span className="font-serif text-2xl text-white">{(safePrice(plan.price)/1000).toLocaleString()}k</span>
                                <ArrowRight size={16} className="text-zinc-700 group-hover:text-white transition-colors" />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Boutique Showcase - Horizontal Scroll (Magazine Style) */}
      <section id="boutique-showcase" className="py-32 bg-[#050505] border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-16 flex justify-between items-end">
              <FadeInUp>
                  <h2 className="text-5xl md:text-7xl text-white font-serif italic">La Collection</h2>
                  <p className="text-zinc-500 text-xs uppercase tracking-[3px] font-[Space_Grotesk] mt-2">Tuyển tập nguyên liệu & dụng cụ</p>
              </FadeInUp>
              <div className="flex gap-4">
                  <button onClick={() => scrollShowcase('left')} className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-white transition-colors text-white"><ArrowLeft size={16}/></button>
                  <button onClick={() => scrollShowcase('right')} className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-white transition-colors text-white"><ArrowRight size={16}/></button>
              </div>
          </div>

          <div ref={showcaseRef} className="flex overflow-x-auto gap-px bg-white/5 border-y border-white/5 snap-x snap-mandatory hide-scrollbar">
              {showcaseProducts.map((product, idx) => (
                  <FadeInUp key={product.id} delay={idx * 0.1} className="snap-center shrink-0 w-[300px] md:w-[400px] bg-[#050505] group cursor-pointer border-r border-white/5 relative">
                      <div onClick={() => setActiveModal('shop')} className="h-full p-8 flex flex-col">
                          <div className="aspect-[3/4] mb-8 overflow-hidden">
                              {/* Color Image with Scale Effect */}
                              <img src={product.img} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s]" alt={safeString(product.name)} loading="lazy" />
                          </div>
                          <div className="mt-auto">
                              <p className="text-[0.6rem] text-white uppercase tracking-[3px] mb-2 font-mono">No. {idx + 1}</p>
                              <h3 className="text-2xl font-serif text-white mb-2">{safeString(product.name)}</h3>
                              <div className="flex justify-between items-center border-t border-white/10 pt-4 mt-4">
                                  <span className="text-sm font-mono text-zinc-400">
                                      {(typeof product.price === 'number' ? product.price : parseFloat(product.price) || 0).toLocaleString()} VND
                                  </span>
                                  <span className="text-[0.6rem] uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 transition-opacity">View Detail</span>
                              </div>
                          </div>
                      </div>
                  </FadeInUp>
              ))}
              {/* "View All" Card */}
              <div onClick={() => setActiveModal('shop')} className="snap-center shrink-0 w-[200px] bg-[#050505] flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors">
                  <div className="text-center group">
                      <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:border-white transition-colors">
                          <ArrowRight size={24} className="text-white" />
                      </div>
                      <span className="text-xs uppercase tracking-[3px] font-bold text-white">All Items</span>
                  </div>
              </div>
          </div>
      </section>

      {/* Services Grid (The "Grid" Design) */}
      <section className="bg-[#050505] border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2">
              <FadeInUp className="aspect-square md:aspect-auto border-r border-b border-white/10 relative group overflow-hidden cursor-pointer">
                  <div onClick={() => setActiveModal('atelier')} className="absolute inset-0">
                      <img src={getAsset('atelier_1', "https://images.unsplash.com/photo-1616092787680-369e0b230238")} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700" alt="Atelier" />
                      <div className="absolute inset-0 flex flex-col justify-center items-center p-12 text-center mix-blend-difference">
                          <h3 className="text-4xl md:text-6xl font-serif text-white mb-4 italic">L'Atelier</h3>
                          <p className="text-xs font-mono uppercase tracking-[4px] text-white/80">The Laboratory 1809</p>
                      </div>
                  </div>
              </FadeInUp>
              <div className="grid grid-rows-2">
                  <FadeInUp delay={0.1} className="border-b border-white/10 p-12 flex flex-col justify-center hover:bg-white/5 transition-colors cursor-pointer group" >
                      <div onClick={() => setActiveModal('bespoke')}>
                          <Fingerprint size={32} className="text-white mb-6" strokeWidth={1} />
                          <h3 className="text-2xl font-serif text-white mb-2">Le Sur-Mesure</h3>
                          <p className="text-sm text-zinc-500 font-light leading-relaxed">Dịch vụ điều chế cá nhân hóa (Bespoke). Bản đồ khứu giác độc bản của riêng bạn.</p>
                      </div>
                  </FadeInUp>
                  <FadeInUp delay={0.2} className="border-b border-white/10 p-12 flex flex-col justify-center hover:bg-white/5 transition-colors cursor-pointer group">
                      <div onClick={() => setActiveModal('masterclass')}>
                          <FlaskConical size={32} className="text-white mb-6" strokeWidth={1} />
                          <h3 className="text-2xl font-serif text-white mb-2">Masterclass</h3>
                          <p className="text-sm text-zinc-500 font-light leading-relaxed">Khóa học chuyên sâu cùng Master Perfumer. Đánh thức giác quan thứ năm.</p>
                      </div>
                  </FadeInUp>
              </div>
          </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-24 px-6 bg-black text-center">
          <div className="mb-12">
              <button onClick={onOpenLogin} className="text-[0.6rem] text-zinc-800 hover:text-zinc-600 uppercase tracking-widest flex items-center justify-center gap-2 mx-auto transition-colors">
                  <ShieldCheck size={12} /> Admin Portal
              </button>
          </div>

          <FadeInUp className="space-y-12">
              <div>
                  <h2 className="font-[Radley] text-5xl md:text-7xl tracking-tighter text-white mb-4">ÉCLAT ROYAL</h2>
                  <p className="text-[0.6rem] text-zinc-500 uppercase tracking-[6px] font-mono">Maison Fondée en 1809 • Paris</p>
              </div>
              
              <div className="flex justify-center gap-12 text-[0.6rem] text-zinc-400 font-bold uppercase tracking-[2px] font-mono">
                  <button onClick={() => setActiveModal('terms')} className="hover:text-white transition-colors">Terms</button>
                  <button onClick={() => setActiveModal('privacy')} className="hover:text-white transition-colors">Privacy</button>
                  <button onClick={() => setActiveModal('shipping')} className="hover:text-white transition-colors">Shipping</button>
              </div>

              <div className="flex justify-center gap-8">
                  <Instagram size={20} className="text-zinc-600 hover:text-white cursor-pointer transition-colors" />
                  <Facebook size={20} className="text-zinc-600 hover:text-white cursor-pointer transition-colors" onClick={() => window.open(getText('contact_facebook', 'https://www.facebook.com/eclatroyal1809'), '_blank')} />
                  <Mail size={20} className="text-zinc-600 hover:text-white cursor-pointer transition-colors" onClick={() => window.open(`mailto:${getText('contact_email', 'eclatroyal1809@gmail.com')}`)} />
              </div>
          </FadeInUp>
      </footer>
    </div>
  );
};
