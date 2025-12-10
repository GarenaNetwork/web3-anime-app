export type Clan = "crimson-eye" | "spiral-seal" | "white-iris" | "shade-weaver" | "tech-ninja" | "leafborne" | "frost-veil";
export type Rarity = "common" | "rare" | "epic" | "legendary" | "mythic";
export type Personality = "tranquil-reflector" | "passionate-igniter" | "lost-heir" | "unbound-nomad" | "ancient-witness";
export type ChakraElement = "fire" | "memory" | "wind" | "vitality" | "light" | "ice" | "shadow" | "psychic" | "lightning" | "innovation" | "nature" | "spirit" | "astral" | "void";

export interface Character {
  id: string;
  name: string;
  clan: Clan;
  kanji: string;
  chakraElements: ChakraElement[];
  rarity: Rarity;
  personality: Personality;
  description: string;
  abilities: string[];
  portraitUrl?: string;
}

// Clan metadata
export const clanInfo: Record<Clan, { name: string; kanji: string; color: string; glowColor: string }> = {
  "crimson-eye": { name: "Crimson-Eye Clan", kanji: "紅眼", color: "hsl(0, 75%, 50%)", glowColor: "hsl(10, 90%, 60%)" },
  "spiral-seal": { name: "Spiral-Seal Clan", kanji: "螺旋封", color: "hsl(45, 90%, 55%)", glowColor: "hsl(50, 95%, 65%)" },
  "white-iris": { name: "White-Iris Clan", kanji: "白彩", color: "hsl(200, 30%, 90%)", glowColor: "hsl(180, 20%, 95%)" },
  "shade-weaver": { name: "Shade-Weaver Clan", kanji: "影織", color: "hsl(280, 60%, 50%)", glowColor: "hsl(290, 70%, 60%)" },
  "tech-ninja": { name: "Tech-Ninja Clan", kanji: "技忍", color: "hsl(200, 90%, 55%)", glowColor: "hsl(210, 95%, 65%)" },
  "leafborne": { name: "Leafborne Clan", kanji: "葉生", color: "hsl(38, 80%, 50%)", glowColor: "hsl(45, 90%, 60%)" },
  "frost-veil": { name: "Frost-Veil Clan", kanji: "霜幕", color: "hsl(270, 30%, 75%)", glowColor: "hsl(260, 40%, 80%)" },
};

export const rarityInfo: Record<Rarity, { label: string; color: string; glowIntensity: number }> = {
  common: { label: "Common", color: "hsl(0, 0%, 70%)", glowIntensity: 0.3 },
  rare: { label: "Rare", color: "hsl(210, 80%, 60%)", glowIntensity: 0.5 },
  epic: { label: "Epic", color: "hsl(280, 70%, 60%)", glowIntensity: 0.7 },
  legendary: { label: "Legendary", color: "hsl(45, 90%, 55%)", glowIntensity: 0.85 },
  mythic: { label: "Mythic", color: "hsl(0, 80%, 55%)", glowIntensity: 1 },
};

// Full character database - 100 characters
export const characters: Character[] = [
  // ========== CRIMSON-EYE CLAN (20) ==========
  { id: "ce-001", name: "Kaen", clan: "crimson-eye", kanji: "火炎", chakraElements: ["fire", "memory"], rarity: "legendary", personality: "passionate-igniter", description: "The Flame of Eternal Memory. His crimson eyes have witnessed a thousand sunsets, each one burning into his soul.", abilities: ["Memory Flame Jutsu", "Crimson Gaze", "Ember Walk"] },
  { id: "ce-002", name: "Rina", clan: "crimson-eye", kanji: "燐", chakraElements: ["fire", "memory"], rarity: "epic", personality: "tranquil-reflector", description: "A quiet flame that burns eternally. She reads the emotional imprints of fallen warriors.", abilities: ["Soul Reading", "Phantom Flame", "Memory Seal"] },
  { id: "ce-003", name: "Arashi", clan: "crimson-eye", kanji: "嵐", chakraElements: ["fire", "memory"], rarity: "rare", personality: "passionate-igniter", description: "Storm of crimson fury. His rage fuels flames that consume all illusions.", abilities: ["Rage Burst", "Crimson Storm", "Truth Flame"] },
  { id: "ce-004", name: "Homura", clan: "crimson-eye", kanji: "焔", chakraElements: ["fire", "memory"], rarity: "mythic", personality: "ancient-witness", description: "The Living Ember. Said to have existed since the First Autumn, carrying memories of the original shinobi.", abilities: ["Eternal Flame", "Memory Cascade", "Ancestral Vision"] },
  { id: "ce-005", name: "Setsui", clan: "crimson-eye", kanji: "切水", chakraElements: ["fire", "memory"], rarity: "common", personality: "lost-heir", description: "Struggling to control the memories that flood his vision. Each flame reveals painful truths.", abilities: ["Flicker Step", "Ember Shield", "Memory Fragment"] },
  { id: "ce-006", name: "Akane", clan: "crimson-eye", kanji: "茜", chakraElements: ["fire", "memory"], rarity: "rare", personality: "tranquil-reflector", description: "Her eyes glow like sunset. She preserves the memories of those who wish to be remembered.", abilities: ["Sunset Gaze", "Memory Archive", "Warm Embrace"] },
  { id: "ce-007", name: "Guren", clan: "crimson-eye", kanji: "紅蓮", chakraElements: ["fire", "memory"], rarity: "epic", personality: "passionate-igniter", description: "Crimson lotus warrior. His flames bloom like deadly flowers in battle.", abilities: ["Lotus Flame", "Petal Storm", "Burning Memory"] },
  { id: "ce-008", name: "Hinoki", clan: "crimson-eye", kanji: "檜", chakraElements: ["fire", "memory"], rarity: "common", personality: "lost-heir", description: "Young and uncertain, but her latent power hints at a great destiny.", abilities: ["Spark Touch", "Memory Whisper", "Heat Sense"] },
  { id: "ce-009", name: "Suzaku", clan: "crimson-eye", kanji: "朱雀", chakraElements: ["fire", "memory"], rarity: "legendary", personality: "passionate-igniter", description: "Named after the Vermillion Bird. His flames can resurrect forgotten memories.", abilities: ["Phoenix Rise", "Vermillion Storm", "Memory Rebirth"] },
  { id: "ce-010", name: "Enka", clan: "crimson-eye", kanji: "炎歌", chakraElements: ["fire", "memory"], rarity: "rare", personality: "tranquil-reflector", description: "She sings ballads of flame, each note carrying ancestral memories.", abilities: ["Flame Song", "Echo Memory", "Harmony Blaze"] },
  { id: "ce-011", name: "Rekka", clan: "crimson-eye", kanji: "烈火", chakraElements: ["fire", "memory"], rarity: "common", personality: "passionate-igniter", description: "Fierce and untamed. His flames burn without discipline but with raw power.", abilities: ["Wild Fire", "Rage Burst", "Scorched Memory"] },
  { id: "ce-012", name: "Tobira", clan: "crimson-eye", kanji: "扉", chakraElements: ["fire", "memory"], rarity: "epic", personality: "ancient-witness", description: "Guardian of the Gate of Memories. Only she can open the path to forgotten truths.", abilities: ["Gate Opening", "Memory Path", "Threshold Flame"] },
  { id: "ce-013", name: "Kasumi", clan: "crimson-eye", kanji: "霞", chakraElements: ["fire", "memory"], rarity: "common", personality: "unbound-nomad", description: "A wandering flame, drifting like mist. She collects memories from distant lands.", abilities: ["Mist Walk", "Distant Memory", "Ember Trail"] },
  { id: "ce-014", name: "Shakunetsu", clan: "crimson-eye", kanji: "灼熱", chakraElements: ["fire", "memory"], rarity: "rare", personality: "passionate-igniter", description: "The Scorching One. His presence alone causes temperatures to rise.", abilities: ["Heat Aura", "Melting Touch", "Searing Memory"] },
  { id: "ce-015", name: "Moyuru", clan: "crimson-eye", kanji: "燃", chakraElements: ["fire", "memory"], rarity: "common", personality: "lost-heir", description: "Still learning to control his inner flame. His potential remains untapped.", abilities: ["Inner Fire", "Memory Spark", "Ember Breath"] },
  { id: "ce-016", name: "Kagura", clan: "crimson-eye", kanji: "神楽", chakraElements: ["fire", "memory"], rarity: "epic", personality: "tranquil-reflector", description: "Performs sacred dances that channel ancestral flames.", abilities: ["Sacred Dance", "Ritual Flame", "Memory Offering"] },
  { id: "ce-017", name: "Netsu", clan: "crimson-eye", kanji: "熱", chakraElements: ["fire", "memory"], rarity: "rare", personality: "passionate-igniter", description: "Pure thermal energy made manifest. His passion burns brighter than any star.", abilities: ["Thermal Burst", "Passion Flame", "Heat Memory"] },
  { id: "ce-018", name: "Hibana", clan: "crimson-eye", kanji: "火花", chakraElements: ["fire", "memory"], rarity: "common", personality: "unbound-nomad", description: "A spark that travels on autumn winds, lighting memories wherever she goes.", abilities: ["Spark Travel", "Wind Ember", "Memory Light"] },
  { id: "ce-019", name: "Moeru", clan: "crimson-eye", kanji: "燃える", chakraElements: ["fire", "memory"], rarity: "rare", personality: "lost-heir", description: "The burning heir. He must prove himself worthy of his clan's legacy.", abilities: ["Proving Flame", "Legacy Burn", "Memory Test"] },
  { id: "ce-020", name: "Kouen", clan: "crimson-eye", kanji: "紅炎", chakraElements: ["fire", "memory"], rarity: "common", personality: "tranquil-reflector", description: "Quiet but observant. His crimson flames illuminate hidden truths.", abilities: ["Truth Light", "Silent Flame", "Hidden Memory"] },

  // ========== SPIRAL-SEAL CLAN (18) ==========
  { id: "ss-001", name: "Hikari", clan: "spiral-seal", kanji: "光", chakraElements: ["wind", "vitality"], rarity: "legendary", personality: "tranquil-reflector", description: "Light of the Sealing Arts. Her spirals contain infinite wisdom.", abilities: ["Infinity Seal", "Light Binding", "Vitality Surge"] },
  { id: "ss-002", name: "Senta", clan: "spiral-seal", kanji: "旋太", chakraElements: ["wind", "vitality"], rarity: "epic", personality: "passionate-igniter", description: "Master of the Great Spiral. His seals can bind even the mightiest chakra beasts.", abilities: ["Great Spiral", "Beast Binding", "Chaos Control"] },
  { id: "ss-003", name: "Maren", clan: "spiral-seal", kanji: "魔蓮", chakraElements: ["wind", "vitality"], rarity: "rare", personality: "lost-heir", description: "Lotus of Sealing. She struggles with the weight of her clan's expectations.", abilities: ["Lotus Seal", "Spiral Defense", "Inner Peace"] },
  { id: "ss-004", name: "Uzuka", clan: "spiral-seal", kanji: "渦花", chakraElements: ["wind", "vitality"], rarity: "mythic", personality: "ancient-witness", description: "The Whirlpool Flower. Her existence predates written history.", abilities: ["Primordial Spiral", "Time Seal", "Ancient Binding"] },
  { id: "ss-005", name: "Tatsumaki", clan: "spiral-seal", kanji: "竜巻", chakraElements: ["wind", "vitality"], rarity: "epic", personality: "passionate-igniter", description: "The Tornado. His seals spin with devastating force.", abilities: ["Tornado Seal", "Wind Prison", "Vitality Drain"] },
  { id: "ss-006", name: "Rasen", clan: "spiral-seal", kanji: "螺旋", chakraElements: ["wind", "vitality"], rarity: "rare", personality: "tranquil-reflector", description: "Pure spiral essence. He meditates to perfect his sealing techniques.", abilities: ["Pure Spiral", "Meditation Seal", "Calm Center"] },
  { id: "ss-007", name: "Kazehana", clan: "spiral-seal", kanji: "風花", chakraElements: ["wind", "vitality"], rarity: "common", personality: "unbound-nomad", description: "Wind flower wanderer. She seals memories of places she visits.", abilities: ["Travel Seal", "Wind Memory", "Flower Mark"] },
  { id: "ss-008", name: "Uzu", clan: "spiral-seal", kanji: "渦", chakraElements: ["wind", "vitality"], rarity: "rare", personality: "lost-heir", description: "Young whirlpool. His seals are chaotic but powerful.", abilities: ["Chaos Spiral", "Wild Seal", "Untamed Wind"] },
  { id: "ss-009", name: "Fuuin", clan: "spiral-seal", kanji: "封印", chakraElements: ["wind", "vitality"], rarity: "legendary", personality: "tranquil-reflector", description: "The Seal Master. His name literally means sealing.", abilities: ["Master Seal", "Absolute Binding", "Seal of Life"] },
  { id: "ss-010", name: "Makiko", clan: "spiral-seal", kanji: "巻子", chakraElements: ["wind", "vitality"], rarity: "common", personality: "passionate-igniter", description: "Scroll keeper. She guards the ancient sealing scrolls.", abilities: ["Scroll Summon", "Written Seal", "Archive Spiral"] },
  { id: "ss-011", name: "Senpu", clan: "spiral-seal", kanji: "旋風", chakraElements: ["wind", "vitality"], rarity: "epic", personality: "unbound-nomad", description: "The Whirlwind. He travels on spiral winds.", abilities: ["Wind Ride", "Spiral Travel", "Storm Seal"] },
  { id: "ss-012", name: "Inori", clan: "spiral-seal", kanji: "祈り", chakraElements: ["wind", "vitality"], rarity: "common", personality: "tranquil-reflector", description: "Her seals are prayers made manifest.", abilities: ["Prayer Seal", "Blessed Spiral", "Holy Binding"] },
  { id: "ss-013", name: "Kamaitachi", clan: "spiral-seal", kanji: "鎌鼬", chakraElements: ["wind", "vitality"], rarity: "rare", personality: "passionate-igniter", description: "Wind scythe warrior. His seals cut through any defense.", abilities: ["Cutting Spiral", "Wind Blade", "Sharp Seal"] },
  { id: "ss-014", name: "Meguri", clan: "spiral-seal", kanji: "巡り", chakraElements: ["wind", "vitality"], rarity: "common", personality: "lost-heir", description: "Cycle keeper. She understands the spiral of life and death.", abilities: ["Cycle Seal", "Rebirth Spiral", "Life Wind"] },
  { id: "ss-015", name: "Haruka", clan: "spiral-seal", kanji: "遥", chakraElements: ["wind", "vitality"], rarity: "rare", personality: "unbound-nomad", description: "Distant wind. Her seals reach across great distances.", abilities: ["Long Seal", "Distant Binding", "Far Wind"] },
  { id: "ss-016", name: "Nagare", clan: "spiral-seal", kanji: "流れ", chakraElements: ["wind", "vitality"], rarity: "common", personality: "tranquil-reflector", description: "The Flow. He moves like water in wind.", abilities: ["Flow Seal", "Current Spiral", "Stream Binding"] },
  { id: "ss-017", name: "Tsumuri", clan: "spiral-seal", kanji: "螺", chakraElements: ["wind", "vitality"], rarity: "epic", personality: "ancient-witness", description: "Shell spiral sage. Ancient wisdom coils within.", abilities: ["Shell Defense", "Ancient Spiral", "Wisdom Seal"] },
  { id: "ss-018", name: "Kaze", clan: "spiral-seal", kanji: "風", chakraElements: ["wind", "vitality"], rarity: "common", personality: "passionate-igniter", description: "Pure wind element. Simple but effective seals.", abilities: ["Wind Seal", "Breeze Binding", "Gust Spiral"] },

  // ========== WHITE-IRIS CLAN (16) ==========
  { id: "wi-001", name: "Sora", clan: "white-iris", kanji: "空", chakraElements: ["light", "ice"], rarity: "legendary", personality: "tranquil-reflector", description: "Sky-seer. Her pale eyes can perceive chakra across vast distances.", abilities: ["Heaven Sight", "Chakra Pulse", "Gentle Fist"] },
  { id: "wi-002", name: "Tensa", clan: "white-iris", kanji: "転差", chakraElements: ["light", "ice"], rarity: "epic", personality: "passionate-igniter", description: "Heavenly spin. His Eight Trigrams technique is unmatched.", abilities: ["Eight Trigrams", "Rotation Defense", "Palm Strike"] },
  { id: "wi-003", name: "Reimi", clan: "white-iris", kanji: "冷美", chakraElements: ["light", "ice"], rarity: "rare", personality: "lost-heir", description: "Cold beauty. She hides deep emotions behind frozen grace.", abilities: ["Ice Palm", "Frozen Heart", "Crystal Sight"] },
  { id: "wi-004", name: "Hado", clan: "white-iris", kanji: "波動", chakraElements: ["light", "ice"], rarity: "mythic", personality: "ancient-witness", description: "Wave motion master. His attacks ripple through time itself.", abilities: ["Time Wave", "Eternal Palm", "Ancestral Strike"] },
  { id: "wi-005", name: "Shirayuki", clan: "white-iris", kanji: "白雪", chakraElements: ["light", "ice"], rarity: "epic", personality: "tranquil-reflector", description: "White snow princess. Her chakra is pure as fresh snowfall.", abilities: ["Snow Palm", "Pure Strike", "Crystal Defense"] },
  { id: "wi-006", name: "Byakuya", clan: "white-iris", kanji: "白夜", chakraElements: ["light", "ice"], rarity: "legendary", personality: "passionate-igniter", description: "White night warrior. He fights with honor absolute.", abilities: ["Night Strike", "Honor Bound", "Moonlight Palm"] },
  { id: "wi-007", name: "Ginrei", clan: "white-iris", kanji: "銀嶺", chakraElements: ["light", "ice"], rarity: "rare", personality: "tranquil-reflector", description: "Silver peak. Calm as a mountain, sharp as ice.", abilities: ["Mountain Stance", "Peak Strike", "Frozen Summit"] },
  { id: "wi-008", name: "Kohaku", clan: "white-iris", kanji: "琥珀", chakraElements: ["light", "ice"], rarity: "common", personality: "lost-heir", description: "Amber light. Warmth hidden within cold exterior.", abilities: ["Warm Light", "Gentle Touch", "Inner Flame"] },
  { id: "wi-009", name: "Setsugetsu", clan: "white-iris", kanji: "雪月", chakraElements: ["light", "ice"], rarity: "rare", personality: "unbound-nomad", description: "Snow moon wanderer. She seeks her own path.", abilities: ["Moon Walk", "Snow Step", "Free Spirit"] },
  { id: "wi-010", name: "Hakurei", clan: "white-iris", kanji: "白零", chakraElements: ["light", "ice"], rarity: "common", personality: "tranquil-reflector", description: "White zero. He starts each battle fresh.", abilities: ["Clean Slate", "Zero Point", "White Palm"] },
  { id: "wi-011", name: "Tsubaki", clan: "white-iris", kanji: "椿", chakraElements: ["light", "ice"], rarity: "epic", personality: "passionate-igniter", description: "Camellia warrior. Beauty and lethality combined.", abilities: ["Flower Strike", "Petal Defense", "Blooming Palm"] },
  { id: "wi-012", name: "Miyuki", clan: "white-iris", kanji: "深雪", chakraElements: ["light", "ice"], rarity: "common", personality: "lost-heir", description: "Deep snow. Still finding her way.", abilities: ["Deep Freeze", "Snow Burial", "Cold Touch"] },
  { id: "wi-013", name: "Shirogane", clan: "white-iris", kanji: "白銀", chakraElements: ["light", "ice"], rarity: "rare", personality: "tranquil-reflector", description: "Silver white. Noble bearing and precise strikes.", abilities: ["Silver Strike", "Noble Palm", "Pure Defense"] },
  { id: "wi-014", name: "Fuyu", clan: "white-iris", kanji: "冬", chakraElements: ["light", "ice"], rarity: "common", personality: "unbound-nomad", description: "Winter personified. Cold but fair.", abilities: ["Winter Touch", "Frost Palm", "Season Change"] },
  { id: "wi-015", name: "Kiyomi", clan: "white-iris", kanji: "清美", chakraElements: ["light", "ice"], rarity: "rare", personality: "passionate-igniter", description: "Pure beauty. Her clarity of purpose is absolute.", abilities: ["Pure Strike", "Clear Vision", "Beauty Palm"] },
  { id: "wi-016", name: "Akira", clan: "white-iris", kanji: "明", chakraElements: ["light", "ice"], rarity: "common", personality: "tranquil-reflector", description: "Bright one. Illuminates the path forward.", abilities: ["Light Path", "Bright Palm", "Clear Way"] },

  // ========== SHADE-WEAVER CLAN (15) ==========
  { id: "sw-001", name: "Kurai", clan: "shade-weaver", kanji: "暗い", chakraElements: ["shadow", "psychic"], rarity: "legendary", personality: "tranquil-reflector", description: "The Dark One. Shadows bend to his will without question.", abilities: ["Shadow Possession", "Dark Binding", "Memory Veil"] },
  { id: "sw-002", name: "Yurei", clan: "shade-weaver", kanji: "幽霊", chakraElements: ["shadow", "psychic"], rarity: "epic", personality: "ancient-witness", description: "Ghost walker. She exists between life and shadow.", abilities: ["Ghost Step", "Spirit Walk", "Phantom Strike"] },
  { id: "sw-003", name: "Zento", clan: "shade-weaver", kanji: "禅闘", chakraElements: ["shadow", "psychic"], rarity: "rare", personality: "unbound-nomad", description: "Zen fighter. His shadows move with meditative calm.", abilities: ["Zen Shadow", "Calm Dark", "Peaceful Strike"] },
  { id: "sw-004", name: "Shira", clan: "shade-weaver", kanji: "刺羅", chakraElements: ["shadow", "psychic"], rarity: "mythic", personality: "lost-heir", description: "Thorn shadow. The weight of her legacy pierces deep.", abilities: ["Thorn Bind", "Shadow Pierce", "Memory Stab"] },
  { id: "sw-005", name: "Ankoku", clan: "shade-weaver", kanji: "暗黒", chakraElements: ["shadow", "psychic"], rarity: "epic", personality: "passionate-igniter", description: "Darkness incarnate. His rage fuels absolute shadow.", abilities: ["Dark Fury", "Black Rage", "Shadow Storm"] },
  { id: "sw-006", name: "Kageboushi", clan: "shade-weaver", kanji: "影法師", chakraElements: ["shadow", "psychic"], rarity: "rare", personality: "tranquil-reflector", description: "Shadow master. He teaches the art of darkness.", abilities: ["Shadow Teach", "Dark Wisdom", "Master Bind"] },
  { id: "sw-007", name: "Yami", clan: "shade-weaver", kanji: "闇", chakraElements: ["shadow", "psychic"], rarity: "common", personality: "unbound-nomad", description: "Pure darkness. Simple and effective shadow arts.", abilities: ["Dark Touch", "Night Walk", "Shadow Step"] },
  { id: "sw-008", name: "Kurayami", clan: "shade-weaver", kanji: "暗闘", chakraElements: ["shadow", "psychic"], rarity: "legendary", personality: "ancient-witness", description: "Darkness battle. Ancient combat techniques preserved.", abilities: ["Ancient Dark", "Old Shadow", "Primeval Strike"] },
  { id: "sw-009", name: "Meimu", clan: "shade-weaver", kanji: "冥夢", chakraElements: ["shadow", "psychic"], rarity: "rare", personality: "lost-heir", description: "Dark dream. Her shadows invade sleep.", abilities: ["Dream Walk", "Night Terror", "Shadow Sleep"] },
  { id: "sw-010", name: "Kagerou", clan: "shade-weaver", kanji: "陽炎", chakraElements: ["shadow", "psychic"], rarity: "common", personality: "passionate-igniter", description: "Heat haze. Illusions shimmer in shadow.", abilities: ["Mirage Strike", "Heat Shadow", "Shimmer Step"] },
  { id: "sw-011", name: "Shinobu", clan: "shade-weaver", kanji: "忍", chakraElements: ["shadow", "psychic"], rarity: "epic", personality: "tranquil-reflector", description: "Endurance. She waits in shadow patiently.", abilities: ["Patient Strike", "Shadow Wait", "Silent Kill"] },
  { id: "sw-012", name: "Nozomi", clan: "shade-weaver", kanji: "望", chakraElements: ["shadow", "psychic"], rarity: "common", personality: "lost-heir", description: "Hope in darkness. Light within shadow.", abilities: ["Dark Hope", "Shadow Light", "Inner Glow"] },
  { id: "sw-013", name: "Kurohime", clan: "shade-weaver", kanji: "黒姫", chakraElements: ["shadow", "psychic"], rarity: "rare", personality: "passionate-igniter", description: "Black princess. Royalty of shadows.", abilities: ["Royal Dark", "Princess Strike", "Noble Shadow"] },
  { id: "sw-014", name: "Yamikumo", clan: "shade-weaver", kanji: "闇雲", chakraElements: ["shadow", "psychic"], rarity: "common", personality: "unbound-nomad", description: "Dark cloud. Drifting shadow.", abilities: ["Cloud Step", "Drift Dark", "Shadow Float"] },
  { id: "sw-015", name: "Anei", clan: "shade-weaver", kanji: "暗影", chakraElements: ["shadow", "psychic"], rarity: "rare", personality: "tranquil-reflector", description: "Dark shadow. Double darkness mastery.", abilities: ["Double Dark", "Shadow Echo", "Dark Mirror"] },

  // ========== TECH-NINJA CLAN (15) ==========
  { id: "tn-001", name: "Kei", clan: "tech-ninja", kanji: "計", chakraElements: ["lightning", "innovation"], rarity: "legendary", personality: "tranquil-reflector", description: "The Calculator. His mind processes combat like data streams.", abilities: ["Circuit Fusion", "Data Analysis", "Tech Strike"] },
  { id: "tn-002", name: "Nova", clan: "tech-ninja", kanji: "新星", chakraElements: ["lightning", "innovation"], rarity: "epic", personality: "passionate-igniter", description: "New star. Her innovations outpace all others.", abilities: ["Star Burst", "Innovation Surge", "New Tech"] },
  { id: "tn-003", name: "Kuroto", clan: "tech-ninja", kanji: "黒斗", chakraElements: ["lightning", "innovation"], rarity: "rare", personality: "lost-heir", description: "Black tech. Experiments gone wrong haunt him.", abilities: ["Dark Circuit", "Failed Tech", "Recovery Mode"] },
  { id: "tn-004", name: "Rinze", clan: "tech-ninja", kanji: "凛瀬", chakraElements: ["lightning", "innovation"], rarity: "mythic", personality: "ancient-witness", description: "Cold current. Ancient tech rediscovered and mastered.", abilities: ["Ancient Circuit", "Primordial Tech", "Original Code"] },
  { id: "tn-005", name: "Denkou", clan: "tech-ninja", kanji: "電光", chakraElements: ["lightning", "innovation"], rarity: "epic", personality: "passionate-igniter", description: "Electric light. His circuits glow with raw power.", abilities: ["Thunder Strike", "Electric Surge", "Storm Circuit"] },
  { id: "tn-006", name: "Raijin", clan: "tech-ninja", kanji: "雷神", chakraElements: ["lightning", "innovation"], rarity: "legendary", personality: "passionate-igniter", description: "Thunder god tech. Divine power channeled through circuits.", abilities: ["God Circuit", "Divine Strike", "Holy Tech"] },
  { id: "tn-007", name: "Hikaru", clan: "tech-ninja", kanji: "光", chakraElements: ["lightning", "innovation"], rarity: "rare", personality: "tranquil-reflector", description: "Light tech. Calm data analyst processing information.", abilities: ["Light Circuit", "Data Sync", "Analysis Mode"] },
  { id: "tn-008", name: "Volt", clan: "tech-ninja", kanji: "電圧", chakraElements: ["lightning", "innovation"], rarity: "common", personality: "passionate-igniter", description: "Voltage surge. Energetic and unpredictable.", abilities: ["Volt Control", "Power Flow", "Electric Manage"] },
  { id: "tn-009", name: "Cipher", clan: "tech-ninja", kanji: "暗号", chakraElements: ["lightning", "innovation"], rarity: "rare", personality: "unbound-nomad", description: "Code breaker. Hacker of chakra systems.", abilities: ["Decrypt", "System Hack", "Code Strike"] },
  { id: "tn-010", name: "Tetsu", clan: "tech-ninja", kanji: "鉄", chakraElements: ["lightning", "innovation"], rarity: "epic", personality: "tranquil-reflector", description: "Iron engineer. Veteran builder of tech weapons.", abilities: ["Iron Build", "Tech Forge", "Metal Strike"] },
  { id: "tn-011", name: "Pulse", clan: "tech-ninja", kanji: "脈", chakraElements: ["lightning", "innovation"], rarity: "rare", personality: "passionate-igniter", description: "Energy pulse. Combat medic with healing tech.", abilities: ["Heal Pulse", "Energy Wave", "Med Circuit"] },
  { id: "tn-012", name: "Byakko", clan: "tech-ninja", kanji: "白虎", chakraElements: ["lightning", "innovation"], rarity: "epic", personality: "passionate-igniter", description: "White tiger tech. Prototype tester extraordinaire.", abilities: ["Proto Strike", "Test Mode", "Tiger Circuit"] },
  { id: "tn-013", name: "Surge", clan: "tech-ninja", kanji: "波動", chakraElements: ["lightning", "innovation"], rarity: "rare", personality: "passionate-igniter", description: "Power surge. Aggressive dual chakra-saber wielder.", abilities: ["Dual Strike", "Surge Mode", "Power Blast"] },
  { id: "tn-014", name: "Zero", clan: "tech-ninja", kanji: "零", chakraElements: ["lightning", "innovation"], rarity: "rare", personality: "tranquil-reflector", description: "Zero point. Cold assassin specialist.", abilities: ["Zero Strike", "Silent Kill", "Null Circuit"] },
  { id: "tn-015", name: "Omega", clan: "tech-ninja", kanji: "終", chakraElements: ["lightning", "innovation"], rarity: "legendary", personality: "ancient-witness", description: "The End. Legendary clan leader with ultimate tech mastery.", abilities: ["Final Strike", "Omega Circuit", "End Protocol"] },

  // ========== LEAFBORNE CLAN (10) ==========
  { id: "lb-001", name: "Hana", clan: "leafborne", kanji: "花", chakraElements: ["nature", "spirit"], rarity: "legendary", personality: "tranquil-reflector", description: "The Flower. Her healing leaves can mend any wound.", abilities: ["Healing Leaf", "Flower Bloom", "Spirit Mend"] },
  { id: "lb-002", name: "Jorei", clan: "leafborne", kanji: "浄霊", chakraElements: ["nature", "spirit"], rarity: "epic", personality: "ancient-witness", description: "Spirit purifier. Ancient cleansing rituals preserved.", abilities: ["Spirit Cleanse", "Pure Leaf", "Ancient Heal"] },
  { id: "lb-003", name: "Namu", clan: "leafborne", kanji: "南無", chakraElements: ["nature", "spirit"], rarity: "rare", personality: "tranquil-reflector", description: "Prayer healer. Her leaves carry blessings.", abilities: ["Blessed Leaf", "Prayer Heal", "Holy Nature"] },
  { id: "lb-004", name: "Kira", clan: "leafborne", kanji: "綺羅", chakraElements: ["nature", "spirit"], rarity: "epic", personality: "passionate-igniter", description: "Young apprentice. Eager to learn the healing arts.", abilities: ["Nature Touch", "Apprentice Heal", "Spirit Learn"] },
  { id: "lb-005", name: "Momiji", clan: "leafborne", kanji: "紅葉", chakraElements: ["nature", "spirit"], rarity: "mythic", personality: "tranquil-reflector", description: "Elder priestess. The autumn season personified.", abilities: ["Autumn Touch", "Maple Heal", "Season Spirit"] },
  { id: "lb-006", name: "Tsubasa", clan: "leafborne", kanji: "翼", chakraElements: ["nature", "spirit"], rarity: "rare", personality: "unbound-nomad", description: "Nature researcher. Herbalist exploring botanical secrets.", abilities: ["Herb Touch", "Research Mode", "Nature Study"] },
  { id: "lb-007", name: "Kohana", clan: "leafborne", kanji: "小花", chakraElements: ["nature", "spirit"], rarity: "epic", personality: "tranquil-reflector", description: "Spirit walker. Medium between worlds.", abilities: ["Spirit Walk", "Ethereal Touch", "Medium Mode"] },
  { id: "lb-008", name: "Mori", clan: "leafborne", kanji: "森", chakraElements: ["nature", "spirit"], rarity: "rare", personality: "passionate-igniter", description: "Forest guardian. Nature warrior protecting sacred groves.", abilities: ["Forest Strike", "Guardian Mode", "Nature Armor"] },
  { id: "lb-009", name: "Aki", clan: "leafborne", kanji: "秋", chakraElements: ["nature", "spirit"], rarity: "legendary", personality: "ancient-witness", description: "The Oracle. Ancient seer with prophecy powers.", abilities: ["Future Sight", "Oracle Vision", "Prophecy Touch"] },
  { id: "lb-010", name: "Shinrin", clan: "leafborne", kanji: "森林", chakraElements: ["nature", "spirit"], rarity: "mythic", personality: "ancient-witness", description: "Grand Sage. Legendary patriarch with profound nature wisdom.", abilities: ["Forest Command", "Sage Touch", "Nature Mastery"] },

  // ========== FROST-VEIL CLAN (6 LEGENDARY) ==========
  { id: "fv-001", name: "Lirion", clan: "frost-veil", kanji: "零音", chakraElements: ["astral", "void"], rarity: "mythic", personality: "ancient-witness", description: "Zero Sound. The silence between worlds. His presence echoes across dimensions.", abilities: ["Void Echo", "Astral Walk", "Dimension Shift"] },
  { id: "fv-002", name: "Miza", clan: "frost-veil", kanji: "深座", chakraElements: ["astral", "void"], rarity: "legendary", personality: "tranquil-reflector", description: "Deep Seat. She meditates between realities, maintaining cosmic balance.", abilities: ["Reality Anchor", "Cosmic Calm", "Void Meditation"] },
  { id: "fv-003", name: "Aion", clan: "frost-veil", kanji: "永遠", chakraElements: ["astral", "void"], rarity: "mythic", personality: "ancient-witness", description: "Eternity. He has witnessed every autumn since the beginning.", abilities: ["Time Sight", "Eternal Watch", "Infinite Memory"] },
  { id: "fv-004", name: "Euza", clan: "frost-veil", kanji: "幽座", chakraElements: ["astral", "void"], rarity: "legendary", personality: "lost-heir", description: "Phantom Seat. Struggling with the burden of cosmic knowledge.", abilities: ["Phantom Form", "Astral Burden", "Void Weight"] },
  { id: "fv-005", name: "Seiren", clan: "frost-veil", kanji: "星蓮", chakraElements: ["astral", "void"], rarity: "mythic", personality: "tranquil-reflector", description: "Star Lotus. Galaxies bloom in her eyes when she channels astral chakra.", abilities: ["Galaxy Bloom", "Star Walk", "Cosmic Lotus"] },
  { id: "fv-006", name: "Kosmoria", clan: "frost-veil", kanji: "宇宙", chakraElements: ["astral", "void"], rarity: "mythic", personality: "ancient-witness", description: "The Cosmos. Supreme mythic being embodying Astral Chakra balance itself.", abilities: ["Infinite Loop", "Cosmos Master", "Eternal Autumn"] },
];

export const getCharactersByClan = (clan: Clan): Character[] => {
  return characters.filter(c => c.clan === clan);
};

export const getCharactersByRarity = (rarity: Rarity): Character[] => {
  return characters.filter(c => c.rarity === rarity);
};

export const getCharacterById = (id: string): Character | undefined => {
  return characters.find(c => c.id === id);
};