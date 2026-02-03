
import React, { useEffect, useState, useRef } from 'react';
import { X, ArrowRight, Check, ShoppingBag, Star, RefreshCw } from 'lucide-react';
import { CartItem } from '../types';
import { getShopData, getSiteContent, getSiteText, CMS_UPDATE_EVENT } from '../utils/contentData';

export type ModalType = 'philosophy' | 'atelier' | 'bespoke' | 'branding' | 'masterclass' | 'booking' | 'services' | 'shop' | 'shipping' | 'terms' | 'privacy' | null;

interface DetailModalProps {
  type: ModalType;
  onClose: () => void;
  onSwitch?: (type: ModalType) => void;
  cart: CartItem[];
  onAddToCart: (item: CartItem) => void;
  onOpenCart: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ type, onClose, onSwitch, cart, onAddToCart, onOpenCart }) => {
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'ingredients' | 'bottles' | 'tools' | 'solvents'>('all');
  const [products, setProducts] = useState<any[]>([]);
  const [siteAssets, setSiteAssets] = useState<any[]>([]);
  const [siteText, setSiteText] = useState<any[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Pull to refresh states
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullY, setPullY] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef(0);
  
  useEffect(() => {
    setMounted(true);
    const loadData = () => {
        setProducts(getShopData());
        setSiteAssets(getSiteContent());
        setSiteText(getSiteText());
    };
    
    loadData();

    if (typeof window !== 'undefined') {
        window.addEventListener(CMS_UPDATE_EVENT, loadData);
        window.addEventListener('storage', loadData);
    }

    document.body.style.overflow = 'hidden';
    return () => { 
        document.body.style.overflow = 'auto'; 
        if (typeof window !== 'undefined') {
            window.removeEventListener(CMS_UPDATE_EVENT, loadData);
            window.removeEventListener('storage', loadData);
        }
    };
  }, []);

  // --- PULL TO REFRESH LOGIC ---
  const handleTouchStart = (e: React.TouchEvent) => {
      if (scrollRef.current && scrollRef.current.scrollTop === 0) {
          touchStartRef.current = e.touches[0].clientY;
      } else {
          touchStartRef.current = 0;
      }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
      if (touchStartRef.current > 0 && !selectedProduct) {
          const currentY = e.touches[0].clientY;
          const diff = currentY - touchStartRef.current;
          // Only pull if moving down and at top
          if (diff > 0 && (!scrollRef.current || scrollRef.current.scrollTop === 0)) {
              // Add resistance (logarithmic or just division)
              setPullY(Math.min(diff * 0.4, 150)); 
          }
      }
  };

  const handleTouchEnd = () => {
      if (pullY > 80) { // Threshold to trigger refresh
          setIsRefreshing(true);
          setPullY(80); // Snap to loading position
          
          // Simulate network request / Reload data from local source
          setTimeout(() => {
              const freshProducts = getShopData(); // Re-fetch from utils (LocalStorage)
              setProducts(freshProducts);
              setIsRefreshing(false);
              setPullY(0);
          }, 1000);
      } else {
          setPullY(0); // Snap back
      }
      touchStartRef.current = 0;
  };

  const content = {
    philosophy: { title: "Philosophy", subtitle: "Heritage & Innovation", image: getAsset('modal_philosophy', "https://images.unsplash.com/photo-1615634260167-c8cdede054de"), body: null },
    atelier: { title: "L'Atelier", subtitle: "The Laboratory", image: getAsset('modal_atelier', "https://images.unsplash.com/photo-1519669556878-63bd08b1312b"), body: null },
    bespoke: { title: "Bespoke", subtitle: "Le Sur-Mesure", image: getAsset('modal_bespoke', "https://images.unsplash.com/photo-1556228578-0d85b1a4d571"), body: null },
    masterclass: { title: "Masterclass", subtitle: "Savoir-Faire", image: getAsset('modal_masterclass', "https://images.unsplash.com/photo-1532452119098-a3650b3c46d3"), body: null },
    shop: { title: "Boutique", subtitle: "Collection", image: "", body: null },
    terms: { title: "Terms", subtitle: "Legal", image: getAsset('modal_terms', ""), body: null },
    privacy: { title: "Privacy", subtitle: "Security", image: getAsset('modal_privacy', ""), body: null },
    shipping: { title: "Shipping", subtitle: "Delivery", image: getAsset('modal_shipping', ""), body: null },
  };

  const data = (content as any)[type] || { title: "", subtitle: "", image: "", body: null };

  // SEO Management
  useEffect(() => {
      let title = 'ÉCLAT ROYAL | Điều Chế Nước Hoa & Nguyên Liệu Cao Cấp';
      if (type === 'shop') {
          if (selectedProduct) {
              title = `${safeString(selectedProduct.name)} | ÉCLAT ROYAL Shop`;
          } else {
              title = 'Cửa Hàng Nguyên Liệu & Dụng Cụ | ÉCLAT ROYAL';
          }
      } else if (data && data.title) {
          title = `${safeString(data.title)} | ÉCLAT ROYAL`;
      }
      document.title = title;
      return () => { document.title = 'ÉCLAT ROYAL | Điều Chế Nước Hoa & Nguyên Liệu Cao Cấp'; };
  }, [type, selectedProduct, data?.title]);

  if (!type) return null;

  function safeString(val: any) {
      if (val === null || val === undefined) return '';
      if (typeof val === 'object') return ''; 
      return String(val);
  }

  function formatPrice(p: number) { return p.toLocaleString('vi-VN'); }

  function parsePrice(priceStr: string | number) {
      if (typeof priceStr === 'number') return priceStr;
      if (typeof priceStr !== 'string') return 0;
      return parseInt(priceStr.replace(/\./g, '').replace(' VNĐ', '').replace(' / 10ml', '').replace(' / 5ml', '')) || 0;
  };

  function getAsset(id: string, fallback: string) {
      const found = siteAssets.find(a => a.id === id);
      return found ? found.img : fallback;
  };

  function getText(id: string, fallback: string) {
      const found = siteText.find(t => t.id === id);
      const val = found ? found.content : fallback;
      return typeof val === 'string' ? val : fallback;
  };

  const filteredProducts = activeCategory === 'all' ? products : products.filter(p => p.category === activeCategory);

  const handleSizeChange = (productId: string, size: string) => {
      setSelectedSizes(prev => ({ ...prev, [productId]: size }));
      setActiveImageIndex(0); 
  };

  const addToCartAction = (product: any, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      let price = parsePrice(product.price);
      let compareAtPrice = product.compareAtPrice ? parsePrice(product.compareAtPrice) : undefined;
      let size = undefined;

      if (product.variants && product.variants.length > 0) {
          const selectedSize = selectedSizes[product.id] || product.variants[product.variants.length > 1 ? 1 : 0].size; 
          const variant = product.variants.find((v: any) => v.size === selectedSize);
          if (variant) {
              price = variant.price;
              size = selectedSize;
          }
      }

      const item: CartItem = {
          id: product.id + (size ? `-${size}` : ''),
          name: safeString(product.name),
          price: price,
          quantity: 1,
          img: product.img,
          sub: safeString(product.sub),
          size: size,
          compareAtPrice: compareAtPrice
      };
      onAddToCart(item);
  };

  // Render Product List with Pull to Refresh
  const renderProductList = () => (
      <div 
        ref={scrollRef}
        className="relative h-full overflow-y-auto custom-scrollbar bg-[#fafafa] text-black"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
          {/* Pull Indicator */}
          <div 
            className="absolute top-0 left-0 w-full flex justify-center pointer-events-none transition-all duration-200"
            style={{ 
                transform: `translateY(${pullY - 40}px)`, 
                opacity: Math.min(pullY / 50, 1) 
            }}
          >
              <div className="bg-black text-white p-2 rounded-full shadow-lg">
                  <RefreshCw size={20} className={isRefreshing ? 'animate-spin' : ''} />
              </div>
          </div>

          <div 
            className="p-4 md:p-8 font-['Be_Vietnam_Pro'] animate-in fade-in duration-500 min-h-full"
            style={{ 
                transform: `translateY(${pullY}px)`,
                transition: isRefreshing ? 'transform 0.3s ease' : 'none' 
            }}
          >
            <style dangerouslySetInnerHTML={{__html: `
                .shop-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 16px;
                }
                @media (min-width: 768px) {
                    .shop-grid {
                        grid-template-columns: repeat(4, 1fr);
                        gap: 32px;
                    }
                }
                .product-card {
                    background: white;
                    transition: all 0.3s ease;
                }
                .product-card:hover {
                    transform: translateY(-4px);
                }
            `}} />

            {/* Clean Modern Header with Enhanced Menu */}
            <div className="sticky top-0 z-20 bg-[#fafafa]/95 backdrop-blur-md py-4 mb-8 flex flex-col md:flex-row justify-between items-center border-b border-gray-200">
                <div className="mb-4 md:mb-0 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] font-bold text-black italic">
                        La Collection
                    </h2>
                    <p className="text-[0.6rem] text-gray-500 uppercase tracking-widest mt-1 font-bold">Tuyển tập nguyên liệu 2025</p>
                </div>
                
                <div className="flex gap-2 overflow-x-auto hide-scrollbar max-w-full p-1 w-full md:w-auto">
                    {[
                        { id: 'all', label: 'Tất cả' },
                        { id: 'ingredients', label: 'Nguyên liệu' },
                        { id: 'bottles', label: 'Chai lọ' },
                        { id: 'tools', label: 'Dụng cụ' },
                        { id: 'solvents', label: 'Dung môi' }
                    ].map((cat) => (
                        <button 
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id as any)} 
                            className={`
                                px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap
                                ${activeCategory === cat.id ? 'bg-black text-white shadow-md' : 'bg-white text-gray-500 border border-gray-200 hover:border-black hover:text-black'}
                            `}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="shop-grid pb-24">
                {filteredProducts.map((product, index) => {
                    const hasVariants = product.variants && product.variants.length > 0;
                    const activeSize = selectedSizes[product.id] || (hasVariants ? product.variants[product.variants.length > 1 ? 1 : 0].size : null);
                    const currentPrice = hasVariants ? product.variants.find((v:any) => v.size === activeSize)?.price : parsePrice(product.price);
                    const displayPrice = typeof currentPrice === 'number' ? formatPrice(currentPrice) : String(currentPrice || 0);
                    const hoverImage = product.images && product.images.length > 1 ? product.images[1] : product.img;

                    return (
                    <div 
                        key={product.id} 
                        className="product-card group cursor-pointer relative flex flex-col h-full rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-black/10"
                        onClick={() => { setSelectedProduct(product); setActiveImageIndex(0); }}
                    >
                        {/* Image Area */}
                        <div className="aspect-[4/5] w-full relative overflow-hidden bg-gray-50">
                            <img src={product.img} alt={safeString(product.name)} loading="lazy" className="w-full h-full object-cover transition-opacity duration-500 absolute inset-0 opacity-100 group-hover:opacity-0" />
                            <img src={hoverImage} alt={`${safeString(product.name)} Hover`} loading="lazy" className="w-full h-full object-cover transition-all duration-500 absolute inset-0 opacity-0 scale-105 group-hover:scale-100 group-hover:opacity-100" />
                            
                            {/* Top Badges */}
                            {product.isFeatured && (
                                <span className="absolute top-2 left-2 bg-white/90 backdrop-blur text-[0.55rem] font-bold uppercase tracking-widest px-2 py-1 rounded shadow-sm flex items-center gap-1">
                                    <Star size={8} fill="black" /> Top Pick
                                </span>
                            )}

                            {/* Quick Add Overlay Button */}
                            <button 
                                onClick={(e) => addToCartAction(product, e)}
                                className="absolute bottom-3 right-3 w-10 h-10 bg-white text-black rounded-full shadow-lg flex items-center justify-center translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black hover:text-white"
                                title="Thêm nhanh"
                            >
                                <ShoppingBag size={16} />
                            </button>
                        </div>

                        {/* Content Area */}
                        <div className="p-4 flex flex-col flex-1">
                            <div className="flex-1">
                                <p className="text-[0.6rem] text-gray-400 uppercase tracking-wider mb-1 font-bold">{safeString(product.sub).split('•')[0]}</p>
                                <h3 className="font-['Be_Vietnam_Pro'] font-bold text-sm md:text-base text-black mb-1 line-clamp-2 leading-tight group-hover:underline decoration-1 underline-offset-2">
                                    {safeString(product.name)}
                                </h3>
                            </div>
                            
                            <div className="mt-3 flex items-end justify-between pt-2 border-t border-gray-50">
                                <div className="flex flex-col">
                                    {product.compareAtPrice && (
                                        <span className="text-[0.65rem] text-gray-400 line-through decoration-gray-300">
                                            {formatPrice(product.compareAtPrice)}đ
                                        </span>
                                    )}
                                    <span className="text-sm font-bold text-black font-['Space_Grotesk']">
                                        {displayPrice}<span className="text-[0.6rem] align-top">đ</span>
                                    </span>
                                </div>
                                {hasVariants && (
                                    <span className="text-[0.6rem] bg-gray-100 px-2 py-1 rounded text-gray-600 font-bold border border-gray-200">
                                        {product.variants.length} size
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                )})}
            </div>

            {cart.length > 0 && (
                <div className="fixed bottom-8 right-8 z-50 animate-in zoom-in duration-300">
                    <button onClick={onOpenCart} className="bg-black text-white w-14 h-14 rounded-full shadow-[0_5px_20px_rgba(0,0,0,0.3)] flex items-center justify-center hover:scale-110 transition-transform">
                        <ShoppingBag size={20} strokeWidth={1.5} />
                        <span className="absolute -top-1 -right-1 bg-white text-black border border-gray-200 text-[0.6rem] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
                            {cart.reduce((a,b) => a + b.quantity, 0)}
                        </span>
                    </button>
                </div>
            )}
          </div>
      </div>
  );

  // Render Product Detail
  const renderProductDetail = () => {
      const product = selectedProduct;
      const hasVariants = product.variants && product.variants.length > 0;
      const activeSize = selectedSizes[product.id] || (hasVariants ? product.variants[product.variants.length > 1 ? 1 : 0].size : null);
      const currentPrice = hasVariants ? product.variants.find((v:any) => v.size === activeSize)?.price : parsePrice(product.price);
      
      const images = product.images && product.images.length > 0 ? product.images : [product.img, product.img, product.img];
      const displayPrice = typeof currentPrice === 'number' ? formatPrice(currentPrice) : String(currentPrice || 0);

      return (
          <div className="fixed inset-0 z-[10001] bg-white flex flex-col md:flex-row animate-in fade-in duration-500 font-['Be_Vietnam_Pro']">
              <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 z-50 p-2 bg-black/5 hover:bg-black/10 text-black rounded-full transition-all">
                  <X size={20} />
              </button>

              <div className="w-full md:w-1/2 h-[45vh] md:h-full relative bg-[#f5f5f5]">
                  <div className="w-full h-full relative">
                      <img src={images[activeImageIndex]} alt={safeString(product.name)} className="w-full h-full object-cover transition-opacity duration-500"/>
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-white/50 backdrop-blur-md rounded-full shadow-sm">
                          {images.map((_: any, idx: number) => (
                              <button key={idx} onClick={() => setActiveImageIndex(idx)} className={`w-2 h-2 rounded-full transition-all ${activeImageIndex === idx ? 'bg-black scale-125' : 'bg-white hover:bg-gray-200'}`} />
                          ))}
                      </div>
                  </div>
              </div>

              <div className="w-full md:w-1/2 h-[55vh] md:h-full bg-white overflow-y-auto custom-scrollbar">
                  <div className="p-6 md:p-16 max-w-xl mx-auto flex flex-col min-h-full justify-center">
                      <div className="flex items-center gap-2 text-[0.6rem] text-gray-400 uppercase tracking-[2px] mb-4 font-bold">
                          <span>Shop</span><span>/</span><span>{safeString(product.category) || 'Collection'}</span>
                      </div>
                      
                      <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] text-black mb-4 leading-tight font-bold">{safeString(product.name)}</h2>
                      
                      <div className="text-2xl font-['Space_Grotesk'] text-black mb-8 border-b border-gray-100 pb-6 flex items-baseline gap-1">
                          {displayPrice} <span className="text-sm text-gray-500 font-bold">VND</span>
                      </div>

                      <div className="space-y-6 mb-10">
                          {/* Changed text-justify to text-left for better mobile spacing */}
                          <p className="text-sm md:text-base text-gray-600 font-['Be_Vietnam_Pro'] leading-relaxed text-left break-words hyphens-auto">
                              {safeString(product.description || "Một tuyệt tác từ bộ sưu tập di sản 1809. Được chế tác thủ công với những nguyên liệu tinh tuyển nhất từ Grasse, Pháp.")}
                          </p>
                          <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                              <div><h4 className="text-[0.6rem] uppercase font-bold text-gray-400 mb-1 tracking-widest">Xuất xứ</h4><p className="text-sm font-bold text-black">Grasse, France</p></div>
                              <div><h4 className="text-[0.6rem] uppercase font-bold text-gray-400 mb-1 tracking-widest">Dòng</h4><p className="text-sm font-bold text-black">Haute Parfumerie</p></div>
                          </div>
                      </div>

                      {hasVariants && (
                          <div className="mb-8">
                              <label className="block text-[0.65rem] uppercase font-bold text-black mb-3 tracking-widest">Chọn dung tích</label>
                              <div className="flex flex-wrap gap-3">
                                  {product.variants.map((v: any) => (
                                      <button key={v.size} onClick={() => handleSizeChange(product.id, v.size)} className={`px-6 py-3 text-xs font-bold rounded-lg border transition-all min-w-[100px] ${activeSize === v.size ? 'border-black bg-black text-white shadow-lg' : 'border-gray-200 text-gray-600 hover:border-black'}`}>
                                          {safeString(v.size)}
                                      </button>
                                  ))}
                              </div>
                          </div>
                      )}

                      <button 
                        onClick={(e) => addToCartAction(product, e)} 
                        className="w-full py-4 bg-black text-white font-bold text-xs uppercase tracking-[2px] rounded-xl hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl mb-4 flex items-center justify-center gap-2"
                      >
                          <ShoppingBag size={16} /> Thêm vào giỏ hàng
                      </button>
                      
                      <div className="text-center flex items-center justify-center gap-2 text-gray-500">
                          <Check size={14} className="text-green-500" />
                          <p className="text-[0.6rem] uppercase tracking-widest font-bold">Free shipping on orders over 2.000.000 VND</p>
                      </div>
                  </div>
              </div>
          </div>
      );
  };

  if (type === 'shop') {
      return (
        <div className={`fixed inset-0 z-[10000] bg-white transition-opacity duration-500 ${mounted ? 'opacity-100' : 'opacity-0'} overflow-hidden`}>
            <button onClick={onClose} className="absolute top-4 right-4 z-50 p-2 text-black hover:bg-gray-100 rounded-full transition-all">
                <X size={24} />
            </button>
            <div className="h-full w-full overflow-hidden">
                {selectedProduct ? renderProductDetail() : renderProductList()}
            </div>
        </div>
      )
  }

  // STANDARD CONTENT MODAL
  return (
    <div className={`fixed inset-0 z-[10000] flex justify-end transition-opacity duration-500 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full md:w-[900px] h-full bg-white shadow-2xl flex flex-col md:flex-row overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${mounted ? 'translate-x-0' : 'translate-x-full'}`}>
        <button onClick={onClose} className="absolute top-6 right-6 z-50 p-2 text-black/50 hover:text-black transition-all">
          <X size={24} />
        </button>
        <div className={`w-full md:w-5/12 h-[300px] md:h-full relative overflow-hidden bg-black`}>
          <img src={data.image || getAsset(`modal_${type}`, "")} alt={safeString(data.title)} className="w-full h-full object-cover opacity-100 img-reveal" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10">
            <span className="text-white/60 font-mono text-[0.6rem] uppercase tracking-[4px] mb-4 block">{safeString(data.subtitle)}</span>
            <h2 className="text-white font-serif text-4xl leading-none">{safeString(data.title)}</h2>
          </div>
        </div>
        <div className={`w-full md:w-7/12 h-full overflow-y-auto custom-scrollbar bg-white p-10 md:p-20 flex flex-col`}>
          <div className="flex-1">
            <div className="w-12 h-[2px] bg-black mb-10"></div>
            {/* Changed to text-left for mobile */}
            <div className="text-sm font-sans leading-relaxed text-gray-800 text-left break-words hyphens-auto">
                <div dangerouslySetInnerHTML={{__html: getText(`modal_${type}_body`, 'Đang cập nhật nội dung...')}} />
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-black/10 flex justify-between items-center">
            <span className="font-serif text-lg text-black">ÉCLAT ROYAL</span>
            <button onClick={onClose} className="flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] hover:text-gray-500 transition-colors">
              Đóng <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
