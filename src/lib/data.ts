export type Faction = "Elyos" | "Asmodian" | "Any";
export type ProductType = "account" | "item" | "kinah" | "other";

export interface Agent {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  totalSales: number;
  successRate: number;
  joinDate: string;
  bio: string;
  credits: CreditLog[];
}

export interface CreditLog {
  id: string;
  date: string;
  type: "sale" | "review" | "refund";
  description: string;
  amount?: number;
  buyer?: string;
  rating?: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  type: ProductType;
  faction: Faction;
  server: string;
  class?: string;
  level?: number;
  image: string;
  agentId: string;
  status: "available" | "sold" | "reserved";
  tags: string[];
  createdAt: string;
}

export const agents: Agent[] = [
  {
    id: "agent-1",
    name: "DaevaKing",
    avatar: "👑",
    rating: 4.95,
    totalSales: 187,
    successRate: 99.2,
    joinDate: "2026-10-08",
    bio: "ขายไอดีและไอเทม Aion 2 มาตั้งแต่เปิดเซิร์ฟ รับประกันของแท้ ส่งไว",
    credits: [
      {
        id: "c1",
        date: "2026-12-11",
        type: "sale",
        description: "ขายไอดี Templar Lv.62 Elyos - Fregion",
        amount: 12500,
        buyer: "Player***21",
      },
      {
        id: "c2",
        date: "2026-12-10",
        type: "review",
        description: "รีวิวจากลูกค้า: ส่งไวมาก ของตรงปก ขอบคุณครับ",
        rating: 5,
        buyer: "Nong***88",
      },
      {
        id: "c3",
        date: "2026-12-09",
        type: "sale",
        description: "ขาย Kinah 50M - Global",
        amount: 3200,
        buyer: "Game***45",
      },
      {
        id: "c4",
        date: "2026-12-08",
        type: "sale",
        description: "ขายชุด Wings + Armor Set Unique",
        amount: 8900,
        buyer: "Sky***99",
      },
      {
        id: "c5",
        date: "2026-12-07",
        type: "review",
        description: "เอเจนต์ใจดี ตอบเร็ว แนะนำเลย",
        rating: 5,
        buyer: "Atreia***7",
      },
    ],
  },
  {
    id: "agent-2",
    name: "AsmodianShop",
    avatar: "🦇",
    rating: 4.88,
    totalSales: 94,
    successRate: 98.5,
    joinDate: "2026-10-15",
    bio: "เชี่ยวชาญฝ่าย Asmodian โดยเฉพาะ ไอดีคุณภาพสูง PvP ready",
    credits: [
      {
        id: "c6",
        date: "2026-12-11",
        type: "sale",
        description: "ขายไอดี Assassin Asmodian - KR Server",
        amount: 15800,
        buyer: "Dark***33",
      },
      {
        id: "c7",
        date: "2026-12-09",
        type: "review",
        description: "ของดีมาก แรงค์สูง คุ้มราคา",
        rating: 5,
        buyer: "PvP***01",
      },
      {
        id: "c8",
        date: "2026-12-06",
        type: "sale",
        description: "ขาย Power Shard + Enhancement Stone",
        amount: 4500,
        buyer: "Farm***12",
      },
    ],
  },
  {
    id: "agent-3",
    name: "WingTrader",
    avatar: "🪽",
    rating: 4.92,
    totalSales: 56,
    successRate: 100,
    joinDate: "2026-11-01",
    bio: "เน้นขาย Wings และ Cosmetic หายาก รับประกันแท้ 100%",
    credits: [
      {
        id: "c9",
        date: "2026-12-10",
        type: "sale",
        description: "ขาย Sweet Dreamy Cloud Wings",
        amount: 6800,
        buyer: "Cute***66",
      },
      {
        id: "c10",
        date: "2026-12-08",
        type: "review",
        description: "Wings สวยมาก ส่งเร็วสุดๆ",
        rating: 5,
        buyer: "Angel***22",
      },
    ],
  },
];

export const products: Product[] = [
  {
    id: "p1",
    title: "Templar Elyos Lv.65 - Full Gear",
    description:
      "ไอดี Templar ฝ่าย Elyos เลเวล 65 เกียร์ครบ PvE + PvP พร้อมเล่นทันที มี Wings และ Mount",
    price: 18900,
    type: "account",
    faction: "Elyos",
    server: "Fregion",
    class: "Templar",
    level: 65,
    image: "🛡️",
    agentId: "agent-1",
    status: "available",
    tags: ["PvE", "PvP", "Full Gear", "Wings"],
    createdAt: "2026-12-10",
  },
  {
    id: "p2",
    title: "Assassin Asmodian - Rank High",
    description:
      "ไอดี Assassin ฝ่าย Asmodian แรงค์สูง เหมาะกับ PvP มาก มีสกินหายาก",
    price: 24500,
    type: "account",
    faction: "Asmodian",
    server: "KR Global",
    class: "Assassin",
    level: 62,
    image: "🗡️",
    agentId: "agent-2",
    status: "available",
    tags: ["PvP", "High Rank", "Skin"],
    createdAt: "2026-12-11",
  },
  {
    id: "p3",
    title: "Kinah 100 Million",
    description: "คินา 100 ล้าน ส่งไว ภายใน 15 นาที ทุกเซิร์ฟ",
    price: 5900,
    type: "kinah",
    faction: "Any",
    server: "All Servers",
    image: "💰",
    agentId: "agent-1",
    status: "available",
    tags: ["Fast Delivery", "Safe"],
    createdAt: "2026-12-12",
  },
  {
    id: "p4",
    title: "Sweet Dreamy Cloud Wings",
    description: "Wings คอสเมติกหายาก สีฟ้าอ่อน ดูนุ่มนวล เหมาะกับตัวละครสวย ๆ",
    price: 7200,
    type: "item",
    faction: "Any",
    server: "Global",
    image: "🪽",
    agentId: "agent-3",
    status: "available",
    tags: ["Cosmetic", "Rare", "Wings"],
    createdAt: "2026-12-09",
  },
  {
    id: "p5",
    title: "Sorcerer Elyos - Magic Build",
    description: "ไอดี Sorcerer บิลด์เวทเต็ม ดาเมจสูง มีของแดงหลายชิ้น",
    price: 16500,
    type: "account",
    faction: "Elyos",
    server: "TW",
    class: "Sorcerer",
    level: 60,
    image: "✨",
    agentId: "agent-1",
    status: "reserved",
    tags: ["Magic", "Red Gear"],
    createdAt: "2026-12-08",
  },
  {
    id: "p6",
    title: "Enhancement Stone Pack x50",
    description: "แพ็คหินตีบวก 50 ชิ้น ใช้ได้ทุกอาชีพ",
    price: 2800,
    type: "item",
    faction: "Any",
    server: "All",
    image: "💎",
    agentId: "agent-2",
    status: "available",
    tags: ["Enhance", "Consumable"],
    createdAt: "2026-12-11",
  },
  {
    id: "p7",
    title: "Cleric Asmodian - Healer Pro",
    description: "ไอดี Cleric ฝ่าย Asmodian เหมาะเป็นฮีลเลอร์หลักในปาร์ตี้ มีเกียร์ครบ",
    price: 14200,
    type: "account",
    faction: "Asmodian",
    server: "Fregion",
    class: "Cleric",
    level: 63,
    image: "✝️",
    agentId: "agent-2",
    status: "available",
    tags: ["Healer", "Party"],
    createdAt: "2026-12-07",
  },
  {
    id: "p8",
    title: "Kinah 50 Million (Promo)",
    description: "โปรโมชั่นพิเศษ คินา 50 ล้าน ราคาถูกกว่าปกติ",
    price: 2800,
    type: "kinah",
    faction: "Any",
    server: "All Servers",
    image: "🪙",
    agentId: "agent-1",
    status: "available",
    tags: ["Promo", "Fast"],
    createdAt: "2026-12-12",
  },
];

export function getAgent(id: string) {
  return agents.find((a) => a.id === id);
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function getProductsByAgent(agentId: string) {
  return products.filter((p) => p.agentId === agentId);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("th-TH").format(price) + " ฿";
}
