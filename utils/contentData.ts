
import { NodeData } from '../types';

export const CMS_UPDATE_EVENT = 'cms_data_updated';

export const notifyUpdate = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CMS_UPDATE_EVENT));
  }
};

// --- MASTER NODES (ENGLISH NAMES) ---
export const MASTER_NODES = [
  { id: "BRG", name: "Bergamot", layer: "Top", desc: "Hương cam chanh tươi mát, rạng rỡ", img: "https://images.unsplash.com/photo-1615486511484-92e172cc416d?q=80&w=2670&auto=format&fit=crop" },
  { id: "GTE", name: "Green Tea", layer: "Top", desc: "Hương thảo mộc thanh khiết, thư giãn", img: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=2670&auto=format&fit=crop" },
  { id: "ROS", name: "Rose", layer: "Mid", desc: "Nữ hoàng của các loài hoa, quyến rũ", img: "https://images.unsplash.com/photo-1496857239036-1fb137683000?q=80&w=2670&auto=format&fit=crop" },
  { id: "PEO", name: "Peony", layer: "Mid", desc: "Hương hoa nhẹ nhàng, nữ tính", img: "https://images.unsplash.com/photo-1563241527-300c3b09224c?q=80&w=2670&auto=format&fit=crop" },
  { id: "LMN", name: "Lemon", layer: "Top", desc: "Hương citrus sảng khoái, năng động", img: "https://images.unsplash.com/photo-1590740922627-2c93d9326966?q=80&w=2670&auto=format&fit=crop" },
  { id: "LAV", name: "Lavender", layer: "Mid", desc: "Hương hoa thảo mộc, cổ điển", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop" },
  { id: "WMK", name: "White Musk", layer: "Base", desc: "Sạch sẽ, mềm mại như bông", img: "https://images.unsplash.com/photo-1617189197945-31a49c97b83f?q=80&w=2574&auto=format&fit=crop" },
  { id: "SDW", name: "Sandalwood", layer: "Base", desc: "Gỗ kem sữa ấm áp, thiền định", img: "https://images.unsplash.com/photo-1613539246066-78db6ec4ff0f?q=80&w=2669&auto=format&fit=crop" },
  { id: "AMB", name: "Amber", layer: "Base", desc: "Ngọt ngào, sâu lắng, bí ẩn", img: "https://images.unsplash.com/photo-1615485925694-a03977997cb9?q=80&w=2670&auto=format&fit=crop" },
  { id: "VET", name: "Vetiver", layer: "Base", desc: "Hương đất, rễ cây nam tính", img: "https://images.unsplash.com/photo-1558234390-302df794b294?q=80&w=2574&auto=format&fit=crop" },
  { id: "VNL", name: "Vanilla", layer: "Base", desc: "Ngọt ngào, ấm cúng, gợi cảm", img: "https://images.unsplash.com/photo-1600355412039-467f40f2b311?q=80&w=2672&auto=format&fit=crop" },
  { id: "JAS", name: "Jasmine", layer: "Mid", desc: "Hương hoa trắng nồng nàn, sang trọng", img: "https://images.unsplash.com/photo-1621961676676-4b963690623a?q=80&w=2574&auto=format&fit=crop" },
  { id: "BPP", name: "Black Pepper", layer: "Mid", desc: "Cay nồng, kích thích khứu giác", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop" },
  { id: "PAT", name: "Patchouli", layer: "Base", desc: "Hương đất ẩm, gỗ mục đặc trưng", img: "https://images.unsplash.com/photo-1627916972061-649033320c29?q=80&w=2574&auto=format&fit=crop" },
  { id: "LTH", name: "Leather", layer: "Base", desc: "Mạnh mẽ, trần trụi, cá tính", img: "https://images.unsplash.com/photo-1550525811-e5869dd03032?q=80&w=2670&auto=format&fit=crop" },
  { id: "CDW", name: "Cedarwood", layer: "Base", desc: "Gỗ khô, sắc sảo, bền bỉ", img: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=2674&auto=format&fit=crop" }
];

// --- SHOP DATA GENERATION ---

// 1. Generate Shop Items for Ingredients (16 Notes) with 5ml and 10ml variants
// Added images array and description for detailed view
const INGREDIENT_PRODUCTS = MASTER_NODES.map(node => ({
    id: `SHOP_${node.id}`,
    name: node.name, // English Name
    sub: `Raw Material • ${node.layer} Note`,
    price: 0, // Placeholder, pricing controlled by variants
    img: node.img,
    // Add 3 images (using the same one for demo, but structure supports 3)
    images: [
        node.img,
        "https://images.unsplash.com/photo-1595429035839-c99c298ffdde?q=80&w=1000&auto=format&fit=crop", // Generic ingredient shot
        "https://images.unsplash.com/photo-1615986201152-7689a4c08363?q=80&w=1000&auto=format&fit=crop"  // Generic bottle shot
    ],
    description: `Tinh dầu ${node.name} nguyên chất được chiết xuất từ vùng Grasse, Pháp. Đây là nốt hương ${node.layer} quan trọng, mang lại cảm giác ${node.desc.toLowerCase()}. Độ lưu hương cao và độ tinh khiết đạt chuẩn Perfumery.`,
    category: 'ingredients',
    variants: [
        { size: '5ml', price: 185000 },
        { size: '10ml', price: 350000 }
    ]
}));

// 2. Define Specific Tools & Supplies
const OTHER_PRODUCTS = [
    // Tools
    { 
        id: 'TOOL_PIPETTE', 
        name: 'Glass Pipette', 
        sub: 'Dụng cụ • Thủy tinh', 
        price: 15000, 
        img: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2680&auto=format&fit=crop', 
        images: [
            'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2680&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2670&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2670&auto=format&fit=crop'
        ],
        description: 'Pipette thủy tinh cao cấp dài 15cm, giúp lấy tinh dầu chính xác đến từng giọt. Dễ dàng vệ sinh và tái sử dụng, không bám mùi như nhựa.',
        category: 'tools' 
    },
    { 
        id: 'TOOL_STRIPS', 
        name: 'Scent Strips (Pack 50)', 
        sub: 'Dụng cụ • Que thử mùi', 
        price: 45000, 
        img: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=2670&auto=format&fit=crop', 
        images: [
            'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=2670&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1595429035839-c99c298ffdde?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1556228720-19de75224e4d?q=80&w=1000&auto=format&fit=crop'
        ],
        description: 'Giấy thử mùi (Mouillette) chuyên dụng của ngành nước hoa. Độ thấm hút tiêu chuẩn giúp hiển thị chính xác các tầng hương Top, Mid, Base theo thời gian.',
        category: 'tools' 
    },
    { 
        id: 'TOOL_BEAKER', 
        name: 'Glass Beaker', 
        sub: 'Dụng cụ • Cốc đong chịu nhiệt', 
        price: 0, 
        img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2670&auto=format&fit=crop', 
        images: [
            'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2670&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2525&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2680&auto=format&fit=crop'
        ],
        description: 'Cốc đong thủy tinh Borosilicate chịu nhiệt, vạch chia mililit chính xác. Miệng rót thiết kế chống tràn, lý tưởng cho việc pha chế dung tích lớn.',
        category: 'tools',
        variants: [
            { size: '50ml', price: 65000 },
            { size: '100ml', price: 85000 }
        ]
    },

    // Bottles
    { 
        id: 'BOT_CRYSTAL_10', 
        name: 'Crystal Flacon 10ml', 
        sub: 'Chai lọ • Pha lê cao cấp', 
        price: 150000, 
        img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2504&auto=format&fit=crop', 
        images: [
            'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2504&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1615986201152-7689a4c08363?q=80&w=2670&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1592301933923-263223049b43?q=80&w=2669&auto=format&fit=crop'
        ],
        description: 'Chai nước hoa 10ml bằng thủy tinh pha lê dày dặn, độ trong suốt hoàn hảo. Đầu xịt phun sương mịn (mist spray) giúp tỏa hương đều. Thiết kế vuông vức nam tính và sang trọng.',
        category: 'bottles' 
    },

    // Solvents
    { 
        id: 'SOL_ALCOHOL_330', 
        name: 'Perfumer\'s Alcohol 330ml', 
        sub: 'Dung môi • Cồn nước hoa 96°', 
        price: 250000, 
        img: 'https://images.unsplash.com/photo-1605637217112-9c968c925624?q=80&w=2670&auto=format&fit=crop', 
        images: [
            'https://images.unsplash.com/photo-1605637217112-9c968c925624?q=80&w=2670&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2670&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop'
        ],
        description: 'Cồn thực phẩm 96 độ chuyên dụng cho nước hoa, đã được khử mùi hắc (deodorized). Đảm bảo an toàn cho da và không làm biến đổi mùi hương của tinh dầu.',
        category: 'solvents'
    },
    { 
        id: 'SOL_FIXATIVE_100', 
        name: 'Scent Fixative 100ml', 
        sub: 'Dung môi • Chất lưu hương', 
        price: 350000, 
        img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop', 
        images: [
            'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=2574&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1605637217112-9c968c925624?q=80&w=2670&auto=format&fit=crop'
        ],
        description: 'Dung môi định hương chuyên nghiệp (Glucam P-20 / Iso E Super blend). Giúp neo giữ các phân tử hương trên da lâu hơn, tăng độ bám tỏa và làm tròn mùi hương.',
        category: 'solvents'
    }
];

// Combine all for default shop data
const DEFAULT_SHOP_DATA = [...INGREDIENT_PRODUCTS, ...OTHER_PRODUCTS];

const DEFAULT_SHOWCASE = [
    {
        id: 'SC_1',
        name: 'The Alchemist Kit',
        sub: 'Bộ Khởi Đầu',
        price: '1.299.000đ',
        img: 'https://images.unsplash.com/photo-1556228720-19de75224e4d?q=80&w=2670&auto=format&fit=crop'
    },
    {
        id: 'SC_2',
        name: 'Rose de Mai Absolute',
        sub: 'Tinh Chất Hoa Hồng',
        price: '850.000đ',
        img: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=2670&auto=format&fit=crop'
    },
    {
        id: 'SC_3',
        name: 'Santal Mysore',
        sub: 'Gỗ Đàn Hương Ấn Độ',
        price: '1.500.000đ',
        img: 'https://images.unsplash.com/photo-1615485500704-8e99099928b3?q=80&w=2670&auto=format&fit=crop'
    },
    {
        id: 'SC_4',
        name: 'Crystal Flacon 50ml',
        sub: 'Chai Pha Lê Thủ Công',
        price: '450.000đ',
        img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2504&auto=format&fit=crop'
    }
];

const DEFAULT_SITE_CONTENT = [
    { id: 'hero_bg', name: 'Trang Chủ: Ảnh Nền Lớn (Hero)', img: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2574&auto=format&fit=crop' },
    { id: 'modal_philosophy', name: 'Modal: Ảnh Triết Lý', img: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2574&auto=format&fit=crop' },
    { id: 'modal_atelier', name: 'Modal: Ảnh Xưởng Chế Tác', img: 'https://images.unsplash.com/photo-1519669556878-63bd08b1312b?q=80&w=2670&auto=format&fit=crop' },
    { id: 'modal_services', name: 'Modal: Ảnh Dịch Vụ', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=2670&auto=format&fit=crop' },
    { id: 'modal_bespoke', name: 'Modal: Ảnh Bespoke (May đo)', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=2670&auto=format&fit=crop' },
    { id: 'modal_branding', name: 'Modal: Ảnh Branding', img: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2500&auto=format&fit=crop' },
    { id: 'modal_masterclass', name: 'Modal: Ảnh Masterclass', img: 'https://images.unsplash.com/photo-1532452119098-a3650b3c46d3?q=80&w=2670&auto=format&fit=crop' },
    { id: 'modal_booking', name: 'Modal: Ảnh Đặt Lịch', img: 'https://images.unsplash.com/photo-1485230946075-1a20d18f6996?q=80&w=2670&auto=format&fit=crop' },
    { id: 'modal_shop', name: 'Modal: Ảnh Cửa Hàng', img: 'https://images.unsplash.com/photo-1592301933923-263223049b43?q=80&w=2669&auto=format&fit=crop' },
    { id: 'modal_shipping', name: 'Modal: Ảnh Giao Hàng', img: 'https://images.unsplash.com/photo-1566576912902-1921857cb740?q=80&w=2670&auto=format&fit=crop' },
    { id: 'modal_terms', name: 'Modal: Ảnh Điều Khoản', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2670&auto=format&fit=crop' },
    { id: 'modal_privacy', name: 'Modal: Ảnh Bảo Mật', img: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=2670&auto=format&fit=crop' },
    { id: 'vp_library_bg', name: 'Trang Chủ: Ảnh Thư Viện (Value Prop)', img: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2574&auto=format&fit=crop' },
    { id: 'philosophy_section_bg', name: 'Trang Chủ: Ảnh Nền Triết Lý', img: 'https://images.unsplash.com/photo-1595429035839-c99c298ffdde?q=80&w=1964&auto=format&fit=crop' },
    { id: 'atelier_1', name: 'Trang Chủ: Ảnh Atelier (Lưới)', img: 'https://images.unsplash.com/photo-1616092787680-369e0b230238' },
    { id: 'asset_bottle_compare', name: 'Sản Phẩm: Ảnh Chai Nước Hoa (Tính năng So Sánh Size)', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2504&auto=format&fit=crop' },
];

const DEFAULT_SITE_TEXT = [
    { id: 'brand_intro', content: 'Khởi nguồn từ một xưởng điều chế nhỏ tại Grasse vào năm 1809, Éclat Royal đã phục vụ giới quý tộc châu Âu qua ba thế kỷ. Ngày nay, chúng tôi kết hợp kho lưu trữ công thức cổ đại với khoa học dữ liệu hiện đại để tạo ra những mùi hương độc bản vượt thời gian.' },
    { id: 'hero_title', content: 'Nghệ Thuật <br/> <span class="italic text-gray-300 font-light">Điêu Khắc</span> Ký Ức' },
    { id: 'philosophy_title', content: 'Khi Giả Kim Thuật Gặp Dữ Liệu Số' },
    { id: 'philosophy_desc_1', content: 'THẾ GIỚI NƯỚC HOA TRUYỀN THỐNG DỰA VÀO TRỰC GIÁC CỦA NGHỆ NHÂN. TẠI ÉCLAT ROYAL, CHÚNG TÔI TÔN TRỌNG DI SẢN 1809 ĐÓ NHƯNG NÂNG TẦM NÓ BẰNG SỰ CHÍNH XÁC TUYỆT ĐỐI CỦA KHOA HỌC.' },
    { id: 'philosophy_desc_2', content: 'MỖI CÔNG THỨC ĐƯỢC XÂY DỰNG KHÔNG CHỈ DỰA TRÊN VIỆC "NGỬI THẤY THƠM", MÀ DỰA TRÊN SỰ PHÂN TÍCH TỈ MỈ VỀ ĐỘ BAY HƠI, TƯƠNG TÁC DA VÀ KÝ ỨC KHỨU GIÁC.' },
    { id: 'atelier_title', content: 'XƯỞNG CHẾ TÁC' },
    { id: 'atelier_desc', content: 'Nơi những nguyên liệu quý hiếm nhất thế giới được tinh tuyển và phối trộn thủ công theo quy trình từ thế kỷ 19. Mỗi giọt tinh dầu đều chứa đựng câu chuyện của vùng đất Grasse.' },
    { id: 'contact_address', content: '101 Đ. Tôn Dật Tiên, P. Tân Mỹ, Q.7, TP.HCM' },
    { id: 'contact_phone', content: '+84 899 660 847' },
    { id: 'contact_email', content: 'eclatroyal1809@gmail.com' },
    { id: 'contact_facebook', content: 'https://www.facebook.com/eclatroyal1809' },
    { id: 'vp_title', content: 'Sở Hữu <span class="italic text-gray-400 font-light">Kho Tàng</span> <br/> Vô Hạn.' },
    { id: 'vp_subtitle', content: 'Một cuộc cách mạng trong cách bạn trải nghiệm nước hoa xa xỉ.' },
    { id: 'vp_economics_desc', content: 'Thay vì chi <strong>$300</strong> cho một chai nước hoa cố định, bạn sở hữu quyền năng tạo ra vô vàn mùi hương với chi phí chỉ bằng một bữa tối.' },
    { id: 'vp_price_compare', content: '~7.000.000đ' },
    { id: 'vp_price_eclat', content: 'từ 299.000đ' },
    { id: 'vp_library_title', content: '170+ Công Thức <br/> <span class="text-gray-400 font-light italic">Độc Quyền.</span>' },
    { id: 'vp_library_desc', content: 'Từ những hương Niche hiếm có (Le Labo, Creed) đến những chai Designer kinh điển. Hơn 160+ nước hoa cá nhân hoá cho mỗi khách hàng.' },
    { id: 'modal_philosophy_body', content: 'ĐƯỢC THÀNH LẬP VÀO NĂM <strong class="text-black border-b border-black">1809</strong>, ÉCLAT ROYAL ĐÃ GÌN GIỮ NGHỆ THUẬT NƯỚC HOA THỦ CÔNG QUA HƠN HAI THẾ KỶ. ĐỐI VỚI CHÚNG TÔI, MÙI HƯƠNG LÀ DI SẢN SỐNG - MỘT SỢI DÂY LIÊN KẾT VÔ HÌNH GIỮA QUÁ KHỨ VÀ HIỆN TẠI.' },
    { id: 'modal_atelier_body', content: 'ẨN MÌNH TẠI QUẬN GRASSE LỊCH SỬ, ATELIER CỦA CHÚNG TÔI VẪN GIỮ NGUYÊN NHỮNG NỒI CHƯNG CẤT BẰNG ĐỒNG TỪ THỜI NAPOLÉON. TỪNG CÁNH HOA HỒNG THÁNG 5 ĐƯỢC HÁI BẰNG TAY VÀO SÁNG SỚM TINH MƠ.' },
    { id: 'modal_services_quote', content: '"Tại Éclat Royal, chúng tôi không chỉ cung cấp dịch vụ, chúng tôi cử hành những nghi thức mùi hương (Scent Rituals) dành riêng cho giới thượng lưu."' },
    { id: 'modal_shipping_body', content: `<div><h4 class="font-bold text-black uppercase tracking-wider mb-2">1. Thời gian giao hàng</h4><ul class="list-disc pl-5 space-y-1 text-gray-600"><li><strong>Nội thành TP.HCM:</strong> 1-2 ngày làm việc.</li><li><strong>Các tỉnh thành khác:</strong> 2-4 ngày làm việc.</li><li>Hỏa tốc (theo yêu cầu): Nhận trong 4 giờ.</li></ul><br/><h4 class="font-bold text-black uppercase tracking-wider mb-2">2. Phí vận chuyển</h4><p class="text-gray-600">Đồng giá <strong>25.000đ</strong> nội thành và <strong>40.000đ</strong> ngoại thành. Miễn phí vận chuyển cho đơn hàng từ <strong>2.000.000đ</strong>.</p></div>` },
    { id: 'modal_terms_body', content: `<div><p class="mb-4">Chào mừng quý khách đến với Éclat Royal. Khi sử dụng dịch vụ, quý khách đồng ý với các điều khoản sau:</p><h4 class="font-bold text-black uppercase tracking-wider mb-2">1. Về Sản Phẩm</h4><p class="text-gray-600 mb-4">Tất cả nguyên liệu nước hoa đều được nhập khẩu chính ngạch từ Grasse, Pháp. Do tính chất tự nhiên, màu sắc có thể thay đổi nhẹ tùy lô sản xuất.</p><h4 class="font-bold text-black uppercase tracking-wider mb-2">2. Sở Hữu Trí Tuệ</h4><p class="text-gray-600">Mọi nội dung, hình ảnh và công thức trên website đều thuộc quyền sở hữu của Éclat Royal.</p></div>` },
    { id: 'modal_privacy_body', content: `<div><h4 class="font-bold text-black uppercase tracking-wider mb-2">Thu thập thông tin</h4><p class="text-gray-600 mb-4">Chúng tôi chỉ thu thập các thông tin cần thiết để xử lý đơn hàng: Họ tên, Số điện thoại, Địa chỉ giao hàng.</p><h4 class="font-bold text-black uppercase tracking-wider mb-2">Cam kết bảo mật</h4><p class="text-gray-600">Éclat Royal cam kết không chia sẻ thông tin khách hàng với bất kỳ bên thứ ba nào, ngoại trừ đơn vị vận chuyển.</p></div>` },
    { id: 'modal_bespoke_body', content: '<p class="text-lg font-light leading-relaxed">Trải nghiệm xa xỉ nhất trong thế giới Haute Parfumerie: Sở hữu một tác phẩm hương thơm độc bản (Signature Scent).</p><br/><p>Không đơn thuần là phối trộn, đây là hành trình <strong>tâm lý học khứu giác</strong>. Perfumer của chúng tôi sẽ lắng nghe câu chuyện, phân tích ký ức và sinh trắc học da để kiến tạo nên mùi hương phản chiếu linh hồn bạn.</p>' },
    { id: 'modal_branding_body', content: '<p class="text-lg font-light leading-relaxed">Trong kỷ nguyên trải nghiệm, <strong>Olfactory Logo</strong> (Logo Mùi Hương) là định danh mạnh mẽ nhất của một thương hiệu.</p><br/><p>Chúng tôi thiết kế kiến trúc hương thơm cho không gian khách sạn 5 sao, flagship store và sự kiện thượng lưu. Mỗi nốt hương đều được tính toán để kích hoạt cảm xúc tích cực và neo giữ ký ức thương hiệu trong tâm trí khách hàng.</p>' },
    { id: 'modal_masterclass_body', content: '<p class="text-lg font-light leading-relaxed">Bước vào thế giới bí ẩn của các "Le Nez" (Cái mũi). Workshop chuyên sâu giúp bạn thấu hiểu ngôn ngữ của hương liệu.</p><br/><p>Dưới sự hướng dẫn của Master Perfumer, bạn sẽ được tiếp cận <strong>Savoir-faire</strong> (bí quyết nghề) hàng thế kỷ, từ việc ngửi phân tầng (olfactory pyramid) đến kỹ thuật phối trộn (blending technique) chuẩn Grasse.</p>' }
];

const DEFAULT_SUBSCRIPTIONS = [
    {
        id: 'SUB_WEEKLY',
        name: 'L\'Initiation (1 Tuần)',
        sub: 'Khám phá nhanh • 8 Mùi hương',
        price: 699000,
        bottleCount: 8,
        defaultOils: ['BRG', 'LMN', 'ROS', 'JAS', 'WMK', 'SDW', 'AMB', 'VNL'],
        allowCustomization: true,
        digital_features: ['Truy cập cơ bản 1 tuần', 'Lưu trữ 3 công thức'],
        physical_gift: [
            '8 chai tinh chất 10ml (Tùy chọn)', 
            '1 chai cồn nước hoa 50ml',
            '1 chai pha lê 10ml cao cấp (In UV tên riêng)',
            'Bộ dụng cụ: 5 Pipette, 10 Que thử mùi'
        ],
        badge: 'Newcomer',
        color: '#ffffff',
        recommended: false
    },
    {
        id: 'SUB_MONTHLY',
        name: 'L\'Artisan (1 Tháng)',
        sub: 'Trải nghiệm sâu • 12 Mùi hương',
        price: 1199000,
        bottleCount: 12,
        defaultOils: ['BRG', 'GTE', 'LMN', 'ROS', 'PEO', 'LAV', 'JAS', 'WMK', 'SDW', 'AMB', 'VET', 'CDW'],
        allowCustomization: true,
        digital_features: ['Truy cập đầy đủ 1 tháng', 'AI Phân tích mùi hương', 'Lưu trữ 20 công thức'],
        physical_gift: [
            '12 chai tinh chất 10ml (Tùy chọn)', 
            '2 chai cồn nước hoa 100ml', 
            '1 chai dung môi ủ hương 10ml (Fixative)', 
            '2 chai pha lê 10ml cao cấp (In UV tên riêng)',
            'Bộ dụng cụ Pro: 10 Pipette, 20 Que thử, Cốc đong'
        ],
        badge: 'Best Value',
        color: '#d4af37',
        recommended: true
    },
    {
        id: 'SUB_YEARLY',
        name: 'Le Maître (1 Năm)',
        sub: 'Đẳng cấp chuyên gia • 16 Mùi hương',
        price: 1599000,
        bottleCount: 16,
        defaultOils: ['BRG', 'GTE', 'ROS', 'PEO', 'LMN', 'LAV', 'WMK', 'SDW', 'AMB', 'VET', 'VNL', 'JAS', 'BPP', 'PAT', 'LTH', 'CDW'],
        allowCustomization: true,
        digital_features: ['Truy cập Vĩnh viễn 1 năm', 'Tư vấn 1:1 Expert', 'Workshop miễn phí'],
        physical_gift: [
            'Full set 16 chai tinh chất 10ml', 
            '5 chai cồn nước hoa 100ml', 
            '2 chai dung môi ủ hương 10ml (Fixative)', 
            '5 chai pha lê 10ml cao cấp (In UV tên riêng)',
            'Bộ Master: Cân tiểu ly, Cốc Beaker, Pipette thủy tinh',
            'Chứng nhận Perfumer'
        ],
        badge: 'Premium',
        color: '#000000',
        recommended: false
    }
];

const DEFAULT_RENEWALS = [
    { id: 'REN_1M', name: '1 Tháng', price: 99000, period: '1 Month' },
    { id: 'REN_3M', name: '3 Tháng', price: 249000, period: '3 Months' },
    { id: 'REN_1Y', name: '1 Năm', price: 799000, period: '1 Year' }
];

// --- GETTERS & SETTERS WITH DEEP CHECKS ---

export const getShowcaseData = () => {
    try {
        const stored = localStorage.getItem('cms_showcase');
        let data = stored ? JSON.parse(stored) : DEFAULT_SHOWCASE;
        if (!Array.isArray(data) || data.length === 0) return DEFAULT_SHOWCASE;
        return data;
    } catch (e) { return DEFAULT_SHOWCASE; }
};

export const saveShowcaseData = (data: any[]) => {
    localStorage.setItem('cms_showcase', JSON.stringify(data));
    notifyUpdate();
};

export const getShopData = () => {
    try {
        const stored = localStorage.getItem('cms_shop');
        let data = stored ? JSON.parse(stored) : DEFAULT_SHOP_DATA;
        if (!Array.isArray(data) || data.length === 0) return DEFAULT_SHOP_DATA;

        // Data Migration: Ensure new fields exist on stored data
        if(data.length > 0) {
            const hasNewFields = 'images' in data[0] && 'description' in data[0];
            if(!hasNewFields) {
                // Merge with default data to get new fields if they are missing
                data = data.map((item: any) => {
                    const defaultItem = DEFAULT_SHOP_DATA.find(d => d.id === item.id);
                    return {
                        ...item,
                        images: item.images || (defaultItem ? defaultItem.images : [item.img]),
                        description: item.description || (defaultItem ? defaultItem.description : "Đang cập nhật mô tả.")
                    };
                });
            }
        }
        return data;
    } catch (e) { return DEFAULT_SHOP_DATA; }
};

export const saveShopData = (data: any[]) => {
    localStorage.setItem('cms_shop', JSON.stringify(data));
    notifyUpdate();
};

export const getSiteContent = () => {
    try {
        const stored = localStorage.getItem('cms_site_content');
        let content = stored ? JSON.parse(stored) : DEFAULT_SITE_CONTENT;
        if (!Array.isArray(content) || content.length === 0) return DEFAULT_SITE_CONTENT;

        if (stored) {
            // Check if our new asset exists in stored content, if not merge it
            const hasNewAsset = content.some((item: any) => item.id === 'asset_bottle_compare');
            if (!hasNewAsset) {
                const newAssets = DEFAULT_SITE_CONTENT.filter(def => !content.some((c: any) => c.id === def.id));
                content = [...content, ...newAssets];
            }
            
            content = content.map((item: any) => {
                const defaultItem = DEFAULT_SITE_CONTENT.find(d => d.id === item.id);
                if (defaultItem && !item.name) {
                    return { ...item, name: defaultItem.name };
                }
                return item;
            });
        }
        return content;
    } catch (e) { return DEFAULT_SITE_CONTENT; }
};

export const saveSiteContent = (data: any[]) => {
    localStorage.setItem('cms_site_content', JSON.stringify(data));
    notifyUpdate();
};

export const getSiteText = () => {
    try {
        const stored = localStorage.getItem('cms_text');
        let data = stored ? JSON.parse(stored) : DEFAULT_SITE_TEXT;
        if (!Array.isArray(data) || data.length === 0) return DEFAULT_SITE_TEXT;
        return data;
    } catch (e) { return DEFAULT_SITE_TEXT; }
};

export const saveSiteText = (data: any[]) => {
    localStorage.setItem('cms_text', JSON.stringify(data));
    notifyUpdate();
};

export const getSubscriptions = () => {
    try {
        const stored = localStorage.getItem('cms_subscriptions');
        let data = stored ? JSON.parse(stored) : DEFAULT_SUBSCRIPTIONS;
        if (!Array.isArray(data) || data.length === 0) return DEFAULT_SUBSCRIPTIONS;
        return data;
    } catch (e) { return DEFAULT_SUBSCRIPTIONS; }
};

export const saveSubscriptions = (data: any[]) => {
    localStorage.setItem('cms_subscriptions', JSON.stringify(data));
    notifyUpdate();
};

export const getRenewals = () => {
    try {
        const stored = localStorage.getItem('cms_renewals');
        let data = stored ? JSON.parse(stored) : DEFAULT_RENEWALS;
        if (!Array.isArray(data) || data.length === 0) return DEFAULT_RENEWALS;
        return data;
    } catch (e) { return DEFAULT_RENEWALS; }
};

export const saveRenewals = (data: any[]) => {
    localStorage.setItem('cms_renewals', JSON.stringify(data));
    notifyUpdate();
};
