
// Database of famous perfumes mapped to the 16 available ingredients (MASTER_NODES)
// Available IDs: 
// TOP: BRG (Bergamot), GTE (Green Tea), LMN (Lemon)
// MID: ROS (Rose), PEO (Peony/Floral), LAV (Lavender), JAS (Jasmine/White Flower), BPP (Pepper/Spice)
// BASE: WMK (Musk/Clean), SDW (Sandalwood/Creamy), AMB (Amber/Resin), VET (Vetiver/Earth), VNL (Vanilla/Sweet), PAT (Patchouli/Deep), LTH (Leather/Skin), CDW (Cedar/Dry Wood)

export interface FamousPerfume {
    id: string;
    brand: string;
    name: string;
    gender: 'Male' | 'Female' | 'Unisex';
    notes: string[]; // Mapped ingredient IDs
    desc: string;
    macerationWeeks: number; // Suggested aging time
}

export const FAMOUS_PERFUMES_DB: FamousPerfume[] = [
    // --- LE LABO ---
    { id: 'LL_33', brand: 'Le Labo', name: 'Santal 33', gender: 'Unisex', notes: ['SDW', 'CDW', 'LTH', 'VET', 'AMB'], desc: 'Biểu tượng văn hóa. Gỗ đàn hương, giấy cói, da thuộc và gỗ tuyết tùng.', macerationWeeks: 4 },
    { id: 'LL_31', brand: 'Le Labo', name: 'Rose 31', gender: 'Unisex', notes: ['ROS', 'BPP', 'CDW', 'VET', 'WMK'], desc: 'Hoa hồng Grasse quyến rũ pha lẫn gỗ và thì là (cumin).', macerationWeeks: 3 },
    { id: 'LL_29', brand: 'Le Labo', name: 'Thé Noir 29', gender: 'Unisex', notes: ['BRG', 'BPP', 'ROS', 'CDW', 'VET'], desc: 'Lá trà đen, quả sung, gỗ và thuốc lá.', macerationWeeks: 4 },
    { id: 'LL_13', brand: 'Le Labo', name: 'Another 13', gender: 'Unisex', notes: ['WMK', 'AMB', 'JAS', 'PEO'], desc: 'Hương da thịt (skin scent) từ Ambroxan và xạ hương.', macerationWeeks: 5 },
    { id: 'LL_22', brand: 'Le Labo', name: 'Bergamote 22', gender: 'Unisex', notes: ['BRG', 'VET', 'CDW', 'WMK', 'AMB'], desc: 'Sự bùng nổ tươi mát của cam Bergamot và gỗ.', macerationWeeks: 2 },
    { id: 'LL_41', brand: 'Le Labo', name: 'Lys 41', gender: 'Female', notes: ['JAS', 'VNL', 'WMK', 'CDW'], desc: 'Hoa loa kèn, hoa nhài và vani ngọt ngào.', macerationWeeks: 3 },
    { id: 'LL_19', brand: 'Le Labo', name: 'Baie 19', gender: 'Unisex', notes: ['PAT', 'GTE', 'WMK', 'AMB'], desc: 'Mùi đất ẩm sau cơn mưa rào (Petrichor).', macerationWeeks: 3 },
    { id: 'LL_27', brand: 'Le Labo', name: 'Oud 27', gender: 'Unisex', notes: ['SDW', 'PAT', 'AMB', 'BPP'], desc: 'Hương trầm hương phương Đông, động vật và hoang dã.', macerationWeeks: 6 },
    { id: 'LL_LAV', brand: 'Le Labo', name: 'Lavande 31', gender: 'Unisex', notes: ['LAV', 'BRG', 'WMK', 'AMB'], desc: 'Oải hương hiện đại, sạch sẽ và không lỗi thời.', macerationWeeks: 3 },
    { id: 'LL_MAT', brand: 'Le Labo', name: 'Thé Matcha 26', gender: 'Unisex', notes: ['GTE', 'CDW', 'VET', 'BRG'], desc: 'Hương trà xanh Matcha kem béo và gỗ sung.', macerationWeeks: 3 },

    // --- MAISON FRANCIS KURKDJIAN (MFK) ---
    { id: 'MFK_540', brand: 'MFK', name: 'Baccarat Rouge 540', gender: 'Unisex', notes: ['JAS', 'AMB', 'CDW'], desc: 'Hương đường cháy, nghệ tây và gỗ hổ phách. Sang trọng bậc nhất.', macerationWeeks: 6 },
    { id: 'MFK_540E', brand: 'MFK', name: 'BR 540 Extrait', gender: 'Unisex', notes: ['JAS', 'AMB', 'CDW', 'WMK'], desc: 'Phiên bản đậm đặc hơn với hạnh nhân đắng và xạ hương.', macerationWeeks: 8 },
    { id: 'MFK_GS', brand: 'MFK', name: 'Grand Soir', gender: 'Unisex', notes: ['AMB', 'VNL', 'LTH'], desc: 'Đêm Paris lộng lẫy. Hổ phách, Vani và Đậu Tonka.', macerationWeeks: 5 },
    { id: 'MFK_OSM', brand: 'MFK', name: 'Oud Satin Mood', gender: 'Unisex', notes: ['ROS', 'VNL', 'AMB', 'PAT'], desc: 'Trầm hương mượt mà như lụa satin, bao phủ bởi hoa hồng.', macerationWeeks: 6 },
    { id: 'MFK_ALR', brand: 'MFK', name: 'À La Rose', gender: 'Female', notes: ['ROS', 'BRG', 'PEO', 'WMK'], desc: 'Bó hoa hồng 250 bông rạng rỡ và thanh lịch.', macerationWeeks: 3 },
    { id: 'MFK_GFG', brand: 'MFK', name: 'Gentle Fluidity Gold', gender: 'Unisex', notes: ['VNL', 'AMB', 'WMK', 'BPP'], desc: 'Sự mềm mại, bao bọc của vani và xạ hương.', macerationWeeks: 4 },
    { id: 'MFK_724', brand: 'MFK', name: '724', gender: 'Unisex', notes: ['JAS', 'WMK', 'CDW', 'LMN'], desc: 'Hương aldehyde, hoa trắng và xạ hương sạch sẽ của đô thị.', macerationWeeks: 3 },
    { id: 'MFK_APOM', brand: 'MFK', name: 'APOM', gender: 'Unisex', notes: ['LAV', 'JAS', 'AMB', 'CDW'], desc: 'A Part Of Me. Oải hương và hoa cam trên nền hổ phách.', macerationWeeks: 4 },

    // --- TOM FORD ---
    { id: 'TF_TV', brand: 'Tom Ford', name: 'Tobacco Vanille', gender: 'Unisex', notes: ['VNL', 'AMB', 'BPP'], desc: 'Thuốc lá và vani sang trọng, ấm áp như một quý ông.', macerationWeeks: 5 },
    { id: 'TF_OW', brand: 'Tom Ford', name: 'Oud Wood', gender: 'Unisex', notes: ['SDW', 'VET', 'VNL', 'AMB', 'BPP'], desc: 'Gỗ trầm hương quý hiếm, đàn hương và gia vị.', macerationWeeks: 5 },
    { id: 'TF_NP', brand: 'Tom Ford', name: 'Neroli Portofino', gender: 'Unisex', notes: ['BRG', 'LMN', 'JAS', 'AMB'], desc: 'Làn nước xanh mát và hoa cam vùng Riviera.', macerationWeeks: 2 },
    { id: 'TF_TL', brand: 'Tom Ford', name: 'Tuscan Leather', gender: 'Unisex', notes: ['LTH', 'JAS', 'AMB', 'SDW'], desc: 'Da thuộc trần trụi, mâm xôi và nghệ tây.', macerationWeeks: 6 },
    { id: 'TF_LC', brand: 'Tom Ford', name: 'Lost Cherry', gender: 'Female', notes: ['ROS', 'JAS', 'SDW', 'VET'], desc: 'Cherry đen, hạnh nhân đắng và rượu.', macerationWeeks: 4 },
    { id: 'TF_WS', brand: 'Tom Ford', name: 'White Suede', gender: 'Female', notes: ['LTH', 'WMK', 'ROS', 'GTE'], desc: 'Da lộn trắng mềm mại và xạ hương.', macerationWeeks: 4 },
    { id: 'TF_FF', brand: 'Tom Ford', name: 'Fucking Fabulous', gender: 'Unisex', notes: ['LTH', 'LAV', 'VNL', 'AMB'], desc: 'Hạnh nhân đắng, da thuộc và sự táo bạo.', macerationWeeks: 5 },
    { id: 'TF_SB', brand: 'Tom Ford', name: 'Soleil Blanc', gender: 'Unisex', notes: ['JAS', 'AMB', 'BRG', 'VNL'], desc: 'Dừa, hoa trắng và nắng vàng nhiệt đới.', macerationWeeks: 3 },
    { id: 'TF_GV', brand: 'Tom Ford', name: 'Grey Vetiver', gender: 'Male', notes: ['VET', 'LMN', 'BPP', 'CDW'], desc: 'Cỏ hương bài sạch sẽ, lịch lãm.', macerationWeeks: 3 },
    { id: 'TF_VS', brand: 'Tom Ford', name: 'Vanilla Sex', gender: 'Unisex', notes: ['VNL', 'SDW', 'JAS', 'AMB'], desc: 'Vani Ấn Độ, hoa nhài và gỗ đàn hương.', macerationWeeks: 4 },
    { id: 'TF_CS', brand: 'Tom Ford', name: 'Cherry Smoke', gender: 'Unisex', notes: ['ROS', 'LTH', 'BPP', 'CDW'], desc: 'Cherry đen tối, khói và da thuộc.', macerationWeeks: 5 },
    { id: 'TF_BP', brand: 'Tom Ford', name: 'Bitter Peach', gender: 'Unisex', notes: ['JAS', 'PAT', 'SDW', 'VNL'], desc: 'Đào chín nẫu, rượu rum và hoắc hương.', macerationWeeks: 4 },

    // --- CREED ---
    { id: 'CR_AV', brand: 'Creed', name: 'Aventus', gender: 'Male', notes: ['BRG', 'WMK', 'PAT', 'JAS', 'AMB', 'VNL'], desc: 'Vua nước hoa nam. Dứa khói và gỗ bu-lô.', macerationWeeks: 4 },
    { id: 'CR_SMW', brand: 'Creed', name: 'Silver Mountain Water', gender: 'Unisex', notes: ['BRG', 'GTE', 'SDW', 'WMK'], desc: 'Dòng suối mát lạnh trên đỉnh Alps.', macerationWeeks: 2 },
    { id: 'CR_GIT', brand: 'Creed', name: 'Green Irish Tweed', gender: 'Male', notes: ['LMN', 'VET', 'AMB', 'SDW'], desc: 'Cổ điển, sang trọng, cỏ roi ngựa và long diên hương.', macerationWeeks: 3 },
    { id: 'CR_MI', brand: 'Creed', name: 'Millésime Impérial', gender: 'Unisex', notes: ['LMN', 'BRG', 'WMK', 'AMB'], desc: 'Hương biển mặn và trái cây hoàng gia.', macerationWeeks: 3 },
    { id: 'CR_VIW', brand: 'Creed', name: 'Virgin Island Water', gender: 'Unisex', notes: ['LMN', 'BRG', 'JAS', 'WMK'], desc: 'Dừa, chanh và rượu rum nhiệt đới.', macerationWeeks: 3 },
    { id: 'CR_QS', brand: 'Creed', name: 'Queen of Silk', gender: 'Female', notes: ['JAS', 'VNL', 'PAT', 'AMB'], desc: 'Lụa là phương Đông, hoa mộc lan và vani.', macerationWeeks: 4 },
    { id: 'CR_AC', brand: 'Creed', name: 'Aventus Cologne', gender: 'Male', notes: ['LMN', 'BRG', 'BPP', 'WMK'], desc: 'Phiên bản tươi mát hơn của huyền thoại Aventus.', macerationWeeks: 3 },

    // --- KILIAN ---
    { id: 'KL_GGGB', brand: 'Kilian', name: 'Good Girl Gone Bad', gender: 'Female', notes: ['JAS', 'ROS', 'AMB', 'CDW'], desc: 'Gái ngoan hóa hư. Hoa mộc tê, hoa huệ và hoa nhài.', macerationWeeks: 3 },
    { id: 'KL_BP', brand: 'Kilian', name: 'Black Phantom', gender: 'Unisex', notes: ['SDW', 'VNL', 'AMB', 'CDW'], desc: 'Rượu Rum, cà phê đen và sô cô la. "Memento Mori".', macerationWeeks: 5 },
    { id: 'KL_AS', brand: 'Kilian', name: 'Angels\' Share', gender: 'Unisex', notes: ['SDW', 'VNL', 'AMB', 'CDW'], desc: 'Rượu Cognac ủ sồi, quế và praline ấm áp.', macerationWeeks: 5 },
    { id: 'KL_LDBS', brand: 'Kilian', name: 'Love, Don\'t Be Shy', gender: 'Female', notes: ['ROS', 'JAS', 'VNL', 'WMK'], desc: 'Kẹo dẻo đường marshmallow ngọt ngào và hoa cam.', macerationWeeks: 3 },
    { id: 'KL_STH', brand: 'Kilian', name: 'Straight to Heaven', gender: 'Male', notes: ['CDW', 'PAT', 'AMB', 'WMK'], desc: 'Rượu Rum trắng và gỗ tuyết tùng.', macerationWeeks: 4 },
    { id: 'KL_SH', brand: 'Kilian', name: 'Smoking Hot', gender: 'Unisex', notes: ['BPP', 'VNL', 'CDW', 'AMB'], desc: 'Thuốc lá Kentucky và caramel cháy.', macerationWeeks: 5 },
    { id: 'KL_RL', brand: 'Kilian', name: 'Rolling in Love', gender: 'Unisex', notes: ['VNL', 'WMK', 'JAS', 'PEO'], desc: 'Sữa hạnh nhân, hoa diên vĩ và xạ hương da thịt.', macerationWeeks: 4 },

    // --- CHANEL ---
    { id: 'CH_CM', brand: 'Chanel', name: 'Coco Mademoiselle', gender: 'Female', notes: ['BRG', 'LMN', 'ROS', 'JAS', 'PAT', 'WMK'], desc: 'Cam, hoa hồng và hoắc hương. Hiện đại và độc lập.', macerationWeeks: 3 },
    { id: 'CH_BDC', brand: 'Chanel', name: 'Bleu de Chanel', gender: 'Male', notes: ['LMN', 'JAS', 'SDW', 'PAT', 'VET', 'CDW'], desc: 'Gỗ thơm, cam chanh và hổ phách. Bản lĩnh đàn ông.', macerationWeeks: 3 },
    { id: 'CH_N5', brand: 'Chanel', name: 'No.5', gender: 'Female', notes: ['JAS', 'ROS', 'VNL', 'SDW', 'VET'], desc: 'Huyền thoại của sự nữ tính. Aldehydes và hoa.', macerationWeeks: 4 },
    { id: 'CH_CET', brand: 'Chanel', name: 'Chance Eau Tendre', gender: 'Female', notes: ['JAS', 'ROS', 'WMK', 'LMN'], desc: 'Bưởi, hoa nhài và xạ hương. Dịu dàng và lãng mạn.', macerationWeeks: 2 },
    { id: 'CH_AHS', brand: 'Chanel', name: 'Allure Homme Sport', gender: 'Male', notes: ['LMN', 'BRG', 'WMK', 'AMB', 'VET'], desc: 'Cam, nước biển và đậu Tonka. Năng động.', macerationWeeks: 3 },
    { id: 'CH_SYC', brand: 'Chanel', name: 'Sycomore', gender: 'Unisex', notes: ['VET', 'CDW', 'SDW', 'BPP'], desc: 'Cỏ hương bài khô, gỗ đàn hương và khói.', macerationWeeks: 4 },
    { id: 'CH_CEF', brand: 'Chanel', name: 'Chance Eau Fraiche', gender: 'Female', notes: ['LMN', 'JAS', 'CDW', 'WMK'], desc: 'Năng lượng xanh tươi của chanh, gỗ tếch và hoa nhài.', macerationWeeks: 2 },
    { id: 'CH_PE', brand: 'Chanel', name: 'Platinum Égoïste', gender: 'Male', notes: ['LAV', 'GTE', 'VET', 'CDW'], desc: 'Hương thảo mộc kim loại, sang trọng và lạnh lùng.', macerationWeeks: 4 },

    // --- DIOR ---
    { id: 'DI_SVG', brand: 'Dior', name: 'Sauvage', gender: 'Male', notes: ['BRG', 'BPP', 'PAT', 'AMB', 'CDW', 'VET'], desc: 'Cam Bergamot và Ambroxan. Tươi mát và hoang dã.', macerationWeeks: 3 },
    { id: 'DI_JA', brand: 'Dior', name: 'J\'adore', gender: 'Female', notes: ['JAS', 'ROS', 'PEO', 'WMK'], desc: 'Hoa nhài, ngọc lan tây và hoa hồng. Vàng lỏng.', macerationWeeks: 3 },
    { id: 'DI_MD', brand: 'Dior', name: 'Miss Dior Blooming Bouquet', gender: 'Female', notes: ['ROS', 'PEO', 'WMK', 'BRG'], desc: 'Hoa mẫu đơn và xạ hương trắng. Tiểu thư kiêu kỳ.', macerationWeeks: 2 },
    { id: 'DI_HI', brand: 'Dior', name: 'Dior Homme Intense', gender: 'Male', notes: ['LAV', 'PEO', 'VET', 'CDW'], desc: 'Hoa diên vĩ (Iris), ca cao và hổ phách. Sang trọng.', macerationWeeks: 4 },
    { id: 'DI_HP', brand: 'Dior', name: 'Hypnotic Poison', gender: 'Female', notes: ['VNL', 'JAS', 'SDW', 'AMB'], desc: 'Hạnh nhân, vani và hoa nhài. Quyến rũ chết người.', macerationWeeks: 4 },
    { id: 'DI_AN', brand: 'Dior', name: 'Ambre Nuit', gender: 'Unisex', notes: ['AMB', 'ROS', 'BPP', 'BRG'], desc: 'Hổ phách và hoa hồng Thổ Nhĩ Kỳ.', macerationWeeks: 5 },
    { id: 'DI_GD', brand: 'Dior', name: 'Gris Dior', gender: 'Unisex', notes: ['ROS', 'PAT', 'AMB', 'WMK'], desc: 'Hương Chypre hiện đại, rêu sồi và hoa hồng.', macerationWeeks: 4 },
    { id: 'DI_SVGE', brand: 'Dior', name: 'Sauvage Elixir', gender: 'Male', notes: ['LAV', 'BPP', 'PAT', 'SDW'], desc: 'Phiên bản đậm đặc, gia vị cay nồng và gỗ.', macerationWeeks: 6 },

    // --- YSL ---
    { id: 'YSL_BO', brand: 'YSL', name: 'Black Opium', gender: 'Female', notes: ['JAS', 'VNL', 'PAT', 'CDW'], desc: 'Cà phê đen, vani và hoa trắng gây nghiện.', macerationWeeks: 4 },
    { id: 'YSL_LIB', brand: 'YSL', name: 'Libre', gender: 'Female', notes: ['LAV', 'JAS', 'VNL', 'WMK'], desc: 'Oải hương Pháp và hoa cam Morocco. Tự do.', macerationWeeks: 3 },
    { id: 'YSL_Y', brand: 'YSL', name: 'Y Eau de Parfum', gender: 'Male', notes: ['BRG', 'GTE', 'VET', 'CDW'], desc: 'Táo xanh, xô thơm và gỗ. Nam tính hiện đại.', macerationWeeks: 3 },
    { id: 'YSL_LN', brand: 'YSL', name: 'La Nuit de L\'Homme', gender: 'Male', notes: ['LAV', 'BPP', 'VET', 'CDW'], desc: 'Bạch đậu khấu và gỗ tuyết tùng. Kẻ sát gái.', macerationWeeks: 3 },
    { id: 'YSL_TUX', brand: 'YSL', name: 'Tuxedo', gender: 'Unisex', notes: ['PAT', 'AMB', 'BPP', 'ROS'], desc: 'Hoắc hương, long diên hương và gia vị.', macerationWeeks: 5 },
    { id: 'YSL_MY', brand: 'YSL', name: 'Myslf', gender: 'Male', notes: ['BRG', 'JAS', 'PAT', 'AMB'], desc: 'Hoa cam và gỗ hiện đại cho nam giới.', macerationWeeks: 3 },
    { id: 'YSL_BABY', brand: 'YSL', name: 'Babycat', gender: 'Unisex', notes: ['VNL', 'LTH', 'BPP', 'CDW'], desc: 'Vani, da thuộc lộn và hương trầm.', macerationWeeks: 5 },

    // --- DIPTYQUE ---
    { id: 'DP_TD', brand: 'Diptyque', name: 'Tam Dao', gender: 'Unisex', notes: ['SDW', 'CDW', 'WMK', 'AMB'], desc: 'Gỗ đàn hương Mysore và tuyết tùng. Ký ức Đông Dương.', macerationWeeks: 4 },
    { id: 'DP_DS', brand: 'Diptyque', name: 'Do Son', gender: 'Female', notes: ['JAS', 'ROS', 'AMB'], desc: 'Hoa huệ trắng và gió biển Đồ Sơn.', macerationWeeks: 3 },
    { id: 'DP_PHI', brand: 'Diptyque', name: 'Philosykos', gender: 'Unisex', notes: ['CDW', 'GTE', 'WMK'], desc: 'Quả sung, lá sung và gỗ dừa. Xanh mát.', macerationWeeks: 2 },
    { id: 'DP_ED', brand: 'Diptyque', name: 'Eau Duelle', gender: 'Unisex', notes: ['VNL', 'BPP', 'AMB', 'GTE'], desc: 'Vani Bourbon, trà đen và gia vị.', macerationWeeks: 4 },
    { id: 'DP_FDP', brand: 'Diptyque', name: 'Fleur de Peau', gender: 'Unisex', notes: ['WMK', 'PEO', 'AMB', 'BPP'], desc: 'Xạ hương da thịt, diên vĩ và hạt vông vang.', macerationWeeks: 3 },
    { id: 'DP_ORPH', brand: 'Diptyque', name: 'Orphéon', gender: 'Unisex', notes: ['JAS', 'CDW', 'WMK', 'BPP'], desc: 'Hương phấn, gỗ và quả bách xù. Không khí quán bar Paris.', macerationWeeks: 4 },

    // --- BYREDO ---
    { id: 'BY_GW', brand: 'Byredo', name: 'Gypsy Water', gender: 'Unisex', notes: ['LMN', 'BPP', 'CDW', 'VNL', 'AMB'], desc: 'Gỗ thông, chanh, vani và gỗ đàn hương.', macerationWeeks: 3 },
    { id: 'BY_BA', brand: 'Byredo', name: 'Bal d\'Afrique', gender: 'Unisex', notes: ['BRG', 'LMN', 'JAS', 'WMK', 'VET'], desc: 'Cỏ hương bài, hoa cúc vạn thọ và chanh.', macerationWeeks: 3 },
    { id: 'BY_BL', brand: 'Byredo', name: 'Blanche', gender: 'Female', notes: ['ROS', 'PEO', 'WMK', 'SDW'], desc: 'Hương sạch sẽ của vải lanh và hoa trắng.', macerationWeeks: 2 },
    { id: 'BY_MG', brand: 'Byredo', name: 'Mojave Ghost', gender: 'Unisex', notes: ['SDW', 'AMB', 'WMK', 'CDW'], desc: 'Quả hồng xiêm, hoa mộc lan và gỗ.', macerationWeeks: 3 },
    { id: 'BY_ME', brand: 'Byredo', name: 'Mixed Emotions', gender: 'Unisex', notes: ['GTE', 'CDW', 'BPP', 'VET'], desc: 'Lý chua đen, trà maté và khói.', macerationWeeks: 3 },

    // --- JO MALONE ---
    { id: 'JM_WS', brand: 'Jo Malone', name: 'Wood Sage & Sea Salt', gender: 'Unisex', notes: ['AMB', 'GTE'], desc: 'Muối biển, xô thơm và hạt vông vang.', macerationWeeks: 2 },
    { id: 'JM_EP', brand: 'Jo Malone', name: 'English Pear & Freesia', gender: 'Female', notes: ['ROS', 'WMK', 'PAT', 'AMB'], desc: 'Lê chín, hoa lan nam phi và hoắc hương.', macerationWeeks: 2 },
    { id: 'JM_PB', brand: 'Jo Malone', name: 'Peony & Blush Suede', gender: 'Female', notes: ['PEO', 'ROS', 'JAS', 'LTH'], desc: 'Hoa mẫu đơn, táo đỏ và da lộn.', macerationWeeks: 3 },
    { id: 'JM_WB', brand: 'Jo Malone', name: 'Wild Bluebell', gender: 'Female', notes: ['WMK', 'JAS', 'GTE'], desc: 'Hoa chuông xanh, dưa hấu và xạ hương.', macerationWeeks: 2 },

    // --- ROJA PARFUMS ---
    { id: 'RJ_EL', brand: 'Roja', name: 'Elysium', gender: 'Male', notes: ['LMN', 'BRG', 'VET', 'CDW', 'AMB'], desc: 'Thiên đường của hương cam chanh siêu phẩm và long diên hương.', macerationWeeks: 4 },
    { id: 'RJ_EG', brand: 'Roja', name: 'Enigma', gender: 'Male', notes: ['BPP', 'JAS', 'VNL', 'PAT'], desc: 'Cognac, thuốc lá, vani và gừng. Bí ẩn.', macerationWeeks: 5 },
    { id: 'RJ_AA', brand: 'Roja', name: 'Amber Aoud', gender: 'Unisex', notes: ['ROS', 'AMB', 'SDW', 'CDW'], desc: 'Trầm hương, hoa hồng, nghệ tây và quế. Xa xỉ.', macerationWeeks: 6 },

    // --- PARFUMS DE MARLY ---
    { id: 'PDM_DL', brand: 'Parfums de Marly', name: 'Delina', gender: 'Female', notes: ['BRG', 'ROS', 'PEO', 'VNL', 'WMK'], desc: 'Vải thiều, đại hoàng, hoa hồng và xạ hương.', macerationWeeks: 3 },
    { id: 'PDM_LT', brand: 'Parfums de Marly', name: 'Layton', gender: 'Male', notes: ['BRG', 'LAV', 'JAS', 'VNL', 'BPP'], desc: 'Táo, vani, bạch đậu khấu và oải hương.', macerationWeeks: 4 },
    { id: 'PDM_HD', brand: 'Parfums de Marly', name: 'Herod', gender: 'Male', notes: ['BPP', 'VNL', 'CDW', 'VET', 'PAT'], desc: 'Thuốc lá, quế, vani và hương trầm.', macerationWeeks: 5 },
    { id: 'PDM_VAL', brand: 'Parfums de Marly', name: 'Valaya', gender: 'Female', notes: ['BRG', 'PEO', 'WMK', 'VET'], desc: 'Vải lanh trắng, xạ hương và sự tinh khiết.', macerationWeeks: 3 },
    { id: 'PDM_ALT', brand: 'Parfums de Marly', name: 'Althaïr', gender: 'Male', notes: ['VNL', 'BPP', 'AMB', 'CDW'], desc: 'Vani Bourbon, quế và praline.', macerationWeeks: 4 },
    { id: 'PDM_GR', brand: 'Parfums de Marly', name: 'Greenley', gender: 'Male', notes: ['BRG', 'LMN', 'CDW', 'AMB'], desc: 'Táo xanh, gỗ sồi và sự tươi mát của rừng.', macerationWeeks: 3 },

    // --- GUCCI ---
    { id: 'GC_BL', brand: 'Gucci', name: 'Bloom', gender: 'Female', notes: ['JAS', 'ROS', 'SDW'], desc: 'Khu vườn hoa trắng (Huệ, Nhài) tràn ngập sức sống.', macerationWeeks: 3 },
    { id: 'GC_GT', brand: 'Gucci', name: 'Guilty', gender: 'Male', notes: ['LMN', 'LAV', 'PAT', 'CDW'], desc: 'Chanh, oải hương và hoắc hương.', macerationWeeks: 3 },
    { id: 'GC_FGJ', brand: 'Gucci', name: 'Flora Gorgeous Jasmine', gender: 'Female', notes: ['JAS', 'BRG', 'SDW', 'BPP'], desc: 'Hoa nhài tây ban nha, quýt và gỗ đàn hương.', macerationWeeks: 3 },

    // --- HERMES ---
    { id: 'HM_TDH', brand: 'Hermès', name: 'Terre d\'Hermès', gender: 'Male', notes: ['BRG', 'GTE', 'VET', 'CDW', 'BPP'], desc: 'Cam, bưởi, tiêu và cỏ hương bài. Đất và trời.', macerationWeeks: 3 },
    { id: 'HM_TW', brand: 'Hermès', name: 'Twilly', gender: 'Female', notes: ['JAS', 'SDW', 'VNL'], desc: 'Gừng, hoa huệ và gỗ đàn hương.', macerationWeeks: 3 },
    { id: 'HM_JN', brand: 'Hermès', name: 'Un Jardin Sur Le Nil', gender: 'Unisex', notes: ['LMN', 'GTE', 'JAS', 'WMK'], desc: 'Xoài xanh, sen và hương bưởi.', macerationWeeks: 2 },
    { id: 'HM_VOY', brand: 'Hermès', name: 'Voyage d\'Hermès', gender: 'Unisex', notes: ['LMN', 'BPP', 'GTE', 'CDW'], desc: 'Bạch đậu khấu, chanh và trà xanh.', macerationWeeks: 3 },

    // --- VERSACE ---
    { id: 'VS_ER', brand: 'Versace', name: 'Eros', gender: 'Male', notes: ['LMN', 'GTE', 'VNL', 'CDW', 'VET'], desc: 'Táo xanh, bạc hà và vani. Vị thần tình yêu.', macerationWeeks: 3 },
    { id: 'VS_BC', brand: 'Versace', name: 'Bright Crystal', gender: 'Female', notes: ['PEO', 'ROS', 'AMB', 'WMK'], desc: 'Yuzu, lựu và hoa mẫu đơn.', macerationWeeks: 2 },
    { id: 'VS_DF', brand: 'Versace', name: 'Dylan Blue', gender: 'Male', notes: ['BRG', 'BPP', 'AMB', 'WMK'], desc: 'Hương nước, cam bergamot và hương nhang.', macerationWeeks: 3 },
    { id: 'VS_PH', brand: 'Versace', name: 'Pour Homme', gender: 'Male', notes: ['LMN', 'BRG', 'ROS', 'CDW'], desc: 'Chanh vàng, hoa cam và gỗ tuyết tùng.', macerationWeeks: 3 },

    // --- MAISON MARGIELA REPLICA ---
    { id: 'REP_JC', brand: 'Replica', name: 'Jazz Club', gender: 'Male', notes: ['LMN', 'VET', 'VNL', 'BPP'], desc: 'Rượu rum, thuốc lá và da thuộc.', macerationWeeks: 4 },
    { id: 'REP_BTF', brand: 'Replica', name: 'By the Fireplace', gender: 'Unisex', notes: ['VNL', 'CDW', 'BPP', 'AMB'], desc: 'Hạt dẻ nướng, gỗ cháy và vani.', macerationWeeks: 4 },
    { id: 'REP_LSM', brand: 'Replica', name: 'Lazy Sunday Morning', gender: 'Female', notes: ['ROS', 'PEO', 'WMK', 'PAT'], desc: 'Vải lanh trắng, hoa hồng và xạ hương.', macerationWeeks: 3 },
    { id: 'REP_MM', brand: 'Replica', name: 'Matcha Meditation', gender: 'Unisex', notes: ['GTE', 'JAS', 'WMK', 'CDW'], desc: 'Trà xanh matcha, sô cô la trắng và hoa nhài.', macerationWeeks: 3 },

    // --- XERJOFF ---
    { id: 'XJ_NX', brand: 'Xerjoff', name: 'Naxos', gender: 'Unisex', notes: ['LMN', 'LAV', 'JAS', 'VNL'], desc: 'Mật ong, thuốc lá và oải hương.', macerationWeeks: 5 },
    { id: 'XJ_EP', brand: 'Xerjoff', name: 'Erba Pura', gender: 'Unisex', notes: ['LMN', 'BRG', 'AMB', 'WMK', 'VNL'], desc: 'Giỏ trái cây nhiệt đới và xạ hương.', macerationWeeks: 4 },
    { id: 'XJ_T21', brand: 'Xerjoff', name: 'Torino21', gender: 'Unisex', notes: ['LMN', 'GTE', 'LAV', 'WMK'], desc: 'Bạc hà, húng quế và chanh. Tươi mát tột độ.', macerationWeeks: 3 },

    // --- LOUIS VUITTON ---
    { id: 'LV_ON', brand: 'Louis Vuitton', name: 'Ombre Nomade', gender: 'Unisex', notes: ['ROS', 'AMB', 'BPP', 'LTH'], desc: 'Trầm hương, hoa hồng và mâm xôi. Sa mạc đêm.', macerationWeeks: 6 },
    { id: 'LV_IM', brand: 'Louis Vuitton', name: 'Imagination', gender: 'Male', notes: ['BRG', 'GTE', 'AMB', 'CDW'], desc: 'Trà đen, cam chanh và ambroxan.', macerationWeeks: 4 },
    { id: 'LV_AS', brand: 'Louis Vuitton', name: 'Afternoon Swim', gender: 'Unisex', notes: ['LMN', 'BRG', 'GTE'], desc: 'Cam, quýt và gừng. Vitamin C tinh khiết.', macerationWeeks: 2 },
    { id: 'LV_PC', brand: 'Louis Vuitton', name: 'Pacific Chill', gender: 'Unisex', notes: ['LMN', 'GTE', 'ROS', 'WMK'], desc: 'Sinh tố xanh, bạc hà và quả lý chua đen.', macerationWeeks: 3 },

    // --- NISHANE ---
    { id: 'NIS_HAC', brand: 'Nishane', name: 'Hacivat', gender: 'Unisex', notes: ['BRG', 'LMN', 'CDW', 'PAT'], desc: 'Dứa, bưởi và rêu sồi. Mạnh mẽ.', macerationWeeks: 5 },
    { id: 'NIS_ANI', brand: 'Nishane', name: 'Ani', gender: 'Unisex', notes: ['VNL', 'BPP', 'GTE', 'CDW'], desc: 'Vani, gừng, bạch đậu khấu và gỗ.', macerationWeeks: 5 },
    { id: 'NIS_WXC', brand: 'Nishane', name: 'Wulong Cha X', gender: 'Unisex', notes: ['GTE', 'BRG', 'JAS', 'WMK'], desc: 'Trà ô long đậm đặc và hoa mộc lan.', macerationWeeks: 3 },

    // --- AMOUAGE ---
    { id: 'AMG_INT', brand: 'Amouage', name: 'Interlude Man', gender: 'Male', notes: ['BPP', 'AMB', 'LTH', 'PAT'], desc: 'Blue Beast. Nhang, oregano, da thuộc và trầm hương.', macerationWeeks: 8 },
    { id: 'AMG_REF', brand: 'Amouage', name: 'Reflection Man', gender: 'Male', notes: ['JAS', 'CDW', 'VET', 'SDW'], desc: 'Hoa nhài, gỗ đàn hương và hương thảo. Lịch lãm.', macerationWeeks: 4 },
    { id: 'AMG_GUI', brand: 'Amouage', name: 'Guidance', gender: 'Female', notes: ['PEO', 'SDW', 'AMB', 'VNL'], desc: 'Lê, hạt dẻ và gỗ đàn hương. Gây nghiện.', macerationWeeks: 5 },

    // --- NASOMATTO ---
    { id: 'NS_BA', brand: 'Nasomatto', name: 'Black Afgano', gender: 'Unisex', notes: ['VET', 'CDW', 'PAT', 'AMB'], desc: 'Cần sa, nhựa đường, cà phê và trầm hương. Tối tăm.', macerationWeeks: 8 },
    { id: 'NS_BR', brand: 'Nasomatto', name: 'Baraonda', gender: 'Unisex', notes: ['WMK', 'AMB', 'ROS', 'VNL'], desc: 'Rượu Whiskey và gỗ sồi.', macerationWeeks: 6 },

    // --- BURBERRY ---
    { id: 'BB_HER', brand: 'Burberry', name: 'Burberry Her', gender: 'Female', notes: ['JAS', 'WMK', 'AMB', 'VNL'], desc: 'Dâu tây, mâm xôi và gỗ.', macerationWeeks: 3 },
    { id: 'BB_LDN', brand: 'Burberry', name: 'London for Men', gender: 'Male', notes: ['LAV', 'BPP', 'LTH', 'CDW'], desc: 'Thuốc lá, quế, da thuộc và thông.', macerationWeeks: 4 },
    { id: 'BB_GOD', brand: 'Burberry', name: 'Goddess', gender: 'Female', notes: ['VNL', 'LAV', 'BPP', 'AMB'], desc: 'Ba loại vani và oải hương.', macerationWeeks: 3 },

    // --- DOLCE & GABBANA ---
    { id: 'DG_LB', brand: 'D&G', name: 'Light Blue', gender: 'Female', notes: ['LMN', 'JAS', 'CDW', 'AMB'], desc: 'Chanh vàng Sicily, táo và gỗ tuyết tùng.', macerationWeeks: 2 },
    { id: 'DG_ONE', brand: 'D&G', name: 'The One', gender: 'Male', notes: ['BRG', 'BPP', 'AMB', 'CDW'], desc: 'Gừng, thuốc lá và hổ phách.', macerationWeeks: 4 },
    { id: 'DG_DEV', brand: 'D&G', name: 'Devotion', gender: 'Female', notes: ['VNL', 'LMN', 'JAS', 'AMB'], desc: 'Chanh ngào đường, hoa cam và vani.', macerationWeeks: 3 },

    // --- JEAN PAUL GAULTIER ---
    { id: 'JPG_LM', brand: 'JPG', name: 'Le Male', gender: 'Male', notes: ['LAV', 'GTE', 'VNL', 'CDW'], desc: 'Bạc hà, oải hương và vani. Sexy.', macerationWeeks: 4 },
    { id: 'JPG_UMB', brand: 'JPG', name: 'Ultra Male', gender: 'Male', notes: ['LMN', 'LAV', 'VNL', 'AMB'], desc: 'Lê, vani, quế và hổ phách. Ông vua bar sàn.', macerationWeeks: 4 },
    { id: 'JPG_SC', brand: 'JPG', name: 'Scandal', gender: 'Female', notes: ['JAS', 'PAT', 'BPP'], desc: 'Mật ong, cam đỏ và hoắc hương.', macerationWeeks: 4 },
    { id: 'JPG_SPH', brand: 'JPG', name: 'Scandal Pour Homme', gender: 'Male', notes: ['AMB', 'VNL', 'LAV', 'CDW'], desc: 'Caramel, đậu tonka và xô thơm.', macerationWeeks: 4 },

    // --- NARCISO RODRIGUEZ ---
    { id: 'NR_FH', brand: 'Narciso', name: 'For Her EDT', gender: 'Female', notes: ['WMK', 'AMB', 'VET', 'PEO'], desc: 'Xạ hương Ai Cập, hoa mộc tê và hổ phách.', macerationWeeks: 3 },
    { id: 'NR_BLUE', brand: 'Narciso', name: 'Bleu Noir', gender: 'Male', notes: ['WMK', 'CDW', 'VET', 'AMB'], desc: 'Bạch đậu khấu, gỗ mun và xạ hương.', macerationWeeks: 3 },
    { id: 'NR_MNR', brand: 'Narciso', name: 'Musc Noir Rose', gender: 'Female', notes: ['WMK', 'ROS', 'VNL', 'PEO'], desc: 'Mận chín, hoa hồng và xạ hương.', macerationWeeks: 3 },

    // --- FREDERIC MALLE ---
    { id: 'FM_POAL', brand: 'Frederic Malle', name: 'Portrait of a Lady', gender: 'Female', notes: ['ROS', 'PAT', 'AMB', 'BPP'], desc: 'Hoa hồng Thổ Nhĩ Kỳ, hoắc hương và nhang.', macerationWeeks: 5 },
    { id: 'FM_MR', brand: 'Frederic Malle', name: 'Musc Ravageur', gender: 'Unisex', notes: ['WMK', 'VNL', 'AMB', 'LAV'], desc: 'Xạ hương, đinh hương và vani.', macerationWeeks: 5 },
    { id: 'FM_PRO', brand: 'Frederic Malle', name: 'Promise', gender: 'Unisex', notes: ['ROS', 'PAT', 'BPP', 'CDW'], desc: 'Táo xanh, hoa hồng và cypriol.', macerationWeeks: 5 },

    // --- GIORGIO ARMANI ---
    { id: 'GA_ADG', brand: 'Giorgio Armani', name: 'Acqua di Gio', gender: 'Male', notes: ['LMN', 'BRG', 'JAS', 'WMK', 'CDW'], desc: 'Hương biển, chanh và hoa nhài.', macerationWeeks: 2 },
    { id: 'GA_SI', brand: 'Giorgio Armani', name: 'Sì', gender: 'Female', notes: ['ROS', 'VNL', 'PAT', 'CDW'], desc: 'Cassis (lý chua đen), hoa hồng và vani.', macerationWeeks: 3 },
    { id: 'GA_YUL', brand: 'Giorgio Armani', name: 'The Yulong', gender: 'Unisex', notes: ['GTE', 'LMN', 'JAS', 'AMB'], desc: 'Trà đen và trà xanh trên núi Ngọc Long.', macerationWeeks: 3 },

    // --- PRADA ---
    { id: 'PR_LH', brand: 'Prada', name: 'L\'Homme', gender: 'Male', notes: ['PEO', 'AMB', 'CDW', 'PAT'], desc: 'Hoa diên vĩ (Iris), hoa cam và gỗ. Sạch sẽ.', macerationWeeks: 3 },
    { id: 'PR_PAR', brand: 'Prada', name: 'Paradoxe', gender: 'Female', notes: ['JAS', 'VNL', 'AMB', 'LMN'], desc: 'Hoa cam, hổ phách và xạ hương trắng.', macerationWeeks: 3 },

    // --- VALENTINO ---
    { id: 'VL_BIR', brand: 'Valentino', name: 'Uomo Born in Roma', gender: 'Male', notes: ['VET', 'GTE', 'BPP', 'CDW'], desc: 'Muối khoáng, lá violet và gỗ.', macerationWeeks: 3 },
    { id: 'VL_COR', brand: 'Valentino', name: 'Coral Fantasy', gender: 'Male', notes: ['LAV', 'BPP', 'AMB', 'CDW'], desc: 'Táo đỏ, thuốc lá và phong lữ.', macerationWeeks: 3 },

    // --- MUGLER ---
    { id: 'MG_ANG', brand: 'Mugler', name: 'Angel', gender: 'Female', notes: ['PAT', 'VNL', 'AMB', 'BPP'], desc: 'Sô cô la, mật ong, hoắc hương và caramel.', macerationWeeks: 5 },
    { id: 'MG_ALI', brand: 'Mugler', name: 'Alien', gender: 'Female', notes: ['JAS', 'AMB', 'CDW'], desc: 'Hoa nhài Sambac, gỗ Cashmere và hổ phách.', macerationWeeks: 4 },
    { id: 'MG_GOD', brand: 'Mugler', name: 'Alien Goddess', gender: 'Female', notes: ['VNL', 'JAS', 'BRG', 'CDW'], desc: 'Dừa, vani và hoa vòi voi.', macerationWeeks: 3 },

    // --- INITIO ---
    { id: 'INI_OFG', brand: 'Initio', name: 'Oud for Greatness', gender: 'Unisex', notes: ['PAT', 'WMK', 'LAV', 'BPP'], desc: 'Trầm hương, nghệ tây và nhục đậu khấu.', macerationWeeks: 6 },
    { id: 'INI_SC', brand: 'Initio', name: 'Side Effect', gender: 'Unisex', notes: ['VNL', 'BPP', 'LTH', 'SDW'], desc: 'Rượu Rum, thuốc lá và quế.', macerationWeeks: 5 },
    { id: 'INI_MT', brand: 'Initio', name: 'Musk Therapy', gender: 'Unisex', notes: ['WMK', 'LMN', 'CDW', 'SDW'], desc: 'Xạ hương, nho đen và gỗ đàn hương trắng.', macerationWeeks: 4 },

    // --- MANCERA / MONTALE ---
    { id: 'MCR_CB', brand: 'Mancera', name: 'Cedrat Boise', gender: 'Male', notes: ['LMN', 'CDW', 'LTH', 'WMK'], desc: 'Chanh vàng, gỗ tuyết tùng và da thuộc.', macerationWeeks: 4 },
    { id: 'MCR_RT', brand: 'Mancera', name: 'Red Tobacco', gender: 'Male', notes: ['BPP', 'PAT', 'VNL', 'AMB'], desc: 'Thuốc lá, quế, trầm hương và nhang.', macerationWeeks: 6 },
    { id: 'MTL_IC', brand: 'Montale', name: 'Intense Cafe', gender: 'Unisex', notes: ['ROS', 'VNL', 'WMK', 'AMB'], desc: 'Cà phê, hoa hồng và vani.', macerationWeeks: 4 },
    { id: 'MTL_AT', brand: 'Montale', name: 'Arabians Tonka', gender: 'Unisex', notes: ['VNL', 'AMB', 'BPP', 'PAT'], desc: 'Đường mía, đậu tonka và xạ hương.', macerationWeeks: 5 },

    // --- PENHALIGON'S ---
    { id: 'PH_TRAGEDY', brand: 'Penhaligon\'s', name: 'Lord George', gender: 'Male', notes: ['CDW', 'AMB', 'VNL', 'LTH'], desc: 'Rượu Brandy, xà phòng cạo râu và đậu Tonka.', macerationWeeks: 4 },
    { id: 'PH_FAV', brand: 'Penhaligon\'s', name: 'The Favourite', gender: 'Female', notes: ['PEO', 'JAS', 'WMK', 'SDW'], desc: 'Hoa mimosa, hoa diên vĩ và gỗ đàn hương.', macerationWeeks: 3 },

    // --- ACQUA DI PARMA ---
    { id: 'ADP_COL', brand: 'Acqua di Parma', name: 'Colonia', gender: 'Unisex', notes: ['LMN', 'BRG', 'LAV', 'ROS'], desc: 'Cam chanh Sicilia, oải hương và hương thảo.', macerationWeeks: 3 },
    { id: 'ADP_ESS', brand: 'Acqua di Parma', name: 'Colonia Essenza', gender: 'Male', notes: ['LMN', 'BRG', 'JAS', 'WMK'], desc: 'Cam quýt, hoa cam và xạ hương sạch sẽ.', macerationWeeks: 3 },

    // --- JULIETTE HAS A GUN ---
    { id: 'JHG_NAP', brand: 'Juliette Has A Gun', name: 'Not A Perfume', gender: 'Female', notes: ['WMK', 'AMB'], desc: 'Chỉ chứa Cetalox (Ambroxan). Tối giản.', macerationWeeks: 4 },
    { id: 'JHG_LFS', brand: 'Juliette Has A Gun', name: 'Lust for Sun', gender: 'Female', notes: ['JAS', 'VNL', 'AMB', 'BRG'], desc: 'Dừa, hoa sứ và hoa dành dành.', macerationWeeks: 3 },

    // --- ELLIS BROOKLYN ---
    { id: 'EB_SALT', brand: 'Ellis Brooklyn', name: 'Salt', gender: 'Unisex', notes: ['AMB', 'WMK', 'SDW'], desc: 'Long diên hương, hoa đại và gỗ.', macerationWeeks: 3 },
    { id: 'EB_MYTH', brand: 'Ellis Brooklyn', name: 'Myth', gender: 'Female', notes: ['JAS', 'WMK', 'CDW', 'PAT'], desc: 'Hoa nhài, sen và xạ hương trắng.', macerationWeeks: 3 },

    // --- KAYALI ---
    { id: 'KY_VNL', brand: 'Kayali', name: 'Vanilla 28', gender: 'Female', notes: ['VNL', 'AMB', 'WMK', 'PAT'], desc: 'Vani nâu, đường nâu và đậu Tonka.', macerationWeeks: 4 },
    { id: 'KY_YUM', brand: 'Kayali', name: 'Yum Pistachio Gelato', gender: 'Female', notes: ['VNL', 'WMK', 'BRG', 'PEO'], desc: 'Kem hạt dẻ cười, kẹo bông và kem tươi.', macerationWeeks: 3 },

    // --- BDK PARFUMS ---
    { id: 'BDK_GC', brand: 'BDK Parfums', name: 'Gris Charnel', gender: 'Unisex', notes: ['SDW', 'GTE', 'VET', 'CDW'], desc: 'Trà đen, quả sung, bạch đậu khấu và gỗ đàn hương.', macerationWeeks: 4 },
    
    // --- TIZIANA TERENZI ---
    { id: 'TT_KIR', brand: 'Tiziana Terenzi', name: 'Kirke', gender: 'Unisex', notes: ['LMN', 'VNL', 'WMK', 'PAT'], desc: 'Giỏ trái cây nhiệt đới (Chanh dây, Đào) và xạ hương.', macerationWeeks: 4 },

    // --- CLIVE CHRISTIAN ---
    { id: 'CC_BA', brand: 'Clive Christian', name: 'Blonde Amber', gender: 'Unisex', notes: ['AMB', 'VNL', 'CDW', 'BPP'], desc: 'Hổ phách vàng, thuốc lá và trái cây khô. Xa xỉ.', macerationWeeks: 6 },

    // --- OTHERS ---
    { id: 'V_R_SB', brand: 'Viktor&Rolf', name: 'Spicebomb Extreme', gender: 'Male', notes: ['BPP', 'LAV', 'VNL', 'AMB'], desc: 'Thuốc lá, thì là, tiêu đen và vani.', macerationWeeks: 4 },
    { id: 'AZ_MW', brand: 'Azzaro', name: 'The Most Wanted', gender: 'Male', notes: ['AMB', 'VNL', 'GTE'], desc: 'Kẹo bơ cứng, bạch đậu khấu và gỗ hổ phách.', macerationWeeks: 4 },
    { id: 'MC_OH', brand: 'Maison Crivelli', name: 'Oud Maracujá', gender: 'Unisex', notes: ['LTH', 'PAT', 'AMB', 'BPP'], desc: 'Chanh dây, trầm hương và da thuộc. Độc đáo.', macerationWeeks: 5 },
    { id: 'MOS_TB', brand: 'Moschino', name: 'Toy Boy', gender: 'Male', notes: ['ROS', 'BPP', 'VET', 'SDW'], desc: 'Hoa hồng, tiêu hồng và gỗ đàn hương.', macerationWeeks: 3 }
];
