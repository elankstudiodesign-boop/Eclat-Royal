
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { X, Copy, Check, ShieldCheck, Calendar, Users, Hash, Trash2, Clock, Search, Filter, ArrowUpDown, RefreshCw, Plus, AlertTriangle, Package, DollarSign, MapPin, Eye, TrendingUp, AlertCircle, Image as ImageIcon, Edit2, Save, LayoutGrid, Monitor, Type, Droplets, CreditCard, BrainCircuit, Key, Globe, Music, Upload, Truck, FileText, PenTool, Database, Download, UploadCloud, FileJson, Star } from 'lucide-react';
import { Order, UserProfile, LicenseKey, AccessType, DurationType } from '../types';
import { getShowcaseData, saveShowcaseData, getShopData, saveShopData, getSiteContent, saveSiteContent, getSiteText, saveSiteText, getSubscriptions, saveSubscriptions, getRenewals, saveRenewals, MASTER_NODES } from '../utils/contentData';

interface AdminDashboardProps {
  onClose: () => void;
}

// Legacy Type for backward compatibility (Standard Lab)
interface AccessCode {
    code: string;
    clientId: string;
    createdAt: string;
    expiresAt: string;
    durationLabel: string;
    usageCount?: number;
    lastUsed?: string;
    isCustomDate?: boolean;
}

type Tab = 'OVERVIEW' | 'ORDERS' | 'LICENSES' | 'MEDIA' | 'PROFILES' | 'SYSTEM';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<Tab>('OVERVIEW');

  // --- LICENSE GENERATION STATES ---
  const [newLicClient, setNewLicClient] = useState('');
  const [newLicDuration, setNewLicDuration] = useState<DurationType>('1M');
  const [generatedLic, setGeneratedLic] = useState<{code: string, type: string} | null>(null);
  
  // Lists - DATA SAFETY: Lazy Initialization with O(N) optimization for large datasets
  const [standardCodes, setStandardCodes] = useState<AccessCode[]>(() => {
      try {
          const raw = localStorage.getItem('active_access_codes');
          if (raw) {
              const data: AccessCode[] = JSON.parse(raw);
              const uniqueMap = new Map();
              data.forEach(item => {
                  if (item && item.code && !uniqueMap.has(item.code)) {
                      uniqueMap.set(item.code, item);
                  }
              });
              return Array.from(uniqueMap.values()).sort((a: AccessCode, b: AccessCode) => 
                  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
              );
          }
          return [];
      } catch (e) {
          console.error("Lỗi khởi tạo danh sách mã:", e);
          return [];
      }
  });

  // --- ORDER STATES ---
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [viewingProof, setViewingProof] = useState<string | null>(null);

  // --- USER PROFILE STATES ---
  const [userProfiles, setUserProfiles] = useState<UserProfile[]>([]);

  // --- MEDIA / CMS STATES ---
  const [cmsSection, setCmsSection] = useState<'SHOWCASE' | 'SHOP' | 'SITE_ASSETS' | 'TEXT_CONTENT' | 'PLANS'>('SHOWCASE');
  const [cmsData, setCmsData] = useState<any[]>([]);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [planType, setPlanType] = useState<'SUBSCRIPTION' | 'RENEWAL'>('SUBSCRIPTION');

  // --- SYSTEM / BACKUP STATES ---
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- UI STATES ---
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  // Load Data
  useEffect(() => {
    loadOrders();
    loadUserProfiles();
    loadCmsData();
  }, []);

  useEffect(() => {
      loadCmsData();
  }, [cmsSection, planType]);

  const showToast = (msg: string) => {
      setToastMsg(msg);
      setTimeout(() => setToastMsg(null), 3000);
  };

  // --- SAFE RENDERING HELPERS (Fix React Error #525) ---
  const safeString = (val: any) => {
      if (val === null || val === undefined) return '';
      if (typeof val === 'object') return ''; 
      return String(val);
  };

  const safePriceDisplay = (val: any) => {
      if (typeof val === 'number') return val.toLocaleString();
      if (typeof val === 'string') return val;
      return '0';
  };

  const loadOrders = () => {
      try {
          const raw = localStorage.getItem('orders');
          setOrders(raw ? JSON.parse(raw) : []);
      } catch (e) { console.error(e); }
  };

  const saveOrdersToStorage = (newOrders: Order[]) => {
      localStorage.setItem('orders', JSON.stringify(newOrders));
      setOrders(newOrders);
  };

  const loadUserProfiles = () => {
      try {
          const raw = localStorage.getItem('user_profiles');
          setUserProfiles(raw ? JSON.parse(raw) : []);
      } catch (e) { console.error(e); }
  };

  const loadCmsData = () => {
      if (cmsSection === 'SHOWCASE') {
          setCmsData(getShowcaseData());
      } else if (cmsSection === 'SHOP') {
          setCmsData(getShopData());
      } else if (cmsSection === 'SITE_ASSETS') {
          setCmsData(getSiteContent());
      } else if (cmsSection === 'TEXT_CONTENT') {
          setCmsData(getSiteText());
      } else if (cmsSection === 'PLANS') {
          if (planType === 'SUBSCRIPTION') {
              setCmsData(getSubscriptions());
          } else {
              setCmsData(getRenewals());
          }
      }
  };

  // --- IMAGE PROCESSING UTILITY (SMART COMPRESSION < 200KB) ---
  const processImageFile = (file: File, maxWidth = 800): Promise<string> => {
      return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = (event) => {
              const img = new Image();
              img.src = event.target?.result as string;
              img.onload = () => {
                  const canvas = document.createElement('canvas');
                  let width = img.width;
                  let height = img.height;

                  if (width > maxWidth) {
                      height = Math.round((height * maxWidth) / width);
                      width = maxWidth;
                  }

                  canvas.width = width;
                  canvas.height = height;
                  const ctx = canvas.getContext('2d');
                  if (!ctx) {
                      reject(new Error("Could not get canvas context"));
                      return;
                  }
                  
                  ctx.drawImage(img, 0, 0, width, height);
                  
                  // Iterative Compression to get under 200KB (approx 270,000 chars in base64)
                  let quality = 0.8;
                  let dataUrl = canvas.toDataURL('image/jpeg', quality);
                  
                  // While size > ~200KB and quality > 0.5
                  while (dataUrl.length > 270000 && quality > 0.5) {
                      quality -= 0.1;
                      dataUrl = canvas.toDataURL('image/jpeg', quality);
                  }

                  resolve(dataUrl);
              };
              img.onerror = (error) => reject(error);
          };
          reader.onerror = (error) => reject(error);
      });
  };

  // --- CMS Handlers ---
  const handleCmsSave = () => {
      if (!editingItem) return;
      
      let newData;
      if (isAddingNew) { 
          newData = [editingItem, ...cmsData]; 
      } else { 
          newData = cmsData.map(item => item.id === editingItem.id ? editingItem : item); 
      }
      
      try {
          if (cmsSection === 'SHOWCASE') { saveShowcaseData(newData); } 
          else if (cmsSection === 'SHOP') { saveShopData(newData); } 
          else if (cmsSection === 'SITE_ASSETS') { saveSiteContent(newData); } 
          else if (cmsSection === 'TEXT_CONTENT') { saveSiteText(newData); } 
          else if (cmsSection === 'PLANS') { 
              if (planType === 'SUBSCRIPTION') { saveSubscriptions(newData); } 
              else { saveRenewals(newData); } 
          }
          
          setCmsData(newData);
          setEditingItem(null); 
          setIsAddingNew(false); 
          showToast(isAddingNew ? "Đã thêm mới thành công" : "Đã lưu và cập nhật ngay lập tức!");
      } catch (e: any) {
          console.error("Save failed", e);
          if (e.name === 'QuotaExceededError' || e.message.includes('quota')) {
              alert("⚠️ KHÔNG THỂ LƯU: Dung lượng lưu trữ đầy. Hệ thống đã nén ảnh tối đa nhưng bộ nhớ trình duyệt đã đầy. Vui lòng xóa bớt ảnh cũ.");
          } else {
              alert("Có lỗi khi lưu dữ liệu. Vui lòng thử lại.");
          }
      }
  };

  const handleCmsDelete = () => {
      if (!productToDelete) return;
      const newData = cmsData.filter(item => item.id !== productToDelete);
      setCmsData(newData);
      if (cmsSection === 'SHOWCASE') { saveShowcaseData(newData); } else if (cmsSection === 'SHOP') { saveShopData(newData); } else if (cmsSection === 'SITE_ASSETS') { saveSiteContent(newData); } else if (cmsSection === 'TEXT_CONTENT') { saveSiteText(newData); } else if (cmsSection === 'PLANS') { if (planType === 'SUBSCRIPTION') { saveSubscriptions(newData); } else { saveRenewals(newData); } }
      setProductToDelete(null); showToast("Đã xóa");
  };

  const handleAddNew = () => {
      setIsAddingNew(true); const newId = `NEW_${Date.now()}`;
      if (cmsSection === 'PLANS') { if (planType === 'SUBSCRIPTION') { setEditingItem({ id: newId, name: "Gói Mới", sub: "Mô tả ngắn", price: 0, description: "Mô tả chi tiết", digital_features: ["Tính năng 1"], physical_gift: ["Quà tặng 1"], bottleCount: 0, defaultOils: [], allowCustomization: false, badge: "", color: "#000000", recommended: false }); } else { setEditingItem({ id: newId, name: "Gói Gia Hạn Mới", price: 0, period: "30 Ngày" }); } } else { setEditingItem({ id: newId, name: "Sản phẩm mới", sub: "Mô tả sản phẩm", price: 0, img: "https://images.unsplash.com/photo-1592301933923-263223049b43", category: cmsSection === 'SHOP' ? 'ingredients' : undefined, images: ["https://images.unsplash.com/photo-1592301933923-263223049b43", "https://images.unsplash.com/photo-1592301933923-263223049b43", "https://images.unsplash.com/photo-1592301933923-263223049b43"], description: "Mô tả chi tiết sản phẩm...", isFeatured: false }); }
  };

  const handleImageResizeAndUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string, arrayIndex?: number) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsProcessingImage(true);
        try {
            // Compress Image
            const compressedDataUrl = await processImageFile(file, 800);
            
            if (arrayIndex !== undefined && Array.isArray(editingItem[fieldName])) {
                const newArray = [...editingItem[fieldName]];
                newArray[arrayIndex] = compressedDataUrl;
                setEditingItem((prev: any) => ({
                    ...prev,
                    [fieldName]: newArray
                }));
            } else {
                setEditingItem((prev: any) => ({
                    ...prev,
                    [fieldName]: compressedDataUrl
                }));
            }
            showToast("Đã xử lý & nén ảnh (<200KB)");
        } catch (error) {
            console.error("Image processing error", error);
            alert("Lỗi xử lý ảnh. Vui lòng chọn ảnh khác.");
        } finally {
            setIsProcessingImage(false);
            e.target.value = '';
        }
  };

  const handleVariantImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
      const file = e.target.files?.[0];
      if (!file) return;
      
      setIsProcessingImage(true);
      try {
          const compressedDataUrl = await processImageFile(file, 600);
          const currentVariants = [...(editingItem.variants || [])];
          if(currentVariants[index]) {
              currentVariants[index] = {
                  ...currentVariants[index],
                  img: compressedDataUrl
              };
              setEditingItem((prev: any) => ({
                  ...prev,
                  variants: currentVariants
              }));
          }
          showToast("Đã cập nhật & nén ảnh biến thể!");
      } catch (error) {
          console.error("Variant image error", error);
      } finally {
          setIsProcessingImage(false);
          e.target.value = '';
      }
  };

  // --- UNIFIED LICENSE GENERATION & MANAGEMENT ---
  const generateLicense = () => {
      if (!newLicClient.trim()) return alert("Vui lòng nhập tên khách hàng.");

      const now = new Date();
      let expiry = new Date();
      
      switch(newLicDuration) {
          case '1W': expiry.setDate(now.getDate() + 7); break;
          case '1M': expiry.setMonth(now.getMonth() + 1); break;
          case '1Y': expiry.setFullYear(now.getFullYear() + 1); break;
      }

      const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
      
      // SAVE TO STANDARD TABLE (Legacy: active_access_codes)
      const code = `ST-${randomPart}`;
      const stdCode: AccessCode = {
          code,
          clientId: newLicClient.toUpperCase(),
          createdAt: now.toISOString(),
          expiresAt: expiry.toISOString(),
          durationLabel: newLicDuration === '1W' ? '1 Tuần' : newLicDuration === '1M' ? '1 Tháng' : '1 Năm',
          usageCount: 0,
          isCustomDate: false
      };
      
      const currentData = JSON.parse(localStorage.getItem('active_access_codes') || '[]');
      const updated = [stdCode, ...currentData];
      
      localStorage.setItem('active_access_codes', JSON.stringify(updated));
      setStandardCodes(prev => [stdCode, ...prev]); 
      setGeneratedLic({ code, type: 'STANDARD' });

      setNewLicClient('');
      showToast(`Đã tạo mã thành công`);
  };

  const deleteLicense = (codeToDelete: string) => {
      const confirmDelete = window.confirm(`⚠️ XÁC NHẬN: Bạn có chắc muốn xóa và vô hiệu hóa mã ${codeToDelete}?`);
      
      if(confirmDelete) {
          try {
              const rawData = localStorage.getItem('active_access_codes');
              let currentCodes: AccessCode[] = rawData ? JSON.parse(rawData) : [];
              const updatedStorage = currentCodes.filter(c => c.code !== codeToDelete);
              localStorage.setItem('active_access_codes', JSON.stringify(updatedStorage));
              
              setStandardCodes(prev => prev.filter(c => c.code !== codeToDelete));
              showToast(`Đã xóa mã ${codeToDelete}`);
          } catch (error) {
              console.error("Lỗi khi xóa mã:", error);
              alert("Có lỗi xảy ra. Vui lòng thử lại.");
          }
      }
  };

  // --- SYSTEM: BACKUP & RESTORE ---
  const handleBackup = () => {
      const backupData = {
          active_access_codes: JSON.parse(localStorage.getItem('active_access_codes') || '[]'),
          orders: JSON.parse(localStorage.getItem('orders') || '[]'),
          user_profiles: JSON.parse(localStorage.getItem('user_profiles') || '[]'),
          // CMS Data
          cms_showcase: getShowcaseData(),
          cms_shop: getShopData(),
          cms_site_content: getSiteContent(),
          cms_text: getSiteText(),
          cms_subscriptions: getSubscriptions(),
          cms_renewals: getRenewals(),
          // Meta info
          backup_date: new Date().toISOString(),
          app_version: '1.0'
      };

      const dataStr = JSON.stringify(backupData, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `EclatRoyal_Backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Đã tải xuống file sao lưu.");
  };

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!window.confirm("⚠️ CẢNH BÁO: Hành động này sẽ GHI ĐÈ toàn bộ dữ liệu hiện tại bằng dữ liệu từ file sao lưu. Bạn có chắc chắn không?")) {
          e.target.value = ''; // Reset input
          return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
          try {
              const data = JSON.parse(event.target?.result as string);
              
              if (!data.active_access_codes || !data.orders) {
                  throw new Error("File không hợp lệ hoặc thiếu dữ liệu quan trọng.");
              }

              if(data.active_access_codes) localStorage.setItem('active_access_codes', JSON.stringify(data.active_access_codes));
              if(data.orders) localStorage.setItem('orders', JSON.stringify(data.orders));
              if(data.user_profiles) localStorage.setItem('user_profiles', JSON.stringify(data.user_profiles));
              
              if(data.cms_showcase) localStorage.setItem('cms_showcase', JSON.stringify(data.cms_showcase));
              if(data.cms_shop) localStorage.setItem('cms_shop', JSON.stringify(data.cms_shop));
              if(data.cms_site_content) localStorage.setItem('cms_site_content', JSON.stringify(data.cms_site_content));
              if(data.cms_text) localStorage.setItem('cms_text', JSON.stringify(data.cms_text));
              if(data.cms_subscriptions) localStorage.setItem('cms_subscriptions', JSON.stringify(data.cms_subscriptions));
              if(data.cms_renewals) localStorage.setItem('cms_renewals', JSON.stringify(data.cms_renewals));

              alert("Khôi phục dữ liệu thành công! Trang web sẽ tải lại.");
              window.location.reload();

          } catch (err) {
              console.error(err);
              alert("Lỗi khi đọc file: File bị hỏng hoặc sai định dạng.");
          }
      };
      reader.readAsText(file);
  };

  const copyToClipboard = (text: string) => { navigator.clipboard.writeText(text); showToast(`Đã sao chép ${text}`); };

  // --- STATISTICS ---
  const stats = useMemo(() => {
      const totalRevenue = orders.reduce((acc, order) => acc + (order.paidAmount || 0), 0);
      const activeStandard = standardCodes.length;
      const profiledUsers = userProfiles.length;
      return { totalRevenue, activeLicenses: activeStandard, pendingOrders: orders.filter(o => o.status === 'PENDING_VERIFICATION').length, profiledUsers };
  }, [orders, standardCodes, userProfiles]);

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => { 
      const updatedOrders = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o); 
      saveOrdersToStorage(updatedOrders); 
      if(selectedOrder && selectedOrder.id === orderId) { setSelectedOrder({ ...selectedOrder, status: newStatus }); } 
      showToast(`Cập nhật trạng thái thành công`); 
  };
  
  const getOrderStatusLabel = (status: Order['status']) => { switch(status) { case 'PENDING_VERIFICATION': return 'Chờ xác nhận'; case 'CONFIRMED': return 'Đã xác nhận'; case 'SHIPPING': return 'Đang giao'; case 'DELIVERED': return 'Hoàn tất'; case 'CANCELLED': return 'Đã hủy'; default: return status; } };
  const getStatusColor = (status: Order['status']) => { switch(status) { case 'PENDING_VERIFICATION': return 'bg-yellow-100 text-yellow-800'; case 'CONFIRMED': return 'bg-blue-100 text-blue-800'; case 'SHIPPING': return 'bg-purple-100 text-purple-800'; case 'DELIVERED': return 'bg-green-100 text-green-800'; case 'CANCELLED': return 'bg-red-100 text-red-800'; default: return 'bg-gray-100 text-gray-800'; } };

  // --- RENDER HELPERS ---
  const renderOverview = () => (
      <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                      <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><DollarSign size={20} /></div>
                      <span className="text-[0.6rem] uppercase font-bold text-gray-500 tracking-wider">Doanh Thu</span>
                  </div>
                  <div className="text-2xl font-bold font-[Space_Grotesk] text-black">{stats.totalRevenue.toLocaleString()}đ</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                      <div className="bg-purple-50 p-2 rounded-lg text-purple-600"><Package size={20} /></div>
                      <span className="text-[0.6rem] uppercase font-bold text-gray-500 tracking-wider">Đơn Hàng</span>
                  </div>
                  <div className="text-2xl font-bold font-[Space_Grotesk] text-black">{orders.length}</div>
                  {stats.pendingOrders > 0 && <div className="text-[0.6rem] text-yellow-600 font-bold mt-1">{stats.pendingOrders} chờ xử lý</div>}
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                      <div className="bg-green-50 p-2 rounded-lg text-green-600"><Key size={20} /></div>
                      <span className="text-[0.6rem] uppercase font-bold text-gray-500 tracking-wider">Active Keys</span>
                  </div>
                  <div className="text-2xl font-bold font-[Space_Grotesk] text-black">{stats.activeLicenses}</div>
                  <div className="text-[0.6rem] text-gray-500 mt-1">Tổng mã kích hoạt</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                      <div className="bg-amber-50 p-2 rounded-lg text-amber-600"><BrainCircuit size={20} /></div>
                      <span className="text-[0.6rem] uppercase font-bold text-gray-500 tracking-wider">Profiles</span>
                  </div>
                  <div className="text-2xl font-bold font-[Space_Grotesk] text-black">{stats.profiledUsers}</div>
                  <div className="text-[0.6rem] text-gray-500 mt-1">Hồ sơ cá nhân hóa</div>
              </div>
          </div>
      </div>
  );

  const renderLicenses = () => (
      <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
          {/* Generator */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-black"><ShieldCheck size={18} /><span className="text-xs font-bold uppercase tracking-widest">Cấp Mã Truy Cập Mới</span></div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-4">
                    <div className="md:col-span-6">
                        <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">Khách hàng / ID</label>
                        <input type="text" className="w-full bg-gray-50 border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black font-bold" placeholder="VD: NGUYEN VAN A" value={newLicClient} onChange={(e) => setNewLicClient(e.target.value)} />
                    </div>
                    <div className="md:col-span-4">
                        <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">Thời hạn</label>
                        <select className="w-full bg-gray-50 border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black" value={newLicDuration} onChange={(e) => setNewLicDuration(e.target.value as DurationType)}>
                            <option value="1W">1 Tuần (7 Ngày)</option>
                            <option value="1M">1 Tháng (30 Ngày)</option>
                            <option value="1Y">1 Năm (365 Ngày)</option>
                        </select>
                    </div>
                    <div className="md:col-span-2 flex items-end">
                        <button onClick={generateLicense} className="w-full py-3 bg-black text-white font-bold text-xs rounded-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-2"><Plus size={16} /> TẠO MÃ</button>
                    </div>
                </div>
                
                {generatedLic && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-100 rounded-xl flex items-center justify-between animate-in zoom-in duration-300">
                        <div className="flex items-center gap-4">
                            <div className="bg-white p-2 rounded-lg border border-green-100"><Key size={20} className="text-green-600" /></div>
                            <div>
                                <span className="block text-[0.6rem] text-green-800 uppercase tracking-wide font-bold">Mã {generatedLic.type} đã tạo</span>
                                <span className="text-xl font-bold tracking-[4px] font-mono text-black">{generatedLic.code}</span>
                            </div>
                        </div>
                        <button onClick={() => copyToClipboard(generatedLic.code)} className="p-2 hover:bg-white rounded-lg transition-colors text-green-700"><Copy size={20} /></button>
                    </div>
                )}
          </div>

          {/* List - Unified View */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500">Danh Sách Mã ({standardCodes.length})</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-[0.6rem] uppercase text-gray-500 font-bold border-b border-gray-100">
                        <tr>
                            <th className="p-4">Khách Hàng</th>
                            <th className="p-4">Mã Truy Cập</th>
                            <th className="p-4">Gói</th>
                            <th className="p-4">Ngày Hết Hạn</th>
                            <th className="p-4 text-right">Hành động</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-700">
                        {standardCodes.length > 0 ? standardCodes.map((item, idx) => (
                            <tr key={`${item.code}-${idx}`} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="p-4 font-bold text-xs text-black">{item.clientId}</td>
                                <td className="p-4 font-mono text-xs font-bold text-gray-600">{item.code}</td>
                                <td className="p-4"><span className="text-[0.6rem] px-2 py-1 rounded border font-bold uppercase bg-blue-50 text-blue-600 border-blue-200">STANDARD</span></td>
                                <td className="p-4 text-xs font-medium">{new Date(item.expiresAt).toLocaleDateString('vi-VN')}</td>
                                <td className="p-4 text-right flex justify-end gap-2">
                                    <button onClick={() => copyToClipboard(item.code)} className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-200 rounded transition-all" title="Sao chép"><Copy size={14} /></button>
                                    <button onClick={() => deleteLicense(item.code)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-all group" title="Xóa và Vô hiệu hóa">
                                        <Trash2 size={14} className="group-hover:scale-110 transition-transform" />
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan={5} className="p-8 text-center text-gray-400 text-xs">Chưa có mã nào được tạo.</td></tr>
                        )}
                    </tbody>
                </table>
              </div>
          </div>
      </div>
  );

  const renderMedia = () => { 
      return (
      <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
          <div className="flex flex-wrap gap-4 justify-between items-center mb-4"><div className="flex gap-2 md:gap-4 overflow-x-auto pb-2 md:pb-0 hide-scrollbar"><button onClick={() => setCmsSection('SHOWCASE')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg border transition-all whitespace-nowrap ${cmsSection === 'SHOWCASE' ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}>Showcase</button><button onClick={() => setCmsSection('SHOP')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg border transition-all whitespace-nowrap ${cmsSection === 'SHOP' ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}>Sản phẩm</button><button onClick={() => setCmsSection('PLANS')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg border transition-all whitespace-nowrap ${cmsSection === 'PLANS' ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}><CreditCard size={14} className="inline mr-2"/> Gói Dịch Vụ</button><button onClick={() => setCmsSection('SITE_ASSETS')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg border transition-all whitespace-nowrap ${cmsSection === 'SITE_ASSETS' ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}><Monitor size={14} className="inline mr-2"/> Assets</button><button onClick={() => setCmsSection('TEXT_CONTENT')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg border transition-all whitespace-nowrap ${cmsSection === 'TEXT_CONTENT' ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}><Type size={14} className="inline mr-2"/> Nội Dung Văn Bản</button></div>{cmsSection !== 'SITE_ASSETS' && cmsSection !== 'TEXT_CONTENT' && (<button onClick={handleAddNew} className="px-4 py-2 text-xs font-bold uppercase rounded-lg bg-black text-white hover:bg-gray-800 flex items-center gap-2 transition-all"><Plus size={14} /> Thêm Mới</button>)}</div>
          
          {editingItem ? (
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-in zoom-in-95 duration-200 relative">
                {isProcessingImage && (
                    <div className="absolute inset-0 bg-white/80 z-50 flex flex-col items-center justify-center rounded-xl">
                        <RefreshCw className="animate-spin text-black mb-2" size={32} />
                        <span className="text-xs font-bold uppercase tracking-wider text-black">Đang nén & xử lý ảnh...</span>
                    </div>
                )}
                
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                    <h3 className="font-bold uppercase tracking-wider text-sm text-black">{isAddingNew ? 'Thêm Mới' : `Chỉnh Sửa: ${safeString(editingItem.name) || editingItem.id}`}</h3>
                    <button onClick={() => { setEditingItem(null); setIsAddingNew(false); }} className="p-1 hover:bg-gray-100 rounded-full text-black"><X size={18}/></button>
                </div>
                
                <div className="grid grid-cols-1 gap-4 max-h-[60vh] overflow-y-auto pr-2">
                    {/* --- SPECIAL FIELD: SHOP CATEGORY --- */}
                    {cmsSection === 'SHOP' && (
                        <>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">Danh Mục (Category)</label>
                                    <select 
                                        className="w-full bg-gray-50 border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black font-bold"
                                        value={editingItem.category || 'ingredients'}
                                        onChange={(e) => setEditingItem({...editingItem, category: e.target.value})}
                                    >
                                        <option value="ingredients">Nguyên liệu</option>
                                        <option value="bottles">Chai lọ</option>
                                        <option value="tools">Dụng cụ</option>
                                        <option value="solvents">Dung môi</option>
                                    </select>
                                </div>
                                {/* FEATURE TOGGLE */}
                                <div>
                                    <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">Hiển thị</label>
                                    <div 
                                        className={`w-full p-3 rounded-lg border cursor-pointer flex items-center justify-between transition-all ${editingItem.isFeatured ? 'bg-black border-black text-white' : 'bg-gray-50 border-gray-200 text-gray-500'}`}
                                        onClick={() => setEditingItem({...editingItem, isFeatured: !editingItem.isFeatured})}
                                    >
                                        <span className="text-xs font-bold uppercase tracking-wider">Sản phẩm nổi bật</span>
                                        {editingItem.isFeatured ? <Star size={16} fill="currentColor" /> : <Star size={16} />}
                                    </div>
                                    <p className="text-[0.55rem] text-gray-400 mt-1">Sản phẩm nổi bật sẽ hiển thị lớn hơn trong cửa hàng (Bento Grid).</p>
                                </div>
                            </div>
                        </>
                    )}

                    {/* --- PROMOTION FIELDS: PRICE & COMPARE AT PRICE --- */}
                    {(cmsSection === 'SHOP' || cmsSection === 'PLANS') && (
                        <div className="grid grid-cols-2 gap-4 bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                            <div>
                                <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">Giá Bán (Sale Price)</label>
                                <input 
                                    type="number"
                                    className="w-full bg-white border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black font-bold"
                                    value={editingItem.price}
                                    onChange={(e) => setEditingItem({...editingItem, price: parseFloat(e.target.value) || 0})}
                                />
                            </div>
                            <div>
                                <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">Giá Gốc (Compare At)</label>
                                <input 
                                    type="number"
                                    className="w-full bg-white border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black font-bold"
                                    placeholder="Để trống nếu không giảm"
                                    value={editingItem.compareAtPrice || ''}
                                    onChange={(e) => setEditingItem({...editingItem, compareAtPrice: parseFloat(e.target.value) || undefined})}
                                />
                                <p className="text-[0.5rem] text-gray-500 mt-1">Nhập giá gốc để hiển thị khuyến mãi (gạch ngang giá này).</p>
                            </div>
                        </div>
                    )}

                    {Object.keys(editingItem).map(key => {
                        if(key === 'id' || key === 'price' || key === 'compareAtPrice' || key === 'isFeatured') return null; // Handled separately
                        
                        // Handle Text Area for content
                        if(key === 'content' || key === 'description' || key.includes('body')) {
                             return (
                                <div key={key}>
                                    <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">{key}</label>
                                    <textarea 
                                        rows={6}
                                        className="w-full bg-gray-50 border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black font-mono"
                                        value={safeString(editingItem[key])}
                                        onChange={(e) => setEditingItem({...editingItem, [key]: e.target.value})}
                                    />
                                    <p className="text-[0.55rem] text-gray-400 mt-1">Hỗ trợ HTML cơ bản (br, b, strong, i, ul, li...)</p>
                                </div>
                             )
                        }

                        // --- NEW: Handle Image Array (3 Images) ---
                        if (key === 'images') {
                            return (
                                <div key={key} className="space-y-3 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                                    <label className="text-[0.6rem] text-gray-500 uppercase tracking-wide font-bold">Thư viện ảnh sản phẩm (3 ảnh)</label>
                                    <div className="grid grid-cols-3 gap-4">
                                        {Array.isArray(editingItem[key]) && editingItem[key].map((imgSrc: string, idx: number) => (
                                            <div key={idx} className="space-y-2">
                                                <div className="aspect-square bg-white rounded-lg border border-gray-200 p-1 relative group overflow-hidden">
                                                    <img src={imgSrc} className="w-full h-full object-cover rounded-md" onError={(e) => (e.currentTarget.src = 'https://placehold.co/100?text=Empty')} alt={`img-${idx}`} />
                                                </div>
                                                <div className="relative">
                                                    <input 
                                                        type="file" 
                                                        id={`file-upload-${key}-${idx}`} 
                                                        className="hidden" 
                                                        accept="image/*"
                                                        onChange={(e) => handleImageResizeAndUpload(e, key, idx)}
                                                    />
                                                    <label 
                                                        htmlFor={`file-upload-${key}-${idx}`}
                                                        className="flex items-center justify-center gap-1 w-full py-1.5 bg-white border border-gray-300 text-[0.55rem] font-bold uppercase tracking-wider rounded cursor-pointer hover:bg-black hover:text-white transition-all"
                                                    >
                                                        <Upload size={10} /> Thay ảnh {idx + 1}
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        }

                        // Handle Image Fields (URL + Upload)
                        if (key === 'img' || key === 'image' || key.includes('src') || key.includes('bg')) {
                            return (
                                <div key={key} className="space-y-3 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                                    <div className="flex justify-between items-center">
                                        <label className="text-[0.6rem] text-gray-500 uppercase tracking-wide font-bold">{key} (URL hoặc Tải ảnh)</label>
                                        {editingItem[key] && (
                                            <span className="text-[0.55rem] text-green-600 font-bold bg-green-50 px-2 py-1 rounded">Đang hiển thị</span>
                                        )}
                                    </div>
                                    
                                    <div className="flex gap-4 items-start">
                                        {/* Preview */}
                                        <div className="w-24 h-24 bg-white rounded-lg border border-gray-200 p-1 shrink-0 shadow-sm relative group overflow-hidden">
                                            <img 
                                                src={editingItem[key]} 
                                                alt="Preview" 
                                                className="w-full h-full object-cover rounded-md" 
                                                onError={(e) => (e.currentTarget.src = 'https://placehold.co/100?text=Error')}
                                            />
                                        </div>

                                        <div className="flex-1 space-y-3">
                                            {/* URL Input */}
                                            <div className="relative">
                                                <input 
                                                    type="text"
                                                    className="w-full bg-white border border-gray-200 p-2 pl-3 pr-10 text-xs rounded-lg outline-none focus:border-black font-mono text-gray-600"
                                                    placeholder="https://..."
                                                    value={safeString(editingItem[key])}
                                                    onChange={(e) => setEditingItem({...editingItem, [key]: e.target.value})}
                                                />
                                                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
                                                    <Globe size={12} />
                                                </div>
                                            </div>

                                            {/* File Upload Trigger */}
                                            <div className="relative">
                                                <input 
                                                    type="file" 
                                                    id={`file-upload-${key}`} 
                                                    className="hidden" 
                                                    accept="image/*"
                                                    onChange={(e) => handleImageResizeAndUpload(e, key)}
                                                />
                                                <label 
                                                    htmlFor={`file-upload-${key}`}
                                                    className="flex items-center justify-center gap-2 w-full py-2 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer hover:bg-gray-800 transition-all"
                                                >
                                                    <Upload size={14} /> Tải ảnh từ máy (Tự động nén)
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        }

                        // Variants Editing
                        if(key === 'variants') {
                            const vars = editingItem[key] || [];
                            return (
                                <div key={key} className="space-y-4">
                                    <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">Cấu hình biến thể (JSON)</label>
                                    <textarea 
                                        rows={4}
                                        className="w-full bg-gray-50 border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black font-mono"
                                        value={JSON.stringify(editingItem[key], null, 2)}
                                        onChange={(e) => {
                                            try {
                                                const parsed = JSON.parse(e.target.value);
                                                setEditingItem({...editingItem, [key]: parsed});
                                            } catch (err) {
                                                // Handle parse error silently or show indicator
                                            }
                                        }}
                                    />
                                    
                                    {/* Variant Image Manager UI */}
                                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
                                        <h4 className="text-[0.6rem] font-bold text-blue-800 uppercase tracking-widest mb-3 flex items-center gap-2">
                                            <ImageIcon size={12} /> Quản lý ảnh theo dung tích
                                        </h4>
                                        <div className="grid gap-4">
                                            {vars.map((variant: any, idx: number) => (
                                                <div key={idx} className="flex gap-4 items-center bg-white p-3 rounded-lg border border-blue-100">
                                                    <div className="w-16 shrink-0">
                                                        <span className="block text-xs font-bold text-black">{safeString(variant.size)}</span>
                                                        <span className="text-[0.6rem] text-gray-500">{variant.price ? variant.price.toLocaleString() : '0'}</span>
                                                    </div>
                                                    
                                                    {/* Image Preview */}
                                                    <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden shrink-0 border border-gray-200">
                                                        {variant.img ? (
                                                            <img src={variant.img} className="w-full h-full object-cover" alt="Variant" />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon size={16}/></div>
                                                        )}
                                                    </div>

                                                    {/* Upload Button */}
                                                    <div className="flex-1">
                                                        <input 
                                                            type="file" 
                                                            id={`var-upload-${idx}`} 
                                                            className="hidden" 
                                                            accept="image/*"
                                                            onChange={(e) => handleVariantImageUpload(e, idx)}
                                                        />
                                                        <label 
                                                            htmlFor={`var-upload-${idx}`}
                                                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-[0.6rem] font-bold uppercase tracking-wider rounded cursor-pointer hover:bg-blue-700 transition-all"
                                                        >
                                                            <Upload size={10} /> {variant.img ? 'Thay ảnh' : 'Thêm ảnh'}
                                                        </label>
                                                    </div>
                                                </div>
                                            ))}
                                            {vars.length === 0 && <p className="text-[0.6rem] text-gray-400 italic">Chưa có biến thể nào được định nghĩa trong JSON.</p>}
                                        </div>
                                    </div>
                                </div>
                            )
                        }

                        // Default Text Input
                        if(typeof editingItem[key] === 'string' || typeof editingItem[key] === 'number') {
                            return (
                                <div key={key}>
                                    <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">{key}</label>
                                    <input 
                                        type={typeof editingItem[key] === 'number' ? 'number' : 'text'}
                                        className="w-full bg-gray-50 border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black font-bold"
                                        value={editingItem[key]}
                                        onChange={(e) => setEditingItem({...editingItem, [key]: typeof editingItem[key] === 'number' ? parseFloat(e.target.value) : e.target.value})}
                                    />
                                </div>
                            )
                        }
                        
                        // Simple Array Handling (comma separated)
                        if(Array.isArray(editingItem[key]) && typeof editingItem[key][0] === 'string') {
                             return (
                                <div key={key}>
                                    <label className="block text-[0.6rem] text-gray-500 mb-1.5 uppercase tracking-wide">{key} (Mỗi dòng 1 mục)</label>
                                    <textarea 
                                        rows={4}
                                        className="w-full bg-gray-50 border border-gray-200 p-3 text-black text-sm rounded-lg outline-none focus:border-black font-bold"
                                        value={editingItem[key].join('\n')}
                                        onChange={(e) => setEditingItem({...editingItem, [key]: e.target.value.split('\n')})}
                                    />
                                </div>
                             )
                        }

                        return null;
                    })}
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100 flex justify-end gap-3">
                    <button onClick={() => { setEditingItem(null); setIsAddingNew(false); }} className="px-6 py-3 text-xs font-bold border border-gray-200 rounded-lg hover:bg-gray-50 text-black">Hủy</button>
                    <button onClick={handleCmsSave} className="px-6 py-3 text-xs font-bold bg-black text-white rounded-lg hover:bg-gray-800 flex items-center gap-2"><Save size={14} /> {isAddingNew ? 'Thêm Mới' : 'Lưu & Cập Nhật'}</button>
                </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cmsData.map((item, idx) => (
                    <div key={idx} className={`bg-white border border-gray-200 rounded-xl p-4 flex gap-4 hover:shadow-md transition-all group relative items-start ${item.isFeatured ? 'border-l-4 border-l-black' : ''}`}>
                        {item.img && <img src={item.img} className="w-16 h-16 object-cover rounded-lg bg-gray-100" alt={safeString(item.name)} />}
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm text-black truncate" title={item.name || item.content}>{safeString(item.name) || (item.content ? safeString(item.content).substring(0, 30) + '...' : item.id)}</h4>
                            <p className="text-[0.6rem] text-gray-500 font-mono mt-1">{item.id}</p>
                            {/* Display Prices if available */}
                            {item.price !== undefined && (
                                <div className="mt-1">
                                    {item.compareAtPrice ? (
                                        <div className="flex items-center gap-2">
                                            <span className="text-[0.7rem] font-bold text-red-600">{safePriceDisplay(item.price)}đ</span>
                                            <span className="text-[0.6rem] text-gray-400 line-through">{safePriceDisplay(item.compareAtPrice)}đ</span>
                                        </div>
                                    ) : (
                                        <p className="text-[0.7rem] font-bold text-green-600">
                                            {safePriceDisplay(item.price)}đ
                                        </p>
                                    )}
                                </div>
                            )}
                            {item.category && (
                                <div className="flex items-center gap-2 mt-1">
                                    <p className="text-[0.55rem] text-gray-400 uppercase tracking-wide">
                                        {safeString(item.category)}
                                    </p>
                                    {item.isFeatured && <span className="bg-black text-white text-[0.5rem] font-bold px-1.5 rounded uppercase">Featured</span>}
                                </div>
                            )}
                            <button onClick={() => setEditingItem(item)} className="mt-3 text-[0.6rem] font-bold uppercase tracking-wider text-black border-b border-black pb-0.5 hover:text-gray-600 hover:border-gray-400 transition-all flex items-center gap-1 w-fit"><Edit2 size={10} /> Chỉnh sửa</button>
                        </div>
                        {cmsSection !== 'SITE_ASSETS' && (<button onClick={() => setProductToDelete(item.id)} className="absolute top-2 right-2 p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"><Trash2 size={14} /></button>)}
                    </div>
                ))}
            </div>
          )}
      </div>
  ); };

  const renderOrders = () => (
      <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left">
                  <thead className="bg-gray-50 text-[0.6rem] uppercase text-gray-500 font-bold border-b border-gray-100">
                      <tr>
                          <th className="p-4">Mã Đơn</th>
                          <th className="p-4">Ngày Đặt</th>
                          <th className="p-4">Khách Hàng</th>
                          <th className="p-4">Sản Phẩm</th>
                          <th className="p-4">Thanh Toán</th>
                          <th className="p-4">Tổng Tiền</th>
                          <th className="p-4">Trạng Thái</th>
                          <th className="p-4 text-right">Chi Tiết</th>
                      </tr>
                  </thead>
                  <tbody className="text-sm text-gray-700">
                      {orders.map((order, i) => (
                          <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 last:border-0 transition-colors">
                              <td className="p-4 font-mono text-xs font-bold text-gray-600">#{order.id}</td>
                              <td className="p-4 text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</td>
                              <td className="p-4">
                                  <div className="font-bold text-xs text-black">{safeString(order.customer.name)}</div>
                                  <div className="text-[0.6rem] text-gray-500">{safeString(order.customer.phone)}</div>
                              </td>
                              <td className="p-4 text-xs">
                                  {order.items.length} sản phẩm
                              </td>
                              <td className="p-4 text-xs">
                                  <span className={`px-2 py-1 rounded border text-[0.6rem] font-bold ${order.paymentMethod === 'FULL_100' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                                      {order.paymentMethod === 'FULL_100' ? '100% Full' : 'Cọc 50%'}
                                  </span>
                              </td>
                              <td className="p-4 font-bold text-xs text-black">
                                  {order.totalAmount.toLocaleString()}đ
                              </td>
                              <td className="p-4">
                                  <span className={`text-[0.6rem] px-2 py-1 rounded-md font-bold uppercase ${getStatusColor(order.status)}`}>
                                      {getOrderStatusLabel(order.status)}
                                  </span>
                              </td>
                              <td className="p-4 text-right">
                                  <button onClick={() => setSelectedOrder(order)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-all">
                                      <Eye size={16} />
                                  </button>
                              </td>
                          </tr>
                      ))}
                      {orders.length === 0 && <tr><td colSpan={8} className="p-8 text-center text-gray-400 text-xs">Chưa có đơn hàng nào.</td></tr>}
                  </tbody>
              </table>
          </div>
      </div>
  );

  const renderProfiles = () => (
      <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left">
                  <thead className="bg-gray-50 text-[0.6rem] uppercase text-gray-500 font-bold border-b border-gray-100">
                      <tr>
                          <th className="p-4">Tên</th>
                          <th className="p-4">Aura (Hào Quang)</th>
                          <th className="p-4">Dịp Sử Dụng</th>
                          <th className="p-4">Lần Đăng Nhập</th>
                          <th className="p-4">Gần Nhất</th>
                      </tr>
                  </thead>
                  <tbody className="text-sm text-gray-700">
                      {userProfiles.map((profile, i) => (
                          <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 last:border-0 transition-colors">
                              <td className="p-4">
                                  <div className="font-bold text-xs text-black">{safeString(profile.name)}</div>
                                  <div className="text-[0.6rem] text-gray-500 font-mono">{safeString(profile.accessCode)}</div>
                              </td>
                              <td className="p-4">
                                  <span className="text-[0.65rem] font-bold uppercase tracking-wider text-[var(--gold)] bg-black px-2 py-1 rounded">
                                      {safeString(profile.auraName)}
                                  </span>
                              </td>
                              <td className="p-4 text-xs">
                                  {profile.occasions.length > 0 ? profile.occasions.map(safeString).join(", ") : "Chưa chọn"}
                              </td>
                              <td className="p-4 text-xs font-bold">{profile.loginCount}</td>
                              <td className="p-4 text-xs text-gray-500">
                                  {new Date(profile.lastLogin).toLocaleDateString('vi-VN')}
                              </td>
                          </tr>
                      ))}
                      {userProfiles.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-gray-400 text-xs">Chưa có hồ sơ người dùng nào.</td></tr>}
                  </tbody>
              </table>
          </div>
      </div>
  );

  const renderSystem = () => (
      <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                      <Download size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Sao Lưu Dữ Liệu (Backup)</h3>
                  <p className="text-sm text-gray-500 mb-8 max-w-xs">
                      Tải xuống toàn bộ dữ liệu hệ thống (Khách hàng, Đơn hàng, Sản phẩm) dưới dạng file JSON an toàn.
                  </p>
                  <button 
                      onClick={handleBackup}
                      className="px-8 py-3 bg-blue-600 text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-blue-700 transition-all flex items-center gap-2"
                  >
                      <FileJson size={16} /> Tải xuống bản sao lưu
                  </button>
              </div>

              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mb-6">
                      <UploadCloud size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">Khôi Phục Dữ Liệu (Restore)</h3>
                  <p className="text-sm text-gray-500 mb-8 max-w-xs">
                      Khôi phục hệ thống từ file sao lưu. <span className="text-red-500 font-bold">Cảnh báo: Dữ liệu hiện tại sẽ bị ghi đè.</span>
                  </p>
                  <div className="relative">
                      <input 
                          type="file" 
                          ref={fileInputRef}
                          onChange={handleRestore}
                          accept=".json"
                          className="hidden"
                      />
                      <button 
                          onClick={() => fileInputRef.current?.click()}
                          className="px-8 py-3 bg-white border border-gray-300 text-black font-bold text-xs uppercase tracking-widest rounded-lg hover:border-black hover:bg-gray-50 transition-all flex items-center gap-2"
                      >
                          <Upload size={16} /> Chọn file khôi phục
                      </button>
                  </div>
              </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-100 p-6 rounded-xl flex items-start gap-4">
              <AlertTriangle className="text-yellow-600 shrink-0 mt-1" size={20} />
              <div>
                  <h4 className="font-bold text-yellow-800 text-sm mb-1 uppercase tracking-wide">Lưu ý quan trọng về dữ liệu</h4>
                  <p className="text-xs text-yellow-700 leading-relaxed">
                      Hệ thống hiện đang lưu trữ dữ liệu trực tiếp trên trình duyệt (LocalStorage). 
                      Việc xóa lịch sử duyệt web hoặc đổi thiết bị sẽ làm mất dữ liệu nếu bạn không thực hiện <strong>Sao lưu</strong> trước đó.
                      Hãy thực hiện sao lưu định kỳ để đảm bảo an toàn.
                  </p>
              </div>
          </div>
      </div>
  );

  return (
    <div className="fixed inset-0 z-[11000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#f8f9fa] w-full max-w-5xl rounded-3xl shadow-2xl relative flex flex-col h-[92vh] overflow-hidden text-black">
        
        {/* Header & Tabs */}
        <div className="p-6 md:p-8 pb-0 bg-white border-b border-gray-100 z-20 shrink-0">
            <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                    <div className="bg-black text-white p-3 rounded-2xl shadow-xl">
                        <ShieldCheck size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                        <h2 className="text-black font-bold tracking-tight text-xl md:text-2xl font-['Playfair_Display']">ADMIN PORTAL</h2>
                        <p className="text-[0.6rem] text-gray-400 uppercase tracking-[3px] font-[Space_Grotesk]">Éclat Royal System</p>
                    </div>
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-black hover:bg-gray-100 p-2 rounded-full transition-all">
                    <X size={24} />
                </button>
            </div>

            <div className="flex gap-8 overflow-x-auto hide-scrollbar">
                <button onClick={() => setActiveTab('OVERVIEW')} className={`pb-4 text-[0.65rem] font-bold uppercase tracking-[2px] transition-all border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'OVERVIEW' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}><TrendingUp size={14} /> Tổng Quan</button>
                <button onClick={() => setActiveTab('LICENSES')} className={`pb-4 text-[0.65rem] font-bold uppercase tracking-[2px] transition-all border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'LICENSES' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}><Key size={14} /> Licenses <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[0.5rem]">{standardCodes.length}</span></button>
                <button onClick={() => setActiveTab('ORDERS')} className={`pb-4 text-[0.65rem] font-bold uppercase tracking-[2px] transition-all border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'ORDERS' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}><Package size={14} /> Đơn Hàng <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[0.5rem]">{orders.length}</span></button>
                <button onClick={() => setActiveTab('PROFILES')} className={`pb-4 text-[0.65rem] font-bold uppercase tracking-[2px] transition-all border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'PROFILES' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}><BrainCircuit size={14} /> Profiles <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[0.5rem]">{userProfiles.length}</span></button>
                <button onClick={() => setActiveTab('MEDIA')} className={`pb-4 text-[0.65rem] font-bold uppercase tracking-[2px] transition-all border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'MEDIA' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}><LayoutGrid size={14} /> Media & Content</button>
                <button onClick={() => setActiveTab('SYSTEM')} className={`pb-4 text-[0.65rem] font-bold uppercase tracking-[2px] transition-all border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === 'SYSTEM' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-gray-600'}`}><Database size={14} /> Hệ Thống</button>
            </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8 bg-[#f8f9fa]">
            {activeTab === 'OVERVIEW' && renderOverview()}
            {activeTab === 'LICENSES' && renderLicenses()}
            {activeTab === 'ORDERS' && renderOrders()}
            {activeTab === 'MEDIA' && renderMedia()}
            {activeTab === 'PROFILES' && renderProfiles()}
            {activeTab === 'SYSTEM' && renderSystem()}
        </div>

        {/* Order Detail Modal */}
        {selectedOrder && (
            <div className="absolute inset-0 z-30 flex justify-end">
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}></div>
                <div className="w-full max-w-2xl bg-white h-full shadow-2xl relative flex flex-col animate-in slide-in-from-right duration-300 text-black">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50"><div><h3 className="font-bold text-lg font-['Playfair_Display'] text-black">Đơn Hàng #{selectedOrder.id}</h3><p className="text-[0.6rem] text-gray-500 uppercase tracking-wider">{new Date(selectedOrder.createdAt).toLocaleString('vi-VN')}</p></div><button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-black"><X size={20} /></button></div>
                    
                    <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-gray-50/50">
                        {/* Status Bar */}
                        <div className="bg-white border border-gray-100 p-4 rounded-xl flex justify-between items-center shadow-sm">
                            <span className="text-xs uppercase tracking-wider text-gray-500 font-bold">Trạng Thái Hiện Tại</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(selectedOrder.status)}`}>{getOrderStatusLabel(selectedOrder.status)}</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Customer Info */}
                            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                <h4 className="font-bold text-xs uppercase text-black mb-4 flex items-center gap-2 border-b border-gray-100 pb-2"><Users size={14}/> Khách Hàng</h4>
                                <div className="space-y-3">
                                    <div><p className="text-[0.6rem] text-gray-400 uppercase tracking-widest">Họ tên</p><p className="font-bold text-sm">{safeString(selectedOrder.customer.name)}</p></div>
                                    <div><p className="text-[0.6rem] text-gray-400 uppercase tracking-widest">Số điện thoại</p><p className="font-bold text-sm font-mono">{safeString(selectedOrder.customer.phone)}</p></div>
                                </div>
                            </div>

                            {/* Shipping Info */}
                            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                <h4 className="font-bold text-xs uppercase text-black mb-4 flex items-center gap-2 border-b border-gray-100 pb-2"><Truck size={14}/> Giao Hàng</h4>
                                <div className="space-y-3">
                                    <div><p className="text-[0.6rem] text-gray-400 uppercase tracking-widest">Tỉnh / Thành</p><p className="font-bold text-sm">{safeString(selectedOrder.customer.city)}</p></div>
                                    <div><p className="text-[0.6rem] text-gray-400 uppercase tracking-widest">Địa chỉ chi tiết</p><p className="font-bold text-sm">{safeString(selectedOrder.customer.address)}</p></div>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                            <h4 className="font-bold text-xs uppercase text-black mb-4 flex items-center gap-2 border-b border-gray-100 pb-2"><Package size={14}/> Sản Phẩm ({selectedOrder.items.length})</h4>
                            <div className="space-y-3">
                                {selectedOrder.items.map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start py-2 border-b border-gray-50 last:border-0">
                                        <img src={item.img} className="w-12 h-12 object-cover rounded-lg bg-gray-50" alt={safeString(item.name)} loading="lazy" />
                                        <div className="flex-1">
                                            <p className="font-bold text-sm text-black">{safeString(item.name)}</p>
                                            <p className="text-[0.65rem] text-gray-500 uppercase">{safeString(item.sub)} {item.size && `• ${safeString(item.size)}`}</p>
                                            {item.renewalForCode && <p className="text-[0.6rem] text-blue-600 font-bold mt-0.5">Gia hạn: {safeString(item.renewalForCode)}</p>}
                                            {item.engravingText && (
                                                <div className="mt-1 bg-yellow-50 text-yellow-800 border border-yellow-200 p-2 rounded text-xs font-bold flex items-center gap-2 animate-pulse">
                                                    <PenTool size={12} /> [YÊU CẦU KHẮC]: "{safeString(item.engravingText)}"
                                                </div>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <div className="font-bold text-xs">x{item.quantity}</div>
                                            <div className="text-xs text-gray-500">{(item.price * item.quantity).toLocaleString()}đ</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Financials & Payment Proof */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                <h4 className="font-bold text-xs uppercase text-black mb-4 flex items-center gap-2 border-b border-gray-100 pb-2"><FileText size={14}/> Thanh Toán</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between text-gray-500"><span>Tạm tính</span><span>{selectedOrder.subtotal.toLocaleString()}đ</span></div>
                                    <div className="flex justify-between text-gray-500"><span>Phí vận chuyển</span><span>{selectedOrder.shippingFee.toLocaleString()}đ</span></div>
                                    <div className="flex justify-between font-bold text-black border-t border-gray-100 pt-2 mt-2"><span>Tổng cộng</span><span>{selectedOrder.totalAmount.toLocaleString()}đ</span></div>
                                    <div className="flex justify-between text-green-600 font-bold bg-green-50 p-2 rounded mt-2"><span>Đã thanh toán ({selectedOrder.paymentMethod === 'FULL_100' ? '100%' : '50%'})</span><span>-{selectedOrder.paidAmount.toLocaleString()}đ</span></div>
                                    {selectedOrder.remainingAmount > 0 && (
                                        <div className="flex justify-between text-red-600 font-bold bg-red-50 p-2 rounded"><span>Cần thu hộ (COD)</span><span>{selectedOrder.remainingAmount.toLocaleString()}đ</span></div>
                                    )}
                                </div>
                            </div>

                            {selectedOrder.paymentProof && (
                                <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 flex flex-col justify-between">
                                    <h4 className="font-bold text-xs uppercase text-blue-800 mb-2 flex items-center gap-2"><ImageIcon size={14}/> Hóa Đơn CK</h4>
                                    <div className="w-full h-32 bg-white rounded-lg border border-blue-100 overflow-hidden cursor-pointer relative group" onClick={() => setViewingProof(selectedOrder.paymentProof!)}>
                                        <img src={selectedOrder.paymentProof} alt="Proof" className="w-full h-full object-cover" loading="lazy" />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                            <Eye className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
                                        </div>
                                    </div>
                                    <p className="text-[0.6rem] text-blue-600 mt-2 text-center italic">* Nhấp vào ảnh để xem chi tiết</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Action Footer */}
                    <div className="p-6 border-t border-gray-100 bg-white sticky bottom-0 z-10">
                        <h4 className="font-bold text-xs uppercase text-gray-400 mb-3">Cập Nhật Trạng Thái Đơn Hàng</h4>
                        <div className="flex flex-wrap gap-2">
                            <button onClick={() => updateOrderStatus(selectedOrder.id, 'PENDING_VERIFICATION')} className={`flex-1 py-3 rounded-lg text-xs font-bold border transition-all ${selectedOrder.status === 'PENDING_VERIFICATION' ? 'bg-yellow-100 border-yellow-300 text-yellow-800' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}`}>Chờ Duyệt</button>
                            <button onClick={() => updateOrderStatus(selectedOrder.id, 'CONFIRMED')} className={`flex-1 py-3 rounded-lg text-xs font-bold border transition-all ${selectedOrder.status === 'CONFIRMED' ? 'bg-blue-100 border-blue-300 text-blue-800' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}`}>Đã Xác Nhận</button>
                            <button onClick={() => updateOrderStatus(selectedOrder.id, 'SHIPPING')} className={`flex-1 py-3 rounded-lg text-xs font-bold border transition-all ${selectedOrder.status === 'SHIPPING' ? 'bg-purple-100 border-purple-300 text-purple-800' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}`}>Đang Giao</button>
                            <button onClick={() => updateOrderStatus(selectedOrder.id, 'DELIVERED')} className={`flex-1 py-3 rounded-lg text-xs font-bold border transition-all ${selectedOrder.status === 'DELIVERED' ? 'bg-green-100 border-green-300 text-green-800' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}`}>Hoàn Tất</button>
                            <button onClick={() => updateOrderStatus(selectedOrder.id, 'CANCELLED')} className={`flex-1 py-3 rounded-lg text-xs font-bold border transition-all ${selectedOrder.status === 'CANCELLED' ? 'bg-red-100 border-red-300 text-red-800' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}`}>Hủy Đơn</button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Toast & Other Modals */}
        {viewingProof && (<div className="fixed inset-0 z-[13000] bg-black/90 flex items-center justify-center p-4" onClick={() => setViewingProof(null)}><img src={viewingProof} alt="Full Proof" className="max-w-full max-h-full object-contain rounded-lg" /><button className="absolute top-4 right-4 text-white p-2 bg-white/20 rounded-full hover:bg-white/40"><X size={24} /></button></div>)}
        {toastMsg && (<div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs font-bold px-6 py-3 rounded-full shadow-2xl z-[60] flex items-center gap-3 animate-in slide-in-from-bottom-4 fade-in duration-300"><div className="bg-white/20 p-1 rounded-full"><Check size={12} /></div>{toastMsg}</div>)}
      </div>
    </div>
  );
};
