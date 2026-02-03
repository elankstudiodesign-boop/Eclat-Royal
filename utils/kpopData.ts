
export interface KpopIdol {
    id: string;
    name: string;
    group: string;
    concept: 'GIRLCRUSH' | 'ELEGANT' | 'FRESH' | 'MOODY';
    notes: string[]; // IDs from MASTER_NODES
    image: string;
    quote: string;
    scentDesc: string;
}

export const KPOP_IDOLS: KpopIdol[] = [
    {
        id: 'idol_jennie',
        name: 'JENNIE',
        group: 'BLACKPINK',
        concept: 'GIRLCRUSH',
        notes: ['ROS', 'VNL', 'LTH', 'BPP'],
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop',
        quote: "I'm priceless.",
        scentDesc: "Sự kết hợp giữa Hoa Hồng đen quyến rũ và Da Thuộc mạnh mẽ. Một mùi hương sang trọng, lạnh lùng nhưng đầy nội lực."
    },
    {
        id: 'idol_wonyoung',
        name: 'WONYOUNG',
        group: 'IVE',
        concept: 'FRESH',
        notes: ['PEO', 'BRG', 'WMK', 'GTE'],
        image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=2787&auto=format&fit=crop',
        quote: "Love Dive into me.",
        scentDesc: "Ngọt ngào và tinh khiết như sương sớm. Mẫu Đơn pha lẫn Trà Xanh tạo nên hào quang của sự tươi trẻ vĩnh cửu."
    },
    {
        id: 'idol_v',
        name: 'V (TAEHYUNG)',
        group: 'BTS',
        concept: 'MOODY',
        notes: ['SDW', 'AMB', 'JAS', 'CDW'],
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2787&auto=format&fit=crop',
        quote: "Purple is the last color of the rainbow.",
        scentDesc: "Hương gỗ Đàn Hương trầm lắng kết hợp với Hổ Phách bí ẩn. Dành cho những tâm hồn nghệ sĩ sâu sắc và lãng mạn."
    },
    {
        id: 'idol_mina',
        name: 'MINA',
        group: 'TWICE',
        concept: 'ELEGANT',
        notes: ['LAV', 'WMK', 'VNL', 'ROS'],
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=2787&auto=format&fit=crop',
        quote: "Elegant like a swan.",
        scentDesc: "Sự thanh lịch tuyệt đối của Oải Hương và Xạ Hương Trắng. Một mùi hương tĩnh lặng, quý phái và mềm mại."
    }
];
