// নমুনা পণ্য। Phase 4-এ এগুলো ডাটাবেস থেকে আসবে।
// আসল ছবি পেলে public/products/ এ রেখে images-এ ছবির পথ দেবেন।

export const categories = [
  { key: "tshirt", icon: "👕", bn: "টি-শার্ট", en: "T-Shirts" },
  { key: "shirt", icon: "👔", bn: "শার্ট", en: "Shirts" },
  { key: "pants", icon: "👖", bn: "প্যান্ট", en: "Pants" },
  { key: "panjabi", icon: "🥻", bn: "পাঞ্জাবি", en: "Panjabi" },
  { key: "threepiece", icon: "👗", bn: "থ্রি-পিস", en: "Three-Piece" },
  { key: "accessories", icon: "👜", bn: "অ্যাকসেসরিজ", en: "Accessories" },
];

const clothes = ["S", "M", "L", "XL"];
const pantsSizes = ["30", "32", "34", "36"];
const one = ["Free"];

const black = { bn: "কালো", en: "Black", hex: "#111111" };
const white = { bn: "সাদা", en: "White", hex: "#ffffff" };
const blue = { bn: "নীল", en: "Blue", hex: "#1e40af" };
const gray = { bn: "ধূসর", en: "Gray", hex: "#6b7280" };
const maroon = { bn: "মেরুন", en: "Maroon", hex: "#7f1d1d" };
const green = { bn: "সবুজ", en: "Green", hex: "#166534" };
const brown = { bn: "বাদামি", en: "Brown", hex: "#78350f" };

// ছবির জায়গায় আপাতত ইমোজি: মূল ছবি, কাপড়ের কাছের ছবি, প্যাকেজিং
const imgs = (e) => [e, "🧵", "📦"];

// stock = স্টকে কত পিস, sold = কত বিক্রি (জনপ্রিয়তা), added = বড় সংখ্যা মানে নতুন
export const products = [
  { id: 1, emoji: "👕", images: imgs("👕"), category: "tshirt", name: { bn: "কটন টি-শার্ট", en: "Cotton T-Shirt" }, desc: { bn: "১০০% কটনের নরম টি-শার্ট, প্রতিদিনের জন্য আরামদায়ক।", en: "Soft 100% cotton T-shirt, comfortable for everyday wear." }, price: 450, oldPrice: 600, sizes: clothes, colors: [black, white, blue], stock: 25, sold: 120, added: 5, tags: ["featured", "best"] },
  { id: 2, emoji: "👔", images: imgs("👔"), category: "shirt", name: { bn: "ফরমাল শার্ট", en: "Formal Shirt" }, desc: { bn: "অফিস ও অনুষ্ঠানের জন্য মানানসই ফরমাল শার্ট।", en: "A formal shirt that suits office and occasions." }, price: 950, oldPrice: 1200, sizes: clothes, colors: [white, blue], stock: 14, sold: 60, added: 6, tags: ["featured", "new"] },
  { id: 3, emoji: "👖", images: imgs("👖"), category: "pants", name: { bn: "স্লিম ফিট প্যান্ট", en: "Slim Fit Pants" }, desc: { bn: "আধুনিক স্লিম ফিট কাটের আরামদায়ক প্যান্ট।", en: "Comfortable pants in a modern slim fit cut." }, price: 1100, sizes: pantsSizes, colors: [black, gray], stock: 8, sold: 90, added: 3, tags: ["best"] },
  { id: 4, emoji: "🥻", images: imgs("🥻"), category: "panjabi", name: { bn: "এমব্রয়ডারি পাঞ্জাবি", en: "Embroidered Panjabi" }, desc: { bn: "সূক্ষ্ম এমব্রয়ডারির কাজ করা উৎসবের পাঞ্জাবি।", en: "A festive panjabi with fine embroidery work." }, price: 1800, oldPrice: 2200, sizes: clothes, colors: [maroon, green, black], stock: 12, sold: 150, added: 4, tags: ["featured", "best"] },
  { id: 5, emoji: "👗", images: imgs("👗"), category: "threepiece", name: { bn: "থ্রি-পিস সেট", en: "Three-Piece Set" }, desc: { bn: "মেয়েদের জন্য কামিজ, সালোয়ার ও ওড়নার পূর্ণ সেট।", en: "A full set of kameez, salwar and orna for women." }, price: 2400, sizes: clothes, colors: [maroon, green, blue], stock: 6, sold: 40, added: 9, tags: ["new", "featured"] },
  { id: 6, emoji: "👜", images: imgs("👜"), category: "accessories", name: { bn: "ফ্যাশন হ্যান্ডব্যাগ", en: "Fashion Handbag" }, desc: { bn: "দৈনন্দিন ব্যবহারের জন্য স্টাইলিশ হ্যান্ডব্যাগ।", en: "A stylish handbag for everyday use." }, price: 1300, oldPrice: 1600, sizes: one, colors: [brown, black], stock: 10, sold: 35, added: 8, tags: ["new"] },
  { id: 7, emoji: "🧣", images: imgs("🧣"), category: "accessories", name: { bn: "উলের স্কার্ফ", en: "Woolen Scarf" }, desc: { bn: "শীতের জন্য নরম ও গরম উলের স্কার্ফ।", en: "A soft, warm woolen scarf for winter." }, price: 550, sizes: one, colors: [gray, maroon], stock: 30, sold: 80, added: 7, tags: ["new", "best"] },
  { id: 8, emoji: "🕶️", images: imgs("🕶️"), category: "accessories", name: { bn: "সানগ্লাস", en: "Sunglasses" }, desc: { bn: "রোদ থেকে সুরক্ষা দেওয়া আধুনিক ডিজাইনের সানগ্লাস।", en: "Modern-design sunglasses with sun protection." }, price: 700, oldPrice: 900, sizes: one, colors: [black], stock: 0, sold: 70, added: 2, tags: ["featured"] },
  { id: 9, emoji: "👕", images: imgs("👕"), category: "tshirt", name: { bn: "পোলো টি-শার্ট", en: "Polo T-Shirt" }, desc: { bn: "ছেলেদের জন্য কলারওয়ালা পোলো টি-শার্ট।", en: "A collared polo T-shirt for men." }, price: 650, sizes: clothes, colors: [black, blue, green], stock: 20, sold: 55, added: 10, tags: ["new"] },
  { id: 10, emoji: "👔", images: imgs("👔"), category: "shirt", name: { bn: "ক্যাজুয়াল ডেনিম শার্ট", en: "Casual Denim Shirt" }, desc: { bn: "ক্যাজুয়াল ব্যবহারের জন্য মজবুত ডেনিম শার্ট।", en: "A sturdy denim shirt for casual wear." }, price: 1250, oldPrice: 1500, sizes: clothes, colors: [blue], stock: 9, sold: 45, added: 11, tags: ["new"] },
  { id: 11, emoji: "👖", images: imgs("👖"), category: "pants", name: { bn: "চিনো প্যান্ট", en: "Chino Pants" }, desc: { bn: "অফিস ও ক্যাজুয়াল দুই ক্ষেত্রেই মানানসই চিনো প্যান্ট।", en: "Chino pants that suit both office and casual wear." }, price: 1050, sizes: pantsSizes, colors: [brown, gray], stock: 15, sold: 65, added: 1, tags: [] },
  { id: 12, emoji: "🥻", images: imgs("🥻"), category: "panjabi", name: { bn: "সিম্পল কটন পাঞ্জাবি", en: "Simple Cotton Panjabi" }, desc: { bn: "প্রতিদিন পরার জন্য সাধারণ ডিজাইনের কটন পাঞ্জাবি।", en: "A simple-design cotton panjabi for daily wear." }, price: 1400, sizes: clothes, colors: [white, blue], stock: 18, sold: 110, added: 12, tags: ["new"] },
];
