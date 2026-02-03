
import React, { useEffect, useState } from 'react';
import { X, Crown, ArrowRight, Instagram, Facebook, Feather } from 'lucide-react';
import { getSiteText, CMS_UPDATE_EVENT } from '../utils/contentData';

interface BrandOverlayProps {
  onClose: () => void;
}

export const BrandOverlay: React.FC<BrandOverlayProps> = ({ onClose }) => {
  const [siteText, setSiteText] = useState<any[]>([]);

  useEffect(() => {
      const loadData = () => {
          setSiteText(getSiteText());
      };
      loadData();

      if (typeof window !== 'undefined') {
          window.addEventListener(CMS_UPDATE_EVENT, loadData);
          window.addEventListener('storage', loadData); // Listen for cross-tab updates
      }
      return () => {
          if (typeof window !== 'undefined') {
              window.removeEventListener(CMS_UPDATE_EVENT, loadData);
              window.removeEventListener('storage', loadData);
          }
      };
  }, []);

  // Helper to get text content
  const getText = (id: string, fallback: string) => {
      const found = siteText.find(t => t.id === id);
      return found ? found.content : fallback;
  };

  return (
    <div className="fixed inset-0 z-[9000] bg-[#fffbf0] text-black flex items-center justify-center p-0 md:p-8 animate-in fade-in duration-700">
      <div className="w-full h-full max-w-[1400px] bg-white shadow-2xl relative flex flex-col md:flex-row overflow-hidden border border-[#1a1a1a]">
        
        {/* Close Button - Minimalist */}
        <button 
            onClick={onClose} 
            className="absolute top-6 right-6 z-50 group flex items-center gap-2 mix-blend-difference text-gray-500 hover:text-black transition-colors"
        >
            <span className="text-[0.6rem] uppercase tracking-[3px] opacity-0 group-hover:opacity-100 transition-opacity font-['Playfair_Display']">Đóng</span>
            <X size={24} strokeWidth={1} />
        </button>

        {/* Left Side - The "Diptyque" Style Visual */}
        <div className="w-full md:w-5/12 relative border-r border-[#1a1a1a] flex flex-col items-center justify-center p-12 bg-[#fdfbf7]">
            {/* Decorative Oval Frame (CSS Only) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                 <div className="w-[80%] h-[70%] border-[20px] border-double border-black rounded-[50%]"></div>
            </div>

            <div className="relative z-10 text-center space-y-8">
                <Crown size={40} strokeWidth={1} className="mx-auto text-black" />
                
                {/* KEEP RADLEY FOR BRAND NAME */}
                <h1 className="font-[Radley] text-5xl md:text-7xl leading-none tracking-tight">
                    ÉCLAT <br/>
                    <span className="italic font-light font-[Radley]">Royal</span>
                </h1>

                <div className="w-16 h-[1px] bg-black mx-auto"></div>

                <div className="space-y-4 max-w-md mx-auto">
                    <p className="font-['Playfair_Display'] text-lg italic text-[#333]">
                        "Di sản mùi hương từ thời Napoléon."
                    </p>
                    <p className="font-[Space_Grotesk] text-[0.6rem] uppercase tracking-[4px] text-gray-500">
                        Maison Fondée en 1809 • Paris
                    </p>
                </div>
            </div>

            <div className="absolute bottom-8 left-0 right-0 text-center">
                <Feather size={20} strokeWidth={1} className="mx-auto animate-pulse text-gray-400" />
            </div>
        </div>

        {/* Right Side - Content */}
        <div className="w-full md:w-7/12 bg-white overflow-y-auto custom-scrollbar">
            <div className="p-8 md:p-16 space-y-16">
                
                {/* Intro Section */}
                <section>
                    <h3 className="font-[Space_Grotesk] text-xs font-bold uppercase tracking-[4px] mb-6 text-gray-400">Lịch Sử & Di Sản</h3>
                    <p className="font-['Playfair_Display'] text-xl md:text-2xl leading-relaxed text-[#1a1a1a] text-justify">
                        {getText('brand_intro', 'Khởi nguồn từ một xưởng điều chế nhỏ tại Grasse vào năm 1809, Éclat Royal đã phục vụ giới quý tộc châu Âu qua ba thế kỷ. Ngày nay, chúng tôi kết hợp kho lưu trữ công thức cổ đại với khoa học dữ liệu hiện đại để tạo ra những mùi hương độc bản vượt thời gian.')}
                    </p>
                </section>

                {/* Services - Bento Grid Style */}
                <section>
                    <h3 className="font-[Space_Grotesk] text-xs font-bold uppercase tracking-[4px] mb-6 text-gray-400">Dịch Vụ Hoàng Gia</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-6 border border-gray-100 hover:border-black transition-colors duration-500 group cursor-pointer bg-[#fafafa]">
                            <div className="mb-4 text-gray-400 group-hover:text-black transition-colors font-[Space_Grotesk]">01</div>
                            <h4 className="font-['Playfair_Display'] text-2xl italic mb-2">Le Sur-Mesure</h4>
                            <p className="text-xs text-gray-500 font-[Inter] leading-5">
                                Quy trình "May đo" mùi hương cá nhân hóa. Phân tích sinh trắc học da và ký ức để tạo ra hương thơm độc nhất.
                            </p>
                        </div>
                        <div className="p-6 border border-gray-100 hover:border-black transition-colors duration-500 group cursor-pointer bg-[#fafafa]">
                            <div className="mb-4 text-gray-400 group-hover:text-black transition-colors font-[Space_Grotesk]">02</div>
                            <h4 className="font-['Playfair_Display'] text-2xl italic mb-2">Olfactory Logo</h4>
                            <p className="text-xs text-gray-500 font-[Inter] leading-5">
                                Thiết kế bộ nhận diện mùi hương độc quyền cho không gian sống, khách sạn 5 sao và thương hiệu xa xỉ.
                            </p>
                        </div>
                        <div className="p-6 border border-gray-100 hover:border-black transition-colors duration-500 group cursor-pointer bg-[#fafafa] md:col-span-2">
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="mb-4 text-gray-400 group-hover:text-black transition-colors font-[Space_Grotesk]">03</div>
                                    <h4 className="font-['Playfair_Display'] text-2xl italic mb-2">L'Atelier 1809</h4>
                                    <p className="text-xs text-gray-500 font-[Inter] leading-5">
                                        Trải nghiệm nghệ thuật điều chế nước hoa thủ công tại phòng Lab di sản của chúng tôi.
                                    </p>
                                </div>
                                <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500" strokeWidth={1} />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer / Contact */}
                <section className="pt-12 border-t border-gray-100">
                    <div className="flex flex-col md:flex-row justify-between gap-8">
                        <div className="space-y-4">
                            <h3 className="font-[Space_Grotesk] text-xs font-bold uppercase tracking-[4px] text-gray-400">Liên Hệ</h3>
                            <div className="space-y-2 font-['Playfair_Display'] text-lg">
                                <a href="https://maps.google.com/?q=101+Đ.+Tôn+Dật+Tiên,+phường+Tân+Mỹ,+Quận+7,+Thành+phố+Hồ+Chí+Minh" target="_blank" rel="noreferrer" className="block hover:italic transition-all">{getText('contact_address', '101 Đ. Tôn Dật Tiên, P. Tân Mỹ, Q.7, TP.HCM')}</a>
                                <a href={`tel:${getText('contact_phone', '+84 899 660 847')}`} className="block hover:italic transition-all">{getText('contact_phone', '+84 899 660 847')}</a>
                                <a href={`mailto:${getText('contact_email', 'eclatroyal1809@gmail.com')}`} className="block hover:italic transition-all">{getText('contact_email', 'eclatroyal1809@gmail.com')}</a>
                            </div>
                        </div>
                        <div className="flex items-end gap-4">
                            <a href={getText('contact_facebook', 'https://www.facebook.com/eclatroyal1809')} target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-full hover:bg-black hover:text-white transition-all">
                                <Facebook size={20} strokeWidth={1.5} />
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </div>
      </div>
    </div>
  );
};
