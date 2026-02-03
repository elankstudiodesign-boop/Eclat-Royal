
import React, { useState, useEffect, useRef } from 'react';
import { X, Check, Truck, CreditCard, QrCode, ArrowLeft, ShoppingBag, Upload, Image as ImageIcon, Trash2, Info, Sparkles, Gift, PenTool } from 'lucide-react';
import { CartItem, Order, PaymentMethod } from '../types';

interface CheckoutModalProps {
  cart: CartItem[];
  onClose: () => void;
  onClearCart: () => void;
  onRemoveItem: (id: string) => void;
  onAddToCart?: (item: CartItem) => void; // New prop for Upsell
}

const VIETNAM_PROVINCES = [
  "An Giang", "Bà Rịa - Vũng Tàu", "Bắc Giang", "Bắc Kạn", "Bạc Liêu", "Bắc Ninh", "Bến Tre",
  "Bình Định", "Bình Dương", "Bình Phước", "Bình Thuận", "Cà Mau", "Cần Thơ", "Cao Bằng",
  "Đà Nẵng", "Đắk Lắk", "Đắk Nông", "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Giang",
  "Hà Nam", "Hà Nội", "Hà Tĩnh", "Hải Dương", "Hải Phòng", "Hậu Giang", "Hòa Bình", "Hưng Yên",
  "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu", "Lâm Đồng", "Lạng Sơn", "Lào Cai", "Long An",
  "Nam Định", "Nghệ An", "Ninh Bình", "Ninh Thuận", "Phú Thọ", "Phú Yên", "Quảng Bình", "Quảng Nam",
  "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình",
  "Thái Nguyên", "Thanh Hóa", "Thừa Thiên Huế", "Tiền Giang", "TP. Hồ Chí Minh", "Trà Vinh",
  "Tuyên Quang", "Vĩnh Long", "Vĩnh Phúc", "Yên Bái"
];

// BANKING INFO CONFIGURATION
const BANK_INFO = {
  // @ts-ignore
  BANK_ID: (import.meta.env && import.meta.env.VITE_BANK_ID) || "TCB", 
  // @ts-ignore
  ACCOUNT_NO: (import.meta.env && import.meta.env.VITE_BANK_ACCOUNT_NO) || "900410028888",
  // @ts-ignore
  ACCOUNT_NAME: (import.meta.env && import.meta.env.VITE_BANK_ACCOUNT_NAME) || "NGUYEN DO TUONG VY",
  // @ts-ignore
  TEMPLATE: (import.meta.env && import.meta.env.VITE_BANK_TEMPLATE) || "compact2" 
};

// CONSTANTS
const FREE_SHIP_THRESHOLD = 2000000;
const ENGRAVING_ITEM_ID = "SERVICE_ENGRAVE";

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ cart, onClose, onClearCart, onRemoveItem, onAddToCart }) => {
  const [step, setStep] = useState<'CART' | 'INFO' | 'PAYMENT' | 'SUCCESS'>('CART');
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '', city: 'TP. Hồ Chí Minh' });
  const [district, setDistrict] = useState('');
  const [ward, setWard] = useState('');
  
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('FULL_100');
  const [paymentProof, setPaymentProof] = useState<string | null>(null);
  const [orderId, setOrderId] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Engraving State
  const [showEngravingInput, setShowEngravingInput] = useState(false);
  const [engravingText, setEngravingText] = useState('');

  // --- CALCULATION LOGIC ---
  const renewalItems = cart.filter(item => item.renewalForCode);
  const standardItems = cart.filter(item => !item.renewalForCode);

  const renewalTotal = renewalItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const standardSubtotal = standardItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subtotal = renewalTotal + standardSubtotal;

  const isFreeShip = subtotal >= FREE_SHIP_THRESHOLD;
  const shippingFee = isFreeShip ? 0 : (customer.city === 'TP. Hồ Chí Minh' ? 25000 : 40000);
  
  const totalAmount = subtotal + shippingFee;
  const amountToPayFull = totalAmount;
  const amountToPayDeposit = renewalTotal + ((standardSubtotal + shippingFee) * 0.5);
  const amountToPay = paymentMethod === 'FULL_100' ? amountToPayFull : amountToPayDeposit;

  // --- UPSELL LOGIC ---
  const hasMembership = cart.some(item => item.id.includes('SUB_'));
  const hasEngraving = cart.some(item => item.id === ENGRAVING_ITEM_ID);
  
  const handleConfirmEngraving = (e: React.MouseEvent) => {
      e.preventDefault(); 
      e.stopPropagation();

      if (!engravingText.trim()) {
          alert("Vui lòng nhập tên muốn khắc.");
          return;
      }
      
      if (onAddToCart) {
          onAddToCart({
              id: ENGRAVING_ITEM_ID,
              name: 'Khắc Tên Laser (Chai Pha Lê)',
              price: 50000,
              quantity: 1,
              img: 'https://images.unsplash.com/photo-1615986201152-7689a4c08363?q=80&w=2670&auto=format&fit=crop',
              sub: 'Dịch vụ cá nhân hóa',
              engravingText: engravingText.trim()
          });
      } else {
          console.error("onAddToCart is missing in CheckoutModal!");
      }
      
      setShowEngravingInput(false);
      setEngravingText('');
  };

  useEffect(() => {
      if (standardItems.length === 0 && renewalItems.length > 0) {
          setPaymentMethod('FULL_100');
      }
  }, [cart]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentProof(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNextToPayment = (e: React.FormEvent) => {
      e.preventDefault();
      const phoneRegex = /^0\d{9}$/;
      if (!phoneRegex.test(customer.phone)) {
          alert('Vui lòng nhập số điện thoại hợp lệ (10 chữ số, bắt đầu bằng số 0).');
          return;
      }
      const fullAddress = `${customer.address}, ${ward}, ${district}`;
      setCustomer(prev => ({ ...prev, address: fullAddress }));
      const newOrderId = `ORD${Math.floor(Math.random() * 90000) + 10000}`;
      setOrderId(newOrderId);
      setStep('PAYMENT');
  };

  const handleCompleteOrder = () => {
    const rawOrders = localStorage.getItem('orders');
    const existingOrders: Order[] = rawOrders ? JSON.parse(rawOrders) : [];

    const newOrder: Order = {
      id: orderId,
      customer,
      items: cart,
      subtotal,
      shippingFee,
      totalAmount,
      paidAmount: amountToPay,
      remainingAmount: totalAmount - amountToPay,
      paymentMethod,
      status: 'PENDING_VERIFICATION',
      createdAt: new Date().toISOString(),
      paymentProof: paymentProof || undefined
    };
    
    localStorage.setItem('orders', JSON.stringify([newOrder, ...existingOrders]));
    
    onClearCart();
    setStep('SUCCESS');
  };

  const renderCart = () => {
    const freeShipPercent = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);
    const remainingForFreeShip = FREE_SHIP_THRESHOLD - subtotal;

    return (
    <div className="space-y-6">
        <h3 className="font-['Be_Vietnam_Pro'] text-2xl font-bold text-black tracking-tight">Giỏ Hàng</h3>
        
        {/* FREE SHIP PROGRESS BAR */}
        {cart.length > 0 && !isFreeShip && (
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 mb-2">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-[0.65rem] uppercase tracking-wide text-gray-500 font-bold">
                        Mua thêm <span className="text-black">{remainingForFreeShip.toLocaleString()}đ</span> để được Free Ship
                    </span>
                    <Truck size={14} className="text-gray-400" />
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-black transition-all duration-500" style={{ width: `${freeShipPercent}%` }}></div>
                </div>
            </div>
        )}
        {isFreeShip && cart.length > 0 && (
            <div className="bg-gray-50 p-2 rounded-lg text-center text-[0.65rem] font-bold text-gray-600 uppercase tracking-wide border border-gray-100 flex items-center justify-center gap-2">
                <Check size={12} /> Đơn hàng của bạn được miễn phí vận chuyển
            </div>
        )}

        {cart.length === 0 ? (
            <p className="text-gray-500 text-sm font-light">Giỏ hàng của bạn đang trống.</p>
        ) : (
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex gap-4 items-center bg-gray-50 p-3 rounded-lg group border border-transparent hover:border-gray-200 transition-colors">
                        <div className="relative">
                            <img src={item.img} alt={`Sản phẩm ${item.name}`} className="w-16 h-16 object-cover rounded-md" loading="lazy" />
                            {item.quantity > 1 && <span className="absolute -top-2 -right-2 bg-black text-white text-[0.6rem] w-5 h-5 flex items-center justify-center rounded-full font-bold">{item.quantity}</span>}
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-sm text-black">{item.name}</h4>
                            <p className="text-[0.65rem] text-gray-500 uppercase tracking-wide font-bold">{item.sub} {item.size && `- ${item.size}`}</p>
                            {item.renewalForCode && (
                                <p className="text-[0.6rem] text-blue-600 font-bold mt-1">Gia hạn cho: {item.renewalForCode}</p>
                            )}
                            {item.engravingText && (
                                <div className="text-[0.6rem] text-gray-600 font-bold mt-1 bg-white border border-gray-200 px-2 py-1 rounded w-fit flex items-center gap-1">
                                    <PenTool size={10} /> Khắc: "{item.engravingText}"
                                </div>
                            )}
                            <div className="flex justify-between items-center mt-2">
                                <div>
                                    {item.compareAtPrice ? (
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-bold font-['Be_Vietnam_Pro'] text-red-600">{item.price.toLocaleString()}đ</span>
                                            <span className="text-[0.6rem] text-gray-400 line-through">{item.compareAtPrice.toLocaleString()}đ</span>
                                        </div>
                                    ) : (
                                        <span className="text-xs font-bold font-['Be_Vietnam_Pro'] text-black">{item.price.toLocaleString()}đ</span>
                                    )}
                                </div>
                            </div>
                        </div>
                        <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="text-gray-400 hover:text-red-500 p-2 transition-colors opacity-0 group-hover:opacity-100"
                            title="Xóa sản phẩm"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}

                {/* UPSELL: LASER ENGRAVING */}
                {hasMembership && !hasEngraving && (
                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg animate-in fade-in slide-in-from-bottom-2">
                        {showEngravingInput ? (
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-xs font-bold text-black uppercase tracking-wide flex items-center gap-2">
                                        <PenTool size={14} className="text-black" /> Nhập tên cần khắc
                                    </h4>
                                    <button onClick={() => setShowEngravingInput(false)} className="text-gray-400 hover:text-black">
                                        <X size={14} />
                                    </button>
                                </div>
                                <input 
                                    type="text"
                                    autoFocus
                                    className="w-full bg-white border border-gray-300 p-2 rounded text-sm font-[Space_Grotesk] focus:border-black outline-none text-black"
                                    placeholder="Tên của bạn (Tối đa 15 ký tự)"
                                    maxLength={15}
                                    value={engravingText}
                                    onChange={(e) => setEngravingText(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleConfirmEngraving(e as any)}
                                />
                                <button 
                                    onClick={handleConfirmEngraving}
                                    type="button"
                                    className="w-full bg-black text-white text-[0.65rem] font-bold uppercase py-2 rounded hover:bg-gray-800 transition-colors"
                                >
                                    Xác nhận & Thêm vào giỏ (+50k)
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3 cursor-pointer hover:bg-white/50 transition-colors p-1 rounded" onClick={() => setShowEngravingInput(true)}>
                                <div className="bg-white p-2 rounded-md shadow-sm text-black">
                                    <Sparkles size={16} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-xs font-bold text-black uppercase tracking-wide">Khắc Tên Laser Lên Chai</h4>
                                    <p className="text-[0.6rem] text-gray-600">Thêm dấu ấn cá nhân cho bộ Kit của bạn.</p>
                                </div>
                                <button 
                                    className="bg-black text-white text-[0.6rem] font-bold uppercase px-3 py-1.5 rounded hover:bg-gray-800 transition-colors"
                                >
                                    + 50.000đ
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        )}
        <div className="pt-4 border-t border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Tạm tính</span>
                <span className="text-xl font-bold font-['Be_Vietnam_Pro'] text-black">{subtotal.toLocaleString()}đ</span>
            </div>
            <button 
                onClick={() => setStep('INFO')} 
                disabled={cart.length === 0}
                className="w-full bg-black text-white py-4 font-bold uppercase tracking-[2px] text-xs hover:bg-gray-800 transition-all disabled:opacity-50"
            >
                Tiếp tục thanh toán
            </button>
        </div>
    </div>
  )};

  const renderInfo = () => (
    <div className="space-y-6">
        <div className="flex items-center gap-4 mb-6">
            <button onClick={() => setStep('CART')} className="p-2 hover:bg-gray-100 rounded-full text-black"><ArrowLeft size={20} /></button>
            <h3 className="font-['Be_Vietnam_Pro'] text-2xl font-bold text-black tracking-tight">Thông Tin Giao Hàng</h3>
        </div>
        
        <form className="space-y-4" onSubmit={handleNextToPayment}>
            <div>
                <label className="block text-[0.6rem] uppercase font-bold text-gray-500 mb-1">Họ tên</label>
                <input required type="text" className="w-full bg-white text-black border border-gray-300 p-3 rounded-lg outline-none focus:border-black font-[Space_Grotesk] text-sm font-bold" 
                    value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})} />
            </div>
            <div>
                <label className="block text-[0.6rem] uppercase font-bold text-gray-500 mb-1">Số điện thoại</label>
                <input 
                    required 
                    type="tel" 
                    className="w-full bg-white text-black border border-gray-300 p-3 rounded-lg outline-none focus:border-black font-[Space_Grotesk] text-sm font-bold" 
                    value={customer.phone} 
                    onChange={e => {
                        const val = e.target.value.replace(/[^0-9]/g, '');
                        if (val.length <= 10) {
                            setCustomer({...customer, phone: val});
                        }
                    }} 
                    placeholder="VD: 0909123456"
                />
            </div>
            <div>
                <label className="block text-[0.6rem] uppercase font-bold text-gray-500 mb-1">Tỉnh / Thành phố</label>
                <select className="w-full bg-white text-black border border-gray-300 p-3 rounded-lg outline-none focus:border-black font-[Space_Grotesk] text-sm font-bold"
                    value={customer.city} onChange={e => setCustomer({...customer, city: e.target.value})}>
                    {VIETNAM_PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-[0.6rem] uppercase font-bold text-gray-500 mb-1">Quận / Huyện</label>
                    <input required type="text" className="w-full bg-white text-black border border-gray-300 p-3 rounded-lg outline-none focus:border-black font-[Space_Grotesk] text-sm font-bold" 
                        value={district} onChange={e => setDistrict(e.target.value)} placeholder="Nhập Quận/Huyện" />
                </div>
                <div>
                    <label className="block text-[0.6rem] uppercase font-bold text-gray-500 mb-1">Phường / Xã</label>
                    <input required type="text" className="w-full bg-white text-black border border-gray-300 p-3 rounded-lg outline-none focus:border-black font-[Space_Grotesk] text-sm font-bold" 
                        value={ward} onChange={e => setWard(e.target.value)} placeholder="Nhập Phường/Xã" />
                </div>
            </div>
            <div>
                <label className="block text-[0.6rem] uppercase font-bold text-gray-500 mb-1">Số nhà, Tên đường</label>
                <input required type="text" className="w-full bg-white text-black border border-gray-300 p-3 rounded-lg outline-none focus:border-black font-[Space_Grotesk] text-sm font-bold" 
                    value={customer.address} onChange={e => setCustomer({...customer, address: e.target.value})} placeholder="VD: 123 Đường Nguyễn Huệ" />
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mt-6 border border-gray-200">
                <div className="flex justify-between text-sm mb-2 text-black">
                    <span className="text-gray-500">Phí vận chuyển ({customer.city})</span>
                    <span className="font-bold">{shippingFee === 0 ? 'Miễn phí' : `${shippingFee.toLocaleString()}đ`}</span>
                </div>
                <div className="flex justify-between text-base border-t border-gray-200 pt-2 mt-2 text-black">
                    <span className="font-bold">Tổng cộng</span>
                    <span className="font-bold text-lg font-['Be_Vietnam_Pro']">{totalAmount.toLocaleString()}đ</span>
                </div>
            </div>

            <button type="submit" className="w-full bg-black text-white py-4 font-bold uppercase tracking-[2px] text-xs hover:bg-gray-800 transition-all mt-4">
                Đến bước thanh toán
            </button>
        </form>
    </div>
  );

  const renderPayment = () => {
    // VietQR URL Construction
    const transferContent = `${orderId} ${customer.name}`;
    const qrUrl = `https://img.vietqr.io/image/${BANK_INFO.BANK_ID}-${BANK_INFO.ACCOUNT_NO}-${BANK_INFO.TEMPLATE}.png?amount=${amountToPay}&addInfo=${encodeURIComponent(transferContent)}&accountName=${encodeURIComponent(BANK_INFO.ACCOUNT_NAME)}`;

    return (
    <div className="space-y-6">
        <div className="flex items-center gap-4 mb-4">
            <button onClick={() => setStep('INFO')} className="p-2 hover:bg-gray-100 rounded-full text-black"><ArrowLeft size={20} /></button>
            <h3 className="font-['Be_Vietnam_Pro'] text-2xl font-bold text-black tracking-tight">Thanh Toán</h3>
        </div>

        {renewalItems.length > 0 && standardItems.length > 0 && (
            <div className="bg-blue-50 p-3 rounded-lg flex items-start gap-3 border border-blue-100">
                <Info size={16} className="text-blue-600 mt-0.5 shrink-0" />
                <p className="text-[0.6rem] text-blue-800 leading-relaxed">
                    Bạn có sản phẩm <strong>Gia hạn tài khoản</strong> trong giỏ hàng. Gói này yêu cầu thanh toán <strong>100%</strong>. Các sản phẩm khác vẫn có thể đặt cọc 50%.
                </p>
            </div>
        )}

        <div className={`grid ${standardItems.length > 0 ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
            <button 
                onClick={() => setPaymentMethod('FULL_100')}
                className={`p-4 border rounded-xl text-center transition-all ${paymentMethod === 'FULL_100' ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-600 hover:border-gray-400'}`}
            >
                <div className="font-bold text-sm mb-1">Thanh toán 100%</div>
                <div className="text-xs opacity-80 font-['Be_Vietnam_Pro']">{amountToPayFull.toLocaleString()}đ</div>
            </button>
            
            {standardItems.length > 0 && (
                <button 
                    onClick={() => setPaymentMethod('DEPOSIT_50')}
                    className={`p-4 border rounded-xl text-center transition-all ${paymentMethod === 'DEPOSIT_50' ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-600 hover:border-gray-400'}`}
                >
                    <div className="font-bold text-sm mb-1">Đặt cọc</div>
                    <div className="text-xs opacity-80 font-['Be_Vietnam_Pro']">{amountToPayDeposit.toLocaleString()}đ</div>
                </button>
            )}
        </div>

        <div className="bg-[#f8f9fa] p-6 rounded-xl border border-dashed border-gray-300 text-center">
            <p className="text-[0.6rem] uppercase tracking-widest text-gray-500 mb-4 font-bold">Quét mã QR để thanh toán</p>
            <div className="bg-white p-2 inline-block rounded-lg shadow-sm mb-4">
                <img src={qrUrl} alt="VietQR Payment" className="w-[200px] h-auto mx-auto rounded" loading="lazy" />
            </div>
            <p className="font-bold text-lg mb-1 uppercase text-black">{BANK_INFO.ACCOUNT_NAME}</p>
            <p className="text-lg text-gray-800 font-mono tracking-wider font-bold">{BANK_INFO.ACCOUNT_NO}</p>
            <p className="text-xs text-gray-500 mt-1 font-bold">TECHCOMBANK</p>
            <div className="mt-4 bg-gray-100 text-black text-xs p-3 rounded border border-gray-200">
                Nội dung CK: <strong>{transferContent}</strong>
            </div>
        </div>

        <div>
            <label className="block text-[0.6rem] uppercase font-bold text-gray-400 mb-2">Tải lên hóa đơn chuyển khoản (Bắt buộc)</label>
            <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-black hover:bg-gray-50 transition-all relative overflow-hidden"
            >
                {paymentProof ? (
                    <img src={paymentProof} alt="Proof" className="h-32 mx-auto object-contain" />
                ) : (
                    <div className="text-gray-400">
                        <Upload size={24} className="mx-auto mb-2" />
                        <span className="text-xs font-bold">Chạm để tải ảnh lên</span>
                    </div>
                )}
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
            </div>
        </div>

        <button 
            onClick={handleCompleteOrder} 
            disabled={!paymentProof}
            className="w-full bg-black text-white py-4 font-bold uppercase tracking-[2px] text-xs hover:bg-gray-800 transition-all mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            Hoàn tất đơn hàng
        </button>
    </div>
  )};

  const renderSuccess = () => (
    <div className="text-center py-10">
        <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} />
        </div>
        <h3 className="font-['Be_Vietnam_Pro'] text-3xl font-bold mb-2 text-black tracking-tight">Đặt Hàng Thành Công!</h3>
        <p className="text-gray-500 text-sm mb-8">Mã đơn hàng của bạn: <strong className="text-black">{orderId}</strong></p>
        <p className="text-xs text-gray-400 max-w-xs mx-auto mb-8 leading-relaxed font-bold">
            Chúng tôi sẽ xác nhận thanh toán và liên hệ với bạn sớm nhất. Bạn có thể tra cứu đơn hàng bằng mã trên tại trang chủ.
        </p>
        <button onClick={onClose} className="bg-black text-white px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform">
            Tiếp tục mua sắm
        </button>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[11000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        <button onClick={onClose} className="absolute right-4 top-4 z-10 p-2 hover:bg-gray-100 rounded-full transition-colors"><X size={20} className="text-black" /></button>
        
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {step === 'CART' && renderCart()}
            {step === 'INFO' && renderInfo()}
            {step === 'PAYMENT' && renderPayment()}
            {step === 'SUCCESS' && renderSuccess()}
        </div>
      </div>
    </div>
  );
};
