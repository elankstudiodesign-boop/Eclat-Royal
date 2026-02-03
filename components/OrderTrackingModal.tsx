
import React, { useState } from 'react';
import { X, Search, Package, CheckCircle2, Truck, Clock, AlertCircle } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackingModalProps {
  onClose: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({ onClose }) => {
  const [searchId, setSearchId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    setLoading(true);
    setError('');
    setOrder(null);

    // Simulate network delay for better UX
    setTimeout(() => {
      try {
        const storedOrders = localStorage.getItem('orders');
        const orders: Order[] = storedOrders ? JSON.parse(storedOrders) : [];
        const found = orders.find(o => o.id.toUpperCase() === searchId.toUpperCase());

        if (found) {
          setOrder(found);
        } else {
          setError('Không tìm thấy đơn hàng. Vui lòng kiểm tra lại mã.');
        }
      } catch (err) {
        setError('Có lỗi xảy ra khi tra cứu.');
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  const getStatusStep = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING_VERIFICATION': return 1;
      case 'CONFIRMED': return 2;
      case 'SHIPPING': return 3;
      case 'DELIVERED': return 4;
      case 'CANCELLED': return -1;
      default: return 0;
    }
  };

  const currentStep = order ? getStatusStep(order.status) : 0;

  const steps = [
    { id: 1, label: 'Chờ xác nhận', icon: Clock, desc: 'Đang kiểm tra thanh toán' },
    { id: 2, label: 'Đã xác nhận', icon: CheckCircle2, desc: 'Đơn hàng đã được duyệt' },
    { id: 3, label: 'Đang vận chuyển', icon: Truck, desc: 'Đang giao đến bạn' },
    { id: 4, label: 'Hoàn tất', icon: Package, desc: 'Giao hàng thành công' },
  ];

  return (
    <div className="fixed inset-0 z-[12000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-[#f8f9fa]">
          <div>
            <h2 className="font-['Playfair_Display'] text-xl font-bold uppercase tracking-wider text-black">Tra Cứu Đơn Hàng</h2>
            <p className="text-[0.6rem] text-gray-500 uppercase tracking-widest mt-1">Order Tracking System</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-10">
            <label className="block text-[0.65rem] font-bold text-gray-400 uppercase tracking-widest mb-2">Nhập mã đơn hàng</label>
            <div className="relative group">
              <input 
                type="text" 
                className="w-full bg-gray-50 border border-gray-200 p-4 pl-12 text-black text-lg font-[Space_Grotesk] font-bold tracking-wider rounded-xl outline-none focus:border-black focus:ring-1 focus:ring-black transition-all placeholder:text-gray-300 uppercase"
                placeholder="VD: ORD1234"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" size={20} />
              <button 
                type="submit"
                disabled={loading || !searchId}
                className="absolute right-2 top-2 bottom-2 px-6 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-gray-800 transition-all disabled:opacity-50 disabled:hover:bg-black disabled:hover:text-white"
              >
                {loading ? 'Đang tìm...' : 'Tra cứu'}
              </button>
            </div>
            {error && (
              <div className="flex items-center gap-2 mt-3 text-red-500 text-xs font-medium animate-in slide-in-from-top-2">
                <AlertCircle size={14} /> {error}
              </div>
            )}
          </form>

          {/* Result Area */}
          {order && (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              
              {/* Order Info Header */}
              <div className="flex justify-between items-start mb-8 pb-6 border-b border-dashed border-gray-200">
                <div>
                  <h3 className="font-bold text-lg">Đơn hàng #{order.id}</h3>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString('vi-VN')}</p>
                </div>
                <div className="text-right">
                  <p className="text-[0.65rem] uppercase tracking-widest text-gray-400 mb-1">Tổng tiền</p>
                  <p className="font-['Be_Vietnam_Pro'] font-bold text-lg text-black tracking-normal">{order.totalAmount.toLocaleString()}đ</p>
                </div>
              </div>

              {/* Progress Timeline */}
              {order.status === 'CANCELLED' ? (
                <div className="bg-red-50 border border-red-100 rounded-xl p-6 text-center text-red-600 mb-8">
                  <AlertCircle size={32} className="mx-auto mb-2" />
                  <h4 className="font-bold uppercase tracking-wider">Đơn hàng đã bị hủy</h4>
                  <p className="text-xs mt-1">Vui lòng liên hệ bộ phận CSKH nếu có thắc mắc.</p>
                </div>
              ) : (
                <div className="relative mb-10 px-4">
                  {/* Progress Bar Background */}
                  <div className="absolute top-5 left-8 right-8 h-1 bg-gray-100 rounded-full -z-10"></div>
                  {/* Active Progress Bar */}
                  <div 
                    className="absolute top-5 left-8 h-1 bg-black rounded-full -z-10 transition-all duration-1000 ease-out"
                    style={{ width: `calc(${((currentStep - 1) / (steps.length - 1)) * 100}% - 4rem)` }}
                  ></div>

                  <div className="flex justify-between">
                    {steps.map((step) => {
                      const isActive = step.id <= currentStep;
                      const isCurrent = step.id === currentStep;
                      
                      return (
                        <div key={step.id} className={`flex flex-col items-center text-center w-24 transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-all duration-500 ${isActive ? 'bg-black text-white shadow-lg scale-110' : 'bg-gray-100 text-gray-400'}`}>
                            <step.icon size={18} />
                          </div>
                          <div className="space-y-1">
                            <p className={`text-[0.65rem] font-bold uppercase tracking-wider ${isCurrent ? 'text-black' : 'text-gray-500'}`}>{step.label}</p>
                            {isCurrent && <p className="text-[0.55rem] text-black font-medium animate-pulse">{step.desc}</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Customer Detail (Compact) */}
              <div className="bg-gray-50 rounded-xl p-4 text-xs text-gray-600 flex justify-between items-center">
                <div>
                  <span className="font-bold text-black uppercase tracking-wider mr-2">Người nhận:</span>
                  {order.customer.name} - {order.customer.phone}
                </div>
                <div className="font-[Space_Grotesk]">
                  {order.items.length} sản phẩm
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};
