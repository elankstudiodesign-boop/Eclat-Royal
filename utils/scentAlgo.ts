
import { NodeData, Ingredient } from '../types';

// --- DATA: REAL FAMOUS PERFUMES ---
// Mapped to available nodes: 
// TOP: BRG, GTE, LMN
// MID: ROS, PEO, LAV, JAS, BPP
// BASE: WMK, SDW, AMB, VET, VNL, PAT, LTH, CDW

export const FAMOUS_PERFUMES = [
  // --- LE LABO ---
  { name: "Le Labo Rose 31", notes: ["ROS", "BPP", "VET", "CDW", "WMK", "AMB"], description: "Hoa hồng Grasse quyến rũ pha lẫn gỗ tuyết tùng và gia vị cay nồng." },
  { name: "Le Labo Santal 33", notes: ["SDW", "CDW", "LTH", "VET", "AMB", "WMK"], description: "Hương gỗ đàn hương và da thuộc, biểu tượng của sự tự do miền viễn Tây." },
  { name: "Le Labo Thé Noir 29", notes: ["BRG", "BPP", "ROS", "CDW", "VET", "WMK"], description: "Hương trà đen sâu lắng, kết hợp với gỗ và xạ hương." },
  { name: "Le Labo Another 13", notes: ["WMK", "AMB", "JAS", "PEO"], description: "Hương da thịt (skin scent) gây nghiện từ Ambroxan và xạ hương." },
  { name: "Le Labo Bergamote 22", notes: ["BRG", "VET", "CDW", "WMK", "AMB"], description: "Sự bùng nổ tươi mát của cam Bergamot, hổ phách và gỗ." },
  { name: "Le Labo Lys 41", notes: ["JAS", "VNL", "WMK", "CDW"], description: "Hương hoa ly và hoa nhài trắng muốt, kem sữa vani ngọt ngào." },
  { name: "Le Labo Vetiver 46", notes: ["VET", "BPP", "CDW", "AMB"], description: "Hương cỏ hương bài nam tính nhất, khô và khói." },
  { name: "Le Labo Patchouli 24", notes: ["PAT", "LTH", "VNL"], description: "Hương khói da thuộc và gỗ bu-lô, dịu lại bởi vani." },

  // --- MAISON FRANCIS KURKDJIAN (MFK) ---
  { name: "MFK Baccarat Rouge 540", notes: ["JAS", "AMB", "CDW"], description: "Sự kết hợp ngọt ngào, sang trọng của hoa nhài, nghệ tây, hổ phách và gỗ." },
  { name: "MFK Grand Soir", notes: ["AMB", "VNL", "LTH"], description: "Đêm tiệc lộng lẫy Paris với hổ phách và vani ấm áp." },
  { name: "MFK Oud Satin Mood", notes: ["ROS", "VNL", "AMB", "PAT"], description: "Hương trầm hương mượt mà như lụa satin, bao phủ bởi hoa hồng." },
  { name: "MFK À La Rose", notes: ["ROS", "BRG", "PEO", "WMK", "CDW"], description: "Bó hoa hồng 250 bông rạng rỡ và thanh lịch." },
  { name: "MFK Gentle Fluidity Gold", notes: ["VNL", "AMB", "WMK", "BPP"], description: "Sự mềm mại, bao bọc của vani và xạ hương." },
  { name: "MFK Gentle Fluidity Silver", notes: ["BPP", "WMK", "AMB", "CDW"], description: "Phiên bản lạnh, sắc sảo với gỗ và gia vị." },
  { name: "MFK L'Homme À La Rose", notes: ["ROS", "GTE", "AMB", "CDW"], description: "Hoa hồng dành cho nam giới, tươi mát và gỗ." },

  // --- BY KILIAN ---
  { name: "Kilian Good Girl Gone Bad", notes: ["JAS", "ROS", "AMB", "CDW"], description: "Hương hoa trắng ngây thơ nhưng đầy cám dỗ." },
  { name: "Kilian Black Phantom", notes: ["SDW", "VNL", "AMB", "CDW"], description: "Hương rượu rum, cà phê và sô cô la đen bí ẩn (MEMENTO MORI)." },
  { name: "Kilian Angels' Share", notes: ["SDW", "VNL", "AMB", "CDW"], description: "Hương rượu Cognac ủ sồi, quế và praline ấm áp." },
  { name: "Kilian Love, Don't Be Shy", notes: ["ROS", "JAS", "VNL", "WMK"], description: "Kẹo dẻo đường marshmallow ngọt ngào và hoa cam." },
  { name: "Kilian Straight to Heaven", notes: ["CDW", "PAT", "AMB", "WMK", "VNL"], description: "Rượu Rum trắng và gỗ tuyết tùng." },

  // --- CREED ---
  { name: "Creed Aventus", notes: ["BRG", "WMK", "PAT", "JAS", "AMB", "VNL"], description: "Hương dứa khói, gỗ bu-lô nam tính và quyền lực (The King)." },
  { name: "Creed Silver Mountain Water", notes: ["BRG", "GTE", "SDW", "WMK"], description: "Dòng suối mát lạnh chảy trên đỉnh núi tuyết." },
  { name: "Creed Green Irish Tweed", notes: ["LMN", "VET", "AMB", "SDW"], description: "Cổ điển, sang trọng như một quý ông Anh quốc đi dạo trên đồng cỏ." },
  { name: "Creed Millésime Impérial", notes: ["LMN", "BRG", "WMK", "AMB"], description: "Hương biển mặn và trái cây hoàng gia dát vàng." },
  { name: "Creed Virgin Island Water", notes: ["LMN", "BRG", "JAS", "WMK"], description: "Dừa, chanh và rượu rum vùng nhiệt đới." },

  // --- DIPTYQUE ---
  { name: "Diptyque Tam Dao", notes: ["SDW", "CDW", "WMK", "AMB"], description: "Ký ức về rừng gỗ đàn hương linh thiêng vùng Đông Dương (Việt Nam)." },
  { name: "Diptyque Do Son", notes: ["JAS", "ROS", "AMB"], description: "Gió biển Đồ Sơn mang hương hoa huệ trắng tinh khôi." },
  { name: "Diptyque Philosykos", notes: ["CDW", "GTE", "WMK"], description: "Hương quả sung, lá sung và gỗ xanh mát tự nhiên." },
  { name: "Diptyque Eau Duelle", notes: ["VNL", "BPP", "AMB", "GTE"], description: "Vani bourbon pha trộn gia vị cay nhẹ và trà đen." },
  { name: "Diptyque Vetyverio", notes: ["VET", "GTE", "ROS", "CDW"], description: "Cỏ hương bài hòa quyện hoa hồng." },

  // --- BYREDO ---
  { name: "Byredo Gypsy Water", notes: ["LMN", "BPP", "CDW", "VNL", "AMB", "SDW"], description: "Hương gỗ thơm nhẹ nhàng của phong cách du mục Romani." },
  { name: "Byredo Bal d'Afrique", notes: ["BRG", "LMN", "JAS", "WMK", "VET", "CDW", "AMB"], description: "Sự ấm áp, ngọt ngào và phức hợp của văn hóa nghệ thuật Phi Châu." },
  { name: "Byredo Blanche", notes: ["ROS", "PEO", "WMK", "SDW"], description: "Sự tinh khiết, sạch sẽ của màu trắng và vải lanh." },
  { name: "Byredo Mojave Ghost", notes: ["SDW", "AMB", "WMK", "CDW"], description: "Vẻ đẹp ma mị của loài hoa sa mạc vùng Mojave." },
  { name: "Byredo Rose of No Man's Land", notes: ["ROS", "BPP", "AMB"], description: "Hoa hồng Thổ Nhĩ Kỳ giữa vùng đất hoang vu." },

  // --- TOM FORD ---
  { name: "Tom Ford Tobacco Vanille", notes: ["VNL", "AMB", "BPP"], description: "Hương thuốc lá và vani sang trọng, ấm áp như một quý ông." },
  { name: "Tom Ford Oud Wood", notes: ["SDW", "VET", "VNL", "AMB", "BPP"], description: "Hương gỗ trầm hương quý hiếm, gỗ đàn hương và gia vị." },
  { name: "Tom Ford Neroli Portofino", notes: ["BRG", "LMN", "JAS", "AMB"], description: "Làn nước xanh mát và hoa cam của vùng biển Ý." },
  { name: "Tom Ford Tuscan Leather", notes: ["LTH", "JAS", "AMB", "SDW"], description: "Hương da thuộc trần trụi, mâm xôi và nghệ tây." },
  { name: "Tom Ford Lost Cherry", notes: ["ROS", "JAS", "SDW", "VET"], description: "Vị ngọt say đắm của cherry đen, hạnh nhân và rượu." },
  { name: "Tom Ford White Suede", notes: ["LTH", "WMK", "ROS", "GTE"], description: "Da lộn trắng mềm mại, xạ hương và trà." },
  { name: "Tom Ford Fabulous", notes: ["LTH", "LAV", "VNL", "AMB"], description: "Hạnh nhân đắng, da thuộc và sự táo bạo." },

  // --- JO MALONE ---
  { name: "Jo Malone Wood Sage & Sea Salt", notes: ["AMB", "GTE"], description: "Hương biển mặn mòi, khoáng chất và xô thơm mộc mạc." },
  { name: "Jo Malone English Pear & Freesia", notes: ["ROS", "WMK", "PAT", "AMB"], description: "Hương trái lê chín mọng và hoa lan nam phi trắng." },
  { name: "Jo Malone Peony & Blush Suede", notes: ["PEO", "ROS", "JAS", "LTH"], description: "Hoa mẫu đơn nở rộ và táo đỏ trên nền da lộn." },
  { name: "Jo Malone Lime Basil & Mandarin", notes: ["LMN", "BRG", "VET"], description: "Hương cam chanh và húng quế hiện đại." },

  // --- CHANEL ---
  { name: "Chanel Coco Mademoiselle", notes: ["BRG", "LMN", "ROS", "JAS", "PAT", "WMK", "VNL", "VET"], description: "Hương hoa cỏ phương Đông hiện đại, tươi mát và gợi cảm." },
  { name: "Chanel Bleu de Chanel", notes: ["LMN", "JAS", "SDW", "PAT", "VET", "CDW", "WMK", "AMB"], description: "Hương gỗ thơm nam tính, tự do và phóng khoáng." },
  { name: "Chanel No.5", notes: ["JAS", "ROS", "VNL", "SDW", "VET"], description: "Huyền thoại của sự nữ tính vĩnh cửu với Aldehydes (mô phỏng)." },
  { name: "Chanel Chance Eau Tendre", notes: ["JAS", "ROS", "WMK", "LMN"], description: "Sự dịu dàng, lãng mạn và đầy chất thơ của hoa và quả." },
  { name: "Chanel Allure Homme Sport", notes: ["LMN", "BRG", "WMK", "AMB", "VET"], description: "Hương cam chanh, nước và xạ hương năng động." },

  // --- DIOR ---
  { name: "Dior Sauvage", notes: ["BRG", "BPP", "PAT", "AMB", "CDW", "VET"], description: "Sự tươi mát tột độ của cam Bergamot gặp gỡ sự sang trọng của Ambroxan." },
  { name: "Dior J'adore", notes: ["JAS", "ROS", "PEO", "WMK"], description: "Bó hoa lan tây, hoa hồng và hoa nhài rực rỡ như vàng lỏng." },
  { name: "Miss Dior Blooming Bouquet", notes: ["ROS", "PEO", "WMK", "BRG"], description: "Hương hoa mẫu đơn và hoa hồng nhẹ nhàng, tiểu thư." },
  { name: "Dior Homme Intense", notes: ["LAV", "PEO", "VET", "CDW"], description: "Hương diên vĩ (Iris) phấn gỗ sang trọng và quyến rũ." },
  { name: "Dior Hypnotic Poison", notes: ["VNL", "JAS", "SDW", "AMB"], description: "Hạnh nhân, vani và sự quyến rũ chết người." },

  // --- YSL ---
  { name: "YSL Black Opium", notes: ["JAS", "VNL", "PAT", "CDW", "BPP"], description: "Cà phê đen, vani và hoa trắng gây nghiện cho cô gái hiện đại." },
  { name: "YSL Libre", notes: ["LAV", "JAS", "VNL", "WMK", "AMB"], description: "Sự tự do của hoa oải hương Pháp và hoa cam Morocco." },
  { name: "YSL Y Eau de Parfum", notes: ["BRG", "GTE", "VET", "CDW"], description: "Hương thơm nam tính, tươi mát của táo và xô thơm." },
  { name: "YSL La Nuit de L'Homme", notes: ["LAV", "BPP", "VET", "CDW"], description: "Bạch đậu khấu và gỗ tuyết tùng, ông vua của những buổi hẹn hò." },

  // --- GUCCI ---
  { name: "Gucci Bloom", notes: ["JAS", "ROS", "SDW"], description: "Khu vườn hoa trắng (Huệ, Nhài) tràn ngập sức sống." },
  { name: "Gucci Guilty", notes: ["LMN", "LAV", "PAT", "CDW"], description: "Hương hoa cỏ phương Đông khiêu khích và tội lỗi." },
  { name: "Gucci Flora Gorgeous Gardenia", notes: ["PEO", "JAS", "PAT", "BRG"], description: "Hoa dành dành, lê và đường nâu ngọt ngào." },

  // --- HERMÈS ---
  { name: "Hermès Terre d'Hermès", notes: ["BRG", "GTE", "VET", "CDW", "BPP", "PAT"], description: "Sự kết nối giữa đất, gỗ và bầu trời. Cam và đá lửa." },
  { name: "Twilly d’Hermès", notes: ["JAS", "SDW", "VNL"], description: "Sự táo bạo, trẻ trung và cay nồng của gừng và hoa huệ." },
  { name: "Un Jardin Sur Le Nil", notes: ["LMN", "GTE", "JAS", "WMK"], description: "Khu vườn xanh mát bên dòng sông Nile với xoài xanh và sen." },
  { name: "H24", notes: ["GTE", "SDW", "ROS"], description: "Hương kim loại nóng, xô thơm và gỗ hồng sắc." },

  // --- MAISON MARGIELA REPLICA ---
  { name: "Replica Jazz Club", notes: ["LMN", "VET", "VNL", "BPP", "LTH"], description: "Không gian câu lạc bộ Jazz với rượu rum, thuốc lá và da thuộc." },
  { name: "Replica By the Fireplace", notes: ["VNL", "CDW", "BPP", "AMB"], description: "Cảm giác ấm cúng bên lò sưởi mùa đông, hạt dẻ nướng và gỗ." },
  { name: "Replica Lazy Sunday Morning", notes: ["ROS", "PEO", "WMK", "PAT"], description: "Cảm giác mềm mại của chăn ga mới giặt và ánh nắng." },
  { name: "Replica Beach Walk", notes: ["LMN", "BRG", "JAS", "WMK"], description: "Dạo bước trên bãi biển đầy nắng, dừa và hoa ngọc lan tây." },
  { name: "Replica Sailing Day", notes: ["ROS", "CDW", "AMB"], description: "Hương biển, Aldehydes và sự tươi mát vô tận." },

  // --- ROJA PARFUMS ---
  { name: "Roja Elysium", notes: ["LMN", "BRG", "VET", "CDW", "AMB", "LTH", "VNL"], description: "Thiên đường của hương cam chanh siêu phẩm và long diên hương." },
  { name: "Roja Enigma", notes: ["BPP", "JAS", "VNL", "PAT"], description: "Bí ẩn, sang trọng với thuốc lá, cognac và vani." },
  { name: "Roja Amber Aoud", notes: ["ROS", "AMB", "SDW", "CDW"], description: "Sự kết hợp xa xỉ bậc nhất của Trầm hương và Hoa hồng." },

  // --- XERJOFF ---
  { name: "Xerjoff Naxos", notes: ["LMN", "LAV", "JAS", "VNL"], description: "Hương mật ong, thuốc lá và cam chanh Sicily vương giả." },
  { name: "Xerjoff Erba Pura", notes: ["LMN", "BRG", "AMB", "WMK", "VNL"], description: "Giỏ trái cây tươi ngon miền Địa Trung Hải và xạ hương ấm áp." },
  { name: "Xerjoff Alexandria II", notes: ["LAV", "SDW", "CDW", "AMB", "VNL"], description: "Gỗ cẩm lai, oải hương và sự quyền lực của các Pharaoh." },

  // --- PARFUMS DE MARLY ---
  { name: "PdM Delina", notes: ["BRG", "ROS", "PEO", "VNL", "WMK", "CDW"], description: "Vẻ đẹp kiêu sa của hoa hồng Thổ Nhĩ Kỳ, vải thiều và đại hoàng." },
  { name: "PdM Layton", notes: ["BRG", "LAV", "JAS", "VNL", "BPP", "SDW"], description: "Sự quyến rũ táo bạo của táo, vani và gỗ." },
  { name: "PdM Herod", notes: ["BPP", "VNL", "CDW", "VET", "PAT"], description: "Hương thuốc lá ngọt ngào, quế và vani." },
  { name: "PdM Percival", notes: ["LMN", "BRG", "LAV", "JAS", "AMB"], description: "Hương thơm tươi mát, hiện đại và linh hoạt." },

  // --- VERSACE ---
  { name: "Versace Eros", notes: ["LMN", "GTE", "VNL", "CDW", "VET"], description: "Táo xanh, bạc hà và Vani. Vị thần tình yêu." },
  { name: "Versace Bright Crystal", notes: ["PEO", "ROS", "AMB", "WMK"], description: "Yuzu, lựu và mẫu đơn. Tươi sáng và nữ tính." },

  // --- ARMANI ---
  { name: "Acqua di Gio", notes: ["LMN", "BRG", "JAS", "WMK", "CDW", "PAT"], description: "Hương biển, gió và nước. Kinh điển mọi thời đại." },
  { name: "Armani Code", notes: ["LMN", "BRG", "LTH", "TAB", "VNL"], description: "Đậu Tonka, da thuộc và sự bí ẩn." }
];

export const getOlfactoryFamily = (nodes: NodeData[]): string => {
  const counts: Record<string, number> = {
    "Hương Gỗ (Woody)": 0,
    "Hương Hoa (Floral)": 0,
    "Hương Tươi Mát (Fresh)": 0,
    "Hương Phương Đông (Oriental)": 0
  };

  nodes.forEach(n => {
    if (["SDW", "CDW", "VET", "PAT", "LTH"].includes(n.id)) counts["Hương Gỗ (Woody)"]++;
    else if (["ROS", "JAS", "PEO", "LAV"].includes(n.id)) counts["Hương Hoa (Floral)"]++;
    else if (["BRG", "LMN", "GTE"].includes(n.id)) counts["Hương Tươi Mát (Fresh)"]++;
    else counts["Hương Phương Đông (Oriental)"]++;
  });

  return Object.entries(counts).reduce((a, b) => a[1] > b[1] ? a : b)[0];
};

export const generateScentDescription = (nodes: NodeData[]): string => {
  const tops = nodes.filter(n => n.layer === 'Top').map(n => n.name.toLowerCase());
  const mids = nodes.filter(n => n.layer === 'Mid').map(n => n.name.toLowerCase());
  const bases = nodes.filter(n => n.layer === 'Base').map(n => n.name.toLowerCase());

  let desc = "Một tác phẩm khứu giác đầy tinh tế. ";
  
  if (tops.length > 0) {
    desc += `Mở đầu bùng nổ với sự tươi mát của ${tops.join(" và ")}, đánh thức mọi giác quan. `;
  } else {
    desc += "Mở đầu trực diện và nồng nàn. ";
  }

  if (mids.length > 0) {
    desc += `Lớp hương giữa lan tỏa sự quyến rũ của ${mids.join(", ")}, tạo nên "trái tim" của mùi hương. `;
  }

  if (bases.length > 0) {
    desc += `Cuối cùng, lắng đọng lại trên da là sự ấm áp, sâu lắng của ${bases.join(" và ")}, để lại dư vị khó quên.`;
  }

  return desc;
};

export const getSimilarPerfumes = (nodes: NodeData[]) => {
  const inputIds = nodes.map(n => n.id);
  const inputSet = new Set(inputIds);
  
  // Advanced Scoring system:
  // - 1 point for exact note match
  // - Bonus point if >= 50% of the custom recipe's notes are present in the famous perfume
  const scored = FAMOUS_PERFUMES.map(perfume => {
    let matches = 0;
    perfume.notes.forEach(note => {
      if (inputSet.has(note)) matches += 1;
    });

    let score = matches;
    
    // Bonus for high similarity ratio
    if (inputIds.length > 0 && matches / inputIds.length >= 0.5) {
        score += 2;
    }

    return { ...perfume, score, matches };
  });

  // Sort by score descending, then by number of matches
  return scored
    .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return b.matches - a.matches;
    })
    .slice(0, 3) // Return top 3 recommendations
    .filter(p => p.score > 0);
};

export const getNodeColor = (id: string): string => {
    // Mapping IDs to colors for the chromatogram
    const colors: Record<string, string> = {
        BRG: "#dbe8a0", // Green/Yellow
        GTE: "#9bc472", // Green
        ROS: "#ffb7c5", // Pink
        PEO: "#f4c2c2", // Light Pink
        LMN: "#fff44f", // Yellow
        LAV: "#e6e6fa", // Purple
        WMK: "#f5f5f5", // White
        SDW: "#c2b280", // Sand
        AMB: "#ffbf00", // Amber
        VET: "#556b2f", // Olive
        VNL: "#f3e5ab", // Vanilla
        JAS: "#ffffff", // White
        BPP: "#4a4a4a", // Black/Grey
        PAT: "#3b2f2f", // Dark Brown
        LTH: "#8b4513", // Saddle Brown
        CDW: "#a0522d", // Sienna
    };
    return colors[id] || "#cccccc";
};
