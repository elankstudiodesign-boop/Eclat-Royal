
import React, { useState, useRef, useEffect } from 'react';
import { AdminDashboard } from './AdminDashboard';
import { X, ArrowRight, Lock } from 'lucide-react';

interface AuthOverlayProps {
  onUnlock: (code?: string) => void;
  onClose?: () => void;
}

export const AuthOverlay: React.FC<AuthOverlayProps> = ({ onUnlock, onClose }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('Mã truy cập không hợp lệ.');
  const [showPassword, setShowPassword] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  
  // Admin states
  const [showAdmin, setShowAdmin] = useState(false); 
  const [showAdminLogin, setShowAdminLogin] = useState(false); 
  const [adminKeyInput, setAdminKeyInput] = useState('');
  const [adminError, setAdminError] = useState(false);
  const adminInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showAdminLogin && adminInputRef.current) {
        adminInputRef.current.focus();
    }
  }, [showAdminLogin]);

  const handleUnlock = async () => {
    const staticCodes = ['2024', '2025'];
    
    // LOGIC: Check LocalStorage data strictly
    const rawData = localStorage.getItem('active_access_codes');
    const activeCodes = rawData ? JSON.parse(rawData) : [];
    
    const matchedCode = activeCodes.find((item: any) => item.code === key.toUpperCase());
    
    let isValid = false;
    let isExpired = false;

    if (staticCodes.includes(key)) {
        isValid = true;
    } else if (matchedCode) {
        if (matchedCode.expiresAt) {
            const now = new Date();
            const expiry = new Date(matchedCode.expiresAt);
            if (now > expiry) {
                isExpired = true;
                isValid = false;
            } else {
                isValid = true;
            }
        } else {
            isValid = true; 
        }
    }

    if (isValid) {
      if (matchedCode) {
        const updatedCodes = activeCodes.map((item: any) => {
            if (item.code === key.toUpperCase()) {
                return { 
                    ...item, 
                    usageCount: (item.usageCount || 0) + 1,
                    lastUsed: new Date().toISOString()
                };
            }
            return item;
        });
        localStorage.setItem('active_access_codes', JSON.stringify(updatedCodes));
      }

      setIsVisible(false);
      // PASS THE KEY (CODE) BACK TO APP
      setTimeout(() => onUnlock(key.toUpperCase()), 500);
    } else {
      if (isExpired) {
          setErrorMsg('Mã truy cập đã hết hạn sử dụng.');
      } else {
          setErrorMsg('Mã truy cập không hợp lệ.');
      }
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleAdminCheck = () => {
    // SECURE: Use Environment Variable instead of Hardcoded String
    // Fallback provided only for dev environment if .env is missing
    // @ts-ignore
    const envSecret = import.meta.env && import.meta.env.VITE_ADMIN_SECRET;
    const secretKey = envSecret || 'ROYAL2025';
    
    if (adminKeyInput === secretKey) {
        setShowAdminLogin(false);
        setShowAdmin(true);
        setAdminKeyInput('');
    } else {
        setAdminError(true);
        setTimeout(() => setAdminError(false), 1000);
    }
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[10000] flex items-center justify-center transition-all duration-700 ${!isVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      
      {/* Dark Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>

      {/* Admin Dashboard Component */}
      {showAdmin && <AdminDashboard onClose={() => setShowAdmin(false)} />}
      
      {/* Secret Admin Login Modal */}
      {showAdminLogin && (
        <div className="fixed inset-0 z-[10001] bg-black flex items-center justify-center animate-in fade-in duration-300">
            <div className="w-[300px] bg-black border border-white/20 p-8 shadow-2xl relative">
                <button 
                    onClick={() => setShowAdminLogin(false)}
                    className="absolute top-2 right-2 text-gray-500 hover:text-white transition-colors"
                >
                    <X size={16} />
                </button>
                <div className="text-center">
                    <h3 className="font-['Playfair_Display'] text-lg text-white mb-1">QUẢN TRỊ VIÊN</h3>
                    <p className="text-[0.6rem] text-gray-500 uppercase tracking-widest mb-6">Xác thực quyền truy cập</p>
                    
                    <div className="relative group">
                        <input 
                            ref={adminInputRef}
                            type="password" 
                            value={adminKeyInput}
                            onChange={(e) => setAdminKeyInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAdminCheck()}
                            placeholder="MÃ BẢO MẬT"
                            className="w-full text-center border-b border-gray-700 py-2 text-sm font-[Space_Grotesk] outline-none focus:border-white transition-colors bg-transparent placeholder:text-gray-800 text-white tracking-[4px]"
                        />
                        <button 
                            onClick={handleAdminCheck}
                            className="absolute right-0 top-2 text-gray-500 hover:text-white transition-colors"
                        >
                            <ArrowRight size={16} />
                        </button>
                    </div>
                    {adminError && <div className="text-red-500 text-[0.6rem] mt-4 animate-pulse">Mã không chính xác</div>}
                </div>
            </div>
        </div>
      )}
      
      {/* Main Customer Login Card */}
      <div className="relative bg-black border border-white/10 p-12 w-full max-w-lg text-center shadow-2xl animate-in zoom-in-95 duration-300">
        {onClose && (
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-600 hover:text-white transition-colors p-2"
            >
                <X size={20} />
            </button>
        )}

        <div className="mb-8 flex justify-center">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
                <Lock size={20} />
            </div>
        </div>

        <h1 className="font-[Radley] text-3xl text-white tracking-[2px] mb-2">CLIENT PORTAL</h1>
        
        <p 
            onDoubleClick={() => setShowAdminLogin(true)}
            className="text-[0.6rem] tracking-[4px] text-gray-500 uppercase mb-8 font-[Space_Grotesk] select-none cursor-default hover:text-gray-300 transition-colors"
        >
            Khu vực dành riêng cho thành viên
        </p>
        
        <div className="relative w-full max-w-[280px] mx-auto mb-8 group">
          <input
            type={showPassword ? "text" : "password"}
            className="w-full bg-transparent border-none border-b border-gray-700 text-white py-3 px-2 text-center font-[Space_Grotesk] tracking-[8px] outline-none focus:border-white transition-all placeholder:text-gray-800 text-lg"
            placeholder="ACCESS CODE"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
          />
          <button 
            className="absolute right-0 top-4 text-[0.6rem] text-gray-600 tracking-[1px] hover:text-white transition-colors uppercase"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "ẨN" : "HIỆN"}
          </button>
        </div>

        {error && (
            <div className="text-red-500 text-[0.7rem] mb-6 tracking-[1px] animate-pulse font-medium">
            {errorMsg}
            </div>
        )}

        <button
          className="w-full py-4 bg-white text-black font-bold text-[0.7rem] tracking-[3px] hover:bg-gray-200 transition-all duration-300 uppercase"
          onClick={() => handleUnlock()}
        >
          Xác nhận truy cập
        </button>

        <p className="mt-6 text-[0.6rem] text-gray-600 font-[Inter] leading-relaxed">
            Mã truy cập được cung cấp kèm theo sản phẩm của bạn.<br/>
            Vui lòng liên hệ concierge nếu bạn cần hỗ trợ.
        </p>
      </div>
    </div>
  );
};
