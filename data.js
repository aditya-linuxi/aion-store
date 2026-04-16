// 1000+ Procedurally Generated Products
const generatedProducts = [];
const adjectives = ["Quantum", "Neon", "Cyber", "Plasma", "Aura", "Nova", "Apex", "Stellar", "Astral", "Void", "Echo", "Zenith"];
const types = ["Visor", "Hoverboard", "Keyboard", "Bio-Watch", "Drone", "Exosuit", "Neural-Link", "Holo-Display", "Smart-Jacket", "Gravity-Boots"];

const realImages = [
    "assets/vr_headset_1776320856208.png",
    "assets/hoverboard_1776320871760.png",
    "assets/plasma_keyboard_1776320889255.png",
    "assets/cyberwatch_1776320906768.png"
];

// Guarantee our first 4 highlight products are identical to the demo
generatedProducts.push({ id: "p1", name: "Aurora Neuro-Visor X7", category: "Virtual Reality", price: 899.99, image: realImages[0] });
generatedProducts.push({ id: "p2", name: "Quntm Cynergy Hoverboard", category: "Transport", price: 1249.00, image: realImages[1] });
generatedProducts.push({ id: "p3", name: "NeonDrive Plasma Keyboard", category: "Peripherals", price: 299.50, image: realImages[2] });
generatedProducts.push({ id: "p4", name: "Aura Tech Bio-Watch", category: "Wearables", price: 450.00, image: realImages[3] });

// Generate 1000+ items
for(let i=5; i<=1050; i++) {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const price = (Math.random() * 2000 + 50).toFixed(2);
    // Reuse real images to make the placeholder mass look decent
    const img = realImages[Math.floor(Math.random() * realImages.length)];
    
    generatedProducts.push({
        id: `p_${i}`,
        name: `${adj} ${type} Gen-${Math.floor(Math.random() * 10) + 1}`,
        category: type,
        price: parseFloat(price),
        image: img
    });
}

// Make globally available
window.storeProducts = generatedProducts;
