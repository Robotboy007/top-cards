// ข้อมูลการ์ดในคอลเลกชัน — แก้ไข/เพิ่มการ์ดของคุณที่นี่
// game: "yugioh" | "onepiece"
// image: ใส่ path รูป เช่น "Image/OP01-001.png" (เว้นว่างไว้จะแสดงกรอบ placeholder)
const CARDS = [
  // ===== Yu-Gi-Oh! =====
  { id: "ygo-001", game: "yugioh", name: "Blue-Eyes White Dragon", set: "LOB-001", type: "Monster", rarity: "Ultra Rare", qty: 1, image: "" },
  { id: "ygo-002", game: "yugioh", name: "Dark Magician", set: "LOB-005", type: "Monster", rarity: "Ultra Rare", qty: 2, image: "" },
  { id: "ygo-003", game: "yugioh", name: "Pot of Greed", set: "LOB-119", type: "Spell", rarity: "Rare", qty: 3, image: "" },
  { id: "ygo-004", game: "yugioh", name: "Mirror Force", set: "MRD-138", type: "Trap", rarity: "Ultra Rare", qty: 1, image: "" },

  // ===== One Piece =====
  // ภาพจาก Image/ (OP-01 ROMANCE DAWN) — แก้ qty ตามจำนวนที่มีจริง
  { id: "op01-001", game: "onepiece", name: "Roronoa Zoro", set: "OP01-001", type: "Leader", rarity: "L", qty: 1, image: "Image/OP01-001.png" },
  { id: "op01-002", game: "onepiece", name: "Trafalgar Law", set: "OP01-002", type: "Leader", rarity: "L", qty: 1, image: "Image/OP01-002.png" },
  { id: "op01-003", game: "onepiece", name: "Monkey.D.Luffy", set: "OP01-003", type: "Leader", rarity: "L", qty: 1, image: "Image/OP01-003.png" },
  { id: "op01-004", game: "onepiece", name: "Usopp", set: "OP01-004", type: "Character", rarity: "R", qty: 1, image: "Image/OP01-004.png" },
  { id: "op01-005", game: "onepiece", name: "Uta", set: "OP01-005", type: "Character", rarity: "R", qty: 1, image: "Image/OP01-005.png" },
  { id: "op01-006", game: "onepiece", name: "Otama", set: "OP01-006", type: "Character", rarity: "UC", qty: 1, image: "Image/OP01-006.png" },
  { id: "op01-007", game: "onepiece", name: "Caribou", set: "OP01-007", type: "Character", rarity: "C", qty: 1, image: "Image/OP01-007.png" },
  { id: "op01-008", game: "onepiece", name: "Cavendish", set: "OP01-008", type: "Character", rarity: "C", qty: 1, image: "Image/OP01-008.png" },
  { id: "op01-009", game: "onepiece", name: "Carrot", set: "OP01-009", type: "Character", rarity: "C", qty: 1, image: "Image/OP01-009.png" },
  { id: "op01-010", game: "onepiece", name: "Komachiyo", set: "OP01-010", type: "Character", rarity: "C", qty: 1, image: "Image/OP01-010.png" },
  { id: "op01-011", game: "onepiece", name: "Gordon", set: "OP01-011", type: "Character", rarity: "UC", qty: 1, image: "Image/OP01-011.png" },
  { id: "op01-012", game: "onepiece", name: "Sai", set: "OP01-012", type: "Character", rarity: "C", qty: 1, image: "Image/OP01-012.png" },
  { id: "op01-013", game: "onepiece", name: "Sanji", set: "OP01-013", type: "Character", rarity: "R", qty: 1, image: "Image/OP01-013.png" },
  { id: "op01-014", game: "onepiece", name: "Jinbe", set: "OP01-014", type: "Character", rarity: "UC", qty: 1, image: "Image/OP01-014.png" },
  { id: "op01-015", game: "onepiece", name: "Tony Tony.Chopper", set: "OP01-015", type: "Character", rarity: "UC", qty: 1, image: "Image/OP01-015.png" },
  { id: "op01-016", game: "onepiece", name: "Nami", set: "OP01-016", type: "Character", rarity: "R", qty: 1, image: "Image/OP01-016.png" },
  { id: "op01-017", game: "onepiece", name: "Nico Robin", set: "OP01-017", type: "Character", rarity: "R", qty: 1, image: "Image/OP01-017.png" },
  { id: "op01-018", game: "onepiece", name: "Hajrudin", set: "OP01-018", type: "Character", rarity: "C", qty: 1, image: "Image/OP01-018.png" },
  { id: "op01-019", game: "onepiece", name: "Bartolomeo", set: "OP01-019", type: "Character", rarity: "C", qty: 1, image: "Image/OP01-019.png" },
  { id: "op01-020", game: "onepiece", name: "Hyogoro", set: "OP01-020", type: "Character", rarity: "C", qty: 1, image: "Image/OP01-020.png" },
];

const GAMES = {
  yugioh:   { label: "Yu-Gi-Oh!", short: "ยูกิ" },
  onepiece: { label: "One Piece", short: "วันพีซ" },
};
