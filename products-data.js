/**
 * Liberty Electronics - Product data for filtering by brand and compare feature
 * Each product: id, name, brand, price, image, features (short), detailUrl
 */
var LIBERTY_PRODUCTS = [
  { id: "1", name: "Electric Fan", brand: "Generic", price: "9,050", image: "img/fan1.jpg", features: "Strong airflow, energy efficient, quiet operation", detailUrl: "fancart.html" },
  { id: "2", name: "Juicer Machine", brand: "Generic", price: "17,000", image: "img/juicermachineblender.webp", features: "Multi-speed, easy clean, durable", detailUrl: "juicerblender.html" },
  { id: "3", name: "Dry Iron", brand: "Generic", price: "12,000", image: "img/iron.webp", features: "Non-stick soleplate, temperature control", detailUrl: "iron.html" },
  { id: "4", name: "Dell Monitor", brand: "Dell", price: "40,000", image: "img/bg remover.webp", features: "Full HD, HDMI, slim bezel", detailUrl: "monitor2home.html" },
  { id: "5", name: "Air Cooler", brand: "Generic", price: "19,500", image: "img/aircoolerroom.webp", features: "Room cooler, low power, portable", detailUrl: "aircoolerroom.html" },
  { id: "6", name: "Deep Freezer", brand: "Generic", price: "90,500", image: "img/Deepfreezer.webp", features: "Large capacity, frost free", detailUrl: "deepfrezer.html" },
  { id: "7", name: "Haier Freezer", brand: "Haier", price: "85,000", image: "img/Haierfreezer.webp", features: "Energy efficient, spacious", detailUrl: "haierfreezer.html" },
  { id: "8", name: "Juicer Machine", brand: "Generic", price: "5,500", image: "img/juicer machine.jpg", features: "Compact, easy to use", detailUrl: "juicermachinecart.html" },
  { id: "9", name: "Deep Freezer 2-Door", brand: "Generic", price: "49,000", image: "img/twodoorfreezer1.jfif", features: "Two door, energy saving", detailUrl: "twodoorfreezer1.html" },
  { id: "10", name: "Modern Iron", brand: "Generic", price: "8,300", image: "img/iron1.jpg", features: "Steam function, auto shut-off", detailUrl: "iron1.html" },
  { id: "11", name: "Stand Fan", brand: "Generic", price: "14,000", image: "img/standfan.jfif", features: "Oscillation, 3 speed", detailUrl: "standfan.html" },
  { id: "12", name: "Samsung Washing Machine", brand: "Samsung", price: "66,000", image: "img/samsungwashingmachine.webp", features: "Front load, 7kg, multiple programs", detailUrl: "smgwashingmachine.html" },
  { id: "13", name: "Air Cooler Pro", brand: "Generic", price: "28,500", image: "img/aircoolerroom1.webp", features: "Larger tank, turbo mode", detailUrl: "aircoolerroom1.html" },
  { id: "14", name: "Dawnlance Freezer", brand: "Dawnlance", price: "102,000", image: "img/Dawnlance freezer 2.jfif", features: "Glass door, digital display", detailUrl: "dawnlancefreezer2.html" },
  { id: "15", name: "National Juicer", brand: "National", price: "11,000", image: "img/juicermachine3.webp", features: "Stainless steel, high yield", detailUrl: "nationaljuicer.html" },
  { id: "16", name: "Hair Cutter", brand: "Generic", price: "7,500", image: "img/hair cutter.jfif", features: "Cordless, multiple attachments", detailUrl: "haircutter.html" },
  { id: "17", name: "Dell UltraSharp Monitor", brand: "Dell", price: "90,000", image: "img/Dell-UltraSharp-32-4K-monitor-U3226Q.png", features: "4K, 32 inch, USB-C", detailUrl: "dellmonitor2.html" },
  { id: "18", name: "Stand Fan Deluxe", brand: "Generic", price: "15,000", image: "img/standfan2.jpg", features: "Remote control, timer", detailUrl: "standfan.html" },
  { id: "19", name: "Ceiling Fan", brand: "Generic", price: "14,750", image: "img/FalseCeilingFans.webp", features: "LED light, reversible", detailUrl: "celingfan.html" },
  { id: "20", name: "AC DC Fan", brand: "Generic", price: "17,500", image: "img/streetfan - Copy.webp", features: "Battery backup, dual power", detailUrl: "streetfan.html" },
  { id: "21", name: "Pel Freezer", brand: "Generic", price: "80,500", image: "img/glasssfrzeer2.webp", features: "Glass door, lock", detailUrl: "glasssfreezer2.html" },
  { id: "22", name: "Samsung ViewFinity Monitor", brand: "Samsung", price: "155,000", image: "img/Samsung-ViewFinity-S8-37-LS37D800UANXZA-UHD-Price-in-Pakistan.jpg", features: "37\" UHD, smart TV features", detailUrl: "viewfanitymonitor.html" },
  { id: "23", name: "Grand Juicer", brand: "Generic", price: "11,800", image: "img/juicer77.webp", features: "Heavy duty, wide chute", detailUrl: "juicer77.html" },
  { id: "24", name: "Electric Heater", brand: "Generic", price: "26,000", image: "img/nasgas-electric-heater-dg-nas-1200-988347_900x.webp", features: "1200W, safety cut-off", detailUrl: "electricheater.html" }
];

/** Unique brands for filter and Brands page */
function getLibertyBrands() {
  var set = {};
  LIBERTY_PRODUCTS.forEach(function (p) {
    set[p.brand] = true;
  });
  return Object.keys(set).sort();
}
