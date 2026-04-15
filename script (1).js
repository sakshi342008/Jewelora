/* =============================================
   JEWELORA - Elegance in Every Sparkle
   Main JavaScript - Product Data & Functionality
   ============================================= */

// ========================
// PRODUCT DATA
// ========================
const allProducts = {

  'gold-rings': [
    { id:'gr1', name:'Royal Blossom Ring', desc:'Elegant 22K gold ring with intricate floral motifs, perfect for festive occasions.', price:4999, originalPrice:5999, rating:4.5, reviews:128, badge:'bestseller', icon:'💍', gradient:'grad-gold-1', weight:'3.5g', purity:'22K Gold', sizes:['6','7','8','9','10'] },
    { id:'gr2', name:'Classic Solitaire Band', desc:'Timeless solitaire-style gold band with a stunning center stone setting.', price:6999, rating:4.8, reviews:89, badge:'new', icon:'💍', gradient:'grad-gold-2', weight:'4.2g', purity:'18K Gold', sizes:['5','6','7','8','9'] },
    { id:'gr3', name:'Twisted Vine Ring', desc:'Nature-inspired twisted design in polished gold, symbolizing eternal growth.', price:3499, rating:4.3, reviews:204, icon:'💍', gradient:'grad-gold-3', weight:'2.8g', purity:'18K Gold', sizes:['6','7','8','9'] },
    { id:'gr4', name:'Cocktail Glamour Ring', desc:'Statement cocktail ring with elaborate gold filigree work and gemstone accents.', price:5499, originalPrice:6999, rating:4.6, reviews:76, badge:'sale', icon:'💍', gradient:'grad-gold-4', weight:'5.1g', purity:'22K Gold', sizes:['6','7','8','9','10'] },
    { id:'gr5', name:'Eternity Love Band', desc:'Continuous pattern symbolizing infinite love, crafted in lustrous gold.', price:7999, rating:4.9, reviews:312, badge:'trending', icon:'💍', gradient:'grad-gold-5', weight:'4.8g', purity:'22K Gold', sizes:['5','6','7','8','9','10'] },
    { id:'gr6', name:'Floral Filigree Ring', desc:'Delicate filigree craftsmanship with floral accents in warm-toned gold.', price:4299, rating:4.4, reviews:156, icon:'💍', gradient:'grad-gold-6', weight:'3.2g', purity:'18K Gold', sizes:['6','7','8','9'] },
    { id:'gr7', name:'Regal Crown Ring', desc:'Crown-inspired design with intricate detailing, fit for royalty.', price:8499, rating:4.7, reviews:63, badge:'new', icon:'💍', gradient:'grad-gold-7', weight:'5.5g', purity:'22K Gold', sizes:['6','7','8','9','10'] },
    { id:'gr8', name:'Minimalist Gold Band', desc:'Sleek, modern gold band for everyday elegance and effortless style.', price:2499, rating:4.2, reviews:445, icon:'💍', gradient:'grad-gold-8', weight:'2.2g', purity:'14K Gold', sizes:['5','6','7','8','9','10'] }
  ],

  'silver-rings': [
    { id:'sr1', name:'Moonlight Silver Ring', desc:'Polished sterling silver ring with a subtle crescent moon design.', price:999, rating:4.4, reviews:267, badge:'bestseller', icon:'💍', gradient:'grad-silver-1', weight:'3.0g', purity:'925 Silver', sizes:['6','7','8','9','10'] },
    { id:'sr2', name:'Crystal Wave Ring', desc:'Elegant wave pattern embedded with sparkling cubic zirconia crystals.', price:1499, rating:4.6, reviews:189, badge:'trending', icon:'💍', gradient:'grad-silver-2', weight:'3.5g', purity:'925 Silver', sizes:['5','6','7','8','9'] },
    { id:'sr3', name:'Stackable Silver Band', desc:'Versatile stackable ring that pairs beautifully in sets of two or three.', price:799, rating:4.3, reviews:398, icon:'💍', gradient:'grad-silver-3', weight:'2.5g', purity:'925 Silver', sizes:['6','7','8','9'] },
    { id:'sr4', name:'Oxidized Boho Ring', desc:'Bohemian-style oxidized silver ring with tribal patterns and texture.', price:699, rating:4.1, reviews:312, icon:'💍', gradient:'grad-silver-4', weight:'4.0g', purity:'925 Silver', sizes:['6','7','8','9','10'] },
    { id:'sr5', name:'Royal Crown Silver Ring', desc:'Regal crown design adorned with tiny gemstone accents.', price:1199, originalPrice:1499, rating:4.5, reviews:145, badge:'sale', icon:'💍', gradient:'grad-silver-5', weight:'3.8g', purity:'925 Silver', sizes:['5','6','7','8','9','10'] },
    { id:'sr6', name:'Infinity Love Ring', desc:'The timeless infinity symbol wrapped in polished sterling silver.', price:899, rating:4.7, reviews:523, badge:'new', icon:'💍', gradient:'grad-silver-6', weight:'2.8g', purity:'925 Silver', sizes:['6','7','8','9'] }
  ],

  'gold-necklaces': [
    { id:'gn1', name:'Heritage Chain Necklace', desc:'Traditional gold chain necklace with intricate link design, a timeless classic.', price:9999, rating:4.8, reviews:87, badge:'bestseller', icon:'📿', gradient:'grad-gold-1', weight:'12g', purity:'22K Gold' },
    { id:'gn2', name:'Layered Charm Necklace', desc:'Trendy layered gold necklace with delicate charms and pendant drops.', price:7499, rating:4.5, reviews:134, badge:'trending', icon:'📿', gradient:'grad-gold-2', weight:'8.5g', purity:'18K Gold' },
    { id:'gn3', name:'Temple Art Choker', desc:'South Indian temple jewellery inspired choker with divine motifs.', price:8999, originalPrice:9999, rating:4.9, reviews:56, badge:'sale', icon:'📿', gradient:'grad-gold-3', weight:'15g', purity:'22K Gold' },
    { id:'gn4', name:'Minimalist Bar Pendant', desc:'Modern gold bar pendant on a fine chain, perfect for daily wear.', price:3999, rating:4.3, reviews:278, icon:'📿', gradient:'grad-gold-4', weight:'4.2g', purity:'18K Gold' },
    { id:'gn5', name:'Floral Cascade Necklace', desc:'Cascading floral design in warm gold, an exquisite statement piece.', price:6999, rating:4.6, reviews:92, badge:'new', icon:'📿', gradient:'grad-gold-5', weight:'10g', purity:'22K Gold' },
    { id:'gn6', name:'Gold Mangalsutra Chain', desc:'Elegant bridal mangalsutra with black bead and gold pendant detail.', price:5499, rating:4.7, reviews:215, icon:'📿', gradient:'grad-gold-6', weight:'7.5g', purity:'22K Gold' }
  ],

  'silver-necklaces': [
    { id:'sn1', name:'Sterling Layered Chain', desc:'Triple-layered sterling silver chain with varying lengths for a chic look.', price:1999, rating:4.5, reviews:198, badge:'bestseller', icon:'📿', gradient:'grad-silver-1', weight:'8g', purity:'925 Silver' },
    { id:'sn2', name:'Moonstone Pendant Chain', desc:'Radiant moonstone set in an ornate silver pendant on a delicate chain.', price:2499, rating:4.7, reviews:143, badge:'trending', icon:'📿', gradient:'grad-silver-2', weight:'6.5g', purity:'925 Silver' },
    { id:'sn3', name:'Bohemian Coin Necklace', desc:'Vintage-style coin charms linked on an oxidized silver chain.', price:1499, rating:4.2, reviews:267, icon:'📿', gradient:'grad-silver-3', weight:'10g', purity:'925 Silver' },
    { id:'sn4', name:'Crystal Choker Chain', desc:'Contemporary choker with crystal accents and adjustable clasp.', price:1799, originalPrice:2299, rating:4.4, reviews:112, badge:'sale', icon:'📿', gradient:'grad-silver-4', weight:'7g', purity:'925 Silver' },
    { id:'sn5', name:'Minimalist Silver Lariat', desc:'Sleek Y-shaped lariat necklace for modern, effortless style.', price:1299, rating:4.3, reviews:189, badge:'new', icon:'📿', gradient:'grad-silver-5', weight:'5g', purity:'925 Silver' },
    { id:'sn6', name:'Heart Lock Necklace', desc:'Romantic heart-shaped lock pendant on a polished silver chain.', price:999, rating:4.6, reviews:378, icon:'📿', gradient:'grad-silver-6', weight:'4.5g', purity:'925 Silver' }
  ],

  'earrings': [
    { id:'er1', name:'Gold Jhumka Earrings', desc:'Traditional dome-shaped jhumkas with intricate gold filigree and bead drops.', price:3999, rating:4.8, reviews:342, badge:'bestseller', icon:'✨', gradient:'grad-gold-1', weight:'6g', purity:'22K Gold' },
    { id:'er2', name:'Diamond Stud Earrings', desc:'Classic round stud earrings with sparkling solitaire-style stones.', price:5999, rating:4.9, reviews:156, badge:'trending', icon:'✨', gradient:'grad-gold-2', weight:'3g', purity:'18K Gold' },
    { id:'er3', name:'Silver Hoop Earrings', desc:'Polished sterling silver hoops with a modern twisted texture finish.', price:1299, rating:4.5, reviews:467, icon:'✨', gradient:'grad-silver-1', weight:'4g', purity:'925 Silver' },
    { id:'er4', name:'Chandbali Drop Earrings', desc:'Crescent moon-shaped chandbali with pearl drops and gold detailing.', price:4499, originalPrice:5499, rating:4.7, reviews:98, badge:'sale', icon:'✨', gradient:'grad-gold-3', weight:'7.5g', purity:'22K Gold' },
    { id:'er5', name:'Pearl Cluster Studs', desc:'Delicate cluster of freshwater pearls set in a gold-plated base.', price:1999, rating:4.4, reviews:234, badge:'new', icon:'✨', gradient:'grad-mixed-2', weight:'2.5g', purity:'Gold Plated' },
    { id:'er6', name:'Oxidized Tribal Earrings', desc:'Statement oxidized silver earrings with bold ethnic tribal patterns.', price:899, rating:4.3, reviews:512, icon:'✨', gradient:'grad-silver-2', weight:'5g', purity:'925 Silver' },
    { id:'er7', name:'Emerald Drop Earrings', desc:'Elegant drop earrings featuring green emerald-cut stones in gold bezels.', price:6499, rating:4.6, reviews:78, icon:'✨', gradient:'grad-gold-4', weight:'4.5g', purity:'18K Gold' },
    { id:'er8', name:'Threader Chain Earrings', desc:'Minimalist threader earrings that elegantly drape through the earlobe.', price:1499, rating:4.2, reviews:289, icon:'✨', gradient:'grad-silver-3', weight:'2g', purity:'925 Silver' }
  ],

  'bracelets': [
    { id:'br1', name:'Gold Curb Chain Bracelet', desc:'Bold curb chain bracelet in polished gold, a statement of luxury.', price:6999, rating:4.7, reviews:123, badge:'bestseller', icon:'⌚', gradient:'grad-gold-1', weight:'10g', purity:'22K Gold' },
    { id:'br2', name:'Diamond Tennis Bracelet', desc:'Continuous line of sparkling stones set in a flexible gold band.', price:8999, rating:4.9, reviews:67, badge:'trending', icon:'⌚', gradient:'grad-gold-2', weight:'8g', purity:'18K Gold' },
    { id:'br3', name:'Silver Charm Bracelet', desc:'Playful sterling silver bracelet with detachable themed charms.', price:1499, rating:4.5, reviews:356, icon:'⌚', gradient:'grad-silver-1', weight:'12g', purity:'925 Silver' },
    { id:'br4', name:'Kada Bangle Set', desc:'Traditional gold kada bangle pair with embossed floral patterns.', price:7499, originalPrice:8999, rating:4.6, reviews:89, badge:'sale', icon:'⌚', gradient:'grad-gold-3', weight:'18g', purity:'22K Gold' },
    { id:'br5', name:'Rose Gold Cuff Bracelet', desc:'Modern open cuff bracelet in rose gold with hammered texture.', price:2999, rating:4.4, reviews:198, badge:'new', icon:'⌚', gradient:'grad-rose-1', weight:'6g', purity:'Rose Gold Plated' },
    { id:'br6', name:'Pearl String Bracelet', desc:'Elegant bracelet strung with genuine freshwater pearls and gold clasp.', price:1999, rating:4.3, reviews:267, icon:'⌚', gradient:'grad-mixed-2', weight:'5g', purity:'Gold Plated' },
    { id:'br7', name:'Oxidized Silver Bangle', desc:'Wide oxidized silver bangle with hand-carved geometric motifs.', price:1199, rating:4.2, reviews:303, icon:'⌚', gradient:'grad-silver-2', weight:'15g', purity:'925 Silver' },
    { id:'br8', name:'Mangalsutra Bracelet', desc:'Modern twist on the traditional mangalsutra, designed as a bracelet.', price:3499, rating:4.8, reviews:145, icon:'⌚', gradient:'grad-gold-4', weight:'7g', purity:'22K Gold' }
  ],

  'anklets': [
    { id:'ak1', name:'Classic Gold Anklet', desc:'Timeless gold anklet with delicate charm droplets and secure clasp.', price:2999, rating:4.6, reviews:189, badge:'bestseller', icon:'💫', gradient:'grad-gold-1', weight:'5g', purity:'22K Gold' },
    { id:'ak2', name:'Silver Bell Payal', desc:'Traditional silver payal with melodious tiny bells and floral links.', price:1299, rating:4.5, reviews:423, badge:'trending', icon:'💫', gradient:'grad-silver-1', weight:'8g', purity:'925 Silver' },
    { id:'ak3', name:'Bohemian Chain Anklet', desc:'Layered boho-style anklet with coins, feathers, and bead accents.', price:799, rating:4.2, reviews:356, icon:'💫', gradient:'grad-silver-2', weight:'4g', purity:'925 Silver' },
    { id:'ak4', name:'Gold Charm Anklet', desc:'Dainty gold chain anklet adorned with heart and star mini charms.', price:3499, originalPrice:4499, rating:4.7, reviews:98, badge:'sale', icon:'💫', gradient:'grad-gold-2', weight:'4.5g', purity:'18K Gold' },
    { id:'ak5', name:'Crystal Drop Anklet', desc:'Sparkling crystal drops on a sterling silver chain, catches every light.', price:999, rating:4.4, reviews:278, badge:'new', icon:'💫', gradient:'grad-silver-3', weight:'3.5g', purity:'925 Silver' },
    { id:'ak6', name:'Kundan Payal', desc:'Exquisite kundan-set anklet with traditional Indian craftsmanship.', price:4999, rating:4.8, reviews:67, icon:'💫', gradient:'grad-gold-3', weight:'10g', purity:'22K Gold' }
  ],

  'pendant-sets': [
    { id:'ps1', name:'Ruby Pendant Set', desc:'Regal ruby centerpiece in a gold pendant with matching earrings.', price:7999, rating:4.8, reviews:98, badge:'bestseller', icon:'💎', gradient:'grad-gold-1', weight:'9g', purity:'22K Gold' },
    { id:'ps2', name:'Pearl Drop Pendant Set', desc:'Lustrous pearl pendant with cascading pearl earrings on gold chain.', price:4999, rating:4.6, reviews:167, badge:'trending', icon:'💎', gradient:'grad-mixed-2', weight:'7g', purity:'18K Gold' },
    { id:'ps3', name:'American Diamond Set', desc:'Brilliant AD stones arranged in a floral pendant with stud earrings.', price:2999, rating:4.5, reviews:289, icon:'💎', gradient:'grad-silver-1', weight:'6g', purity:'Gold Plated' },
    { id:'ps4', name:'Emerald Gold Pendant Set', desc:'Deep green emerald in an ornate gold setting with drop earrings.', price:8499, originalPrice:9999, rating:4.9, reviews:56, badge:'sale', icon:'💎', gradient:'grad-gold-2', weight:'10g', purity:'22K Gold' },
    { id:'ps5', name:'Heart Locket Set', desc:'Romantic heart locket pendant that opens, with petite heart studs.', price:1999, rating:4.3, reviews:345, badge:'new', icon:'💎', gradient:'grad-rose-1', weight:'5g', purity:'925 Silver' },
    { id:'ps6', name:'Kundan Pendant Set', desc:'Grand kundan pendant with meenakari work and matching chandbali.', price:6499, rating:4.7, reviews:112, icon:'💎', gradient:'grad-gold-3', weight:'12g', purity:'22K Gold' },
    { id:'ps7', name:'Solitaire Pendant Set', desc:'Sparkling solitaire pendant with elegant stud earrings for daily wear.', price:3499, rating:4.4, reviews:234, icon:'💎', gradient:'grad-gold-4', weight:'4g', purity:'18K Gold' }
  ],

  'wedding-collection': [
    { id:'wc1', name:'Bridal Kundan Necklace Set', desc:'Grand bridal set with kundan necklace, earrings, tikka, and bangles.', price:9999, rating:4.9, reviews:78, badge:'bestseller', icon:'👑', gradient:'grad-gold-1', weight:'45g', purity:'22K Gold' },
    { id:'wc2', name:'Temple Jewellery Set', desc:'Complete South Indian temple jewellery set with divine Lakshmi motifs.', price:8999, rating:4.8, reviews:56, badge:'trending', icon:'👑', gradient:'grad-gold-2', weight:'40g', purity:'22K Gold' },
    { id:'wc3', name:'Polki Diamond Rani Haar', desc:'Magnificent Rani Haar with uncut polki diamonds and emerald drops.', price:9499, rating:4.9, reviews:34, badge:'new', icon:'👑', gradient:'grad-gold-3', weight:'35g', purity:'22K Gold' },
    { id:'wc4', name:'Bridal Choker Set', desc:'Elaborate bridal choker with matching jhumkas and maangtikka.', price:7999, originalPrice:9499, rating:4.7, reviews:89, badge:'sale', icon:'👑', gradient:'grad-gold-4', weight:'30g', purity:'22K Gold' },
    { id:'wc5', name:'Meenakari Bridal Bangle Set', desc:'Colorful meenakari bangles in a set of six with intricate enamel work.', price:5999, rating:4.6, reviews:123, icon:'👑', gradient:'grad-gold-5', weight:'48g', purity:'22K Gold' },
    { id:'wc6', name:'Hathphool Hand Bracelet', desc:'Ornate hand chain bracelet connecting ring to wrist, a bridal classic.', price:4999, rating:4.5, reviews:145, icon:'👑', gradient:'grad-gold-6', weight:'12g', purity:'22K Gold' },
    { id:'wc7', name:'Bridal Anklet Pair', desc:'Heavy bridal payals with ghungroo bells and elaborate gold work.', price:6499, rating:4.7, reviews:67, icon:'👑', gradient:'grad-gold-7', weight:'20g', purity:'22K Gold' },
    { id:'wc8', name:'Complete Bridal Package', desc:'All-in-one bridal jewellery set: necklace, earrings, bangles, tikka, nose pin.', price:9999, rating:5.0, reviews:23, badge:'trending', icon:'👑', gradient:'grad-gold-8', weight:'60g', purity:'22K Gold' }
  ],

  'daily-wear': [
    { id:'dw1', name:'Simple Gold Stud', desc:'Understated gold stud earrings for everyday elegance and comfort.', price:1499, rating:4.5, reviews:567, badge:'bestseller', icon:'🌸', gradient:'grad-gold-1', weight:'1.5g', purity:'18K Gold' },
    { id:'dw2', name:'Delicate Chain Necklace', desc:'Fine gold chain with a tiny pendant, perfect under collared shirts.', price:2499, rating:4.4, reviews:389, badge:'trending', icon:'🌸', gradient:'grad-gold-2', weight:'2.5g', purity:'18K Gold' },
    { id:'dw3', name:'Silver Huggie Hoops', desc:'Comfortable huggie hoop earrings in polished sterling silver.', price:799, rating:4.6, reviews:612, icon:'🌸', gradient:'grad-silver-1', weight:'2g', purity:'925 Silver' },
    { id:'dw4', name:'Thin Gold Bangle', desc:'Ultra-thin gold bangle that stacks beautifully for a layered look.', price:3499, rating:4.3, reviews:234, icon:'🌸', gradient:'grad-gold-3', weight:'4g', purity:'18K Gold' },
    { id:'dw5', name:'Pearl Stud Earrings', desc:'Classic freshwater pearl studs on gold posts for timeless daily wear.', price:999, originalPrice:1299, rating:4.7, reviews:478, badge:'sale', icon:'🌸', gradient:'grad-mixed-2', weight:'1g', purity:'Gold Plated' },
    { id:'dw6', name:'Adjustable Silver Ring', desc:'Versatile open-end silver ring that adjusts to any finger size.', price:599, rating:4.2, reviews:534, badge:'new', icon:'🌸', gradient:'grad-silver-2', weight:'2g', purity:'925 Silver' },
    { id:'dw7', name:'Everyday Gold Pendant', desc:'Geometric gold pendant on a fine chain, minimal yet eye-catching.', price:1999, rating:4.5, reviews:298, icon:'🌸', gradient:'grad-gold-4', weight:'2g', purity:'18K Gold' },
    { id:'dw8', name:'Silver Charm Anklet', desc:'Dainty silver anklet with a single star charm for casual wear.', price:699, rating:4.1, reviews:345, icon:'🌸', gradient:'grad-silver-3', weight:'3g', purity:'925 Silver' }
  ]
};

// Category metadata for titles and descriptions
const categoryMeta = {
  'gold-rings': { title:'Gold Rings', subtitle:'Crafted in Pure Gold', desc:'Discover our exquisite collection of gold rings, from traditional designs to contemporary styles. Each piece is crafted with meticulous attention to detail.', icon:'💍' },
  'silver-rings': { title:'Silver Rings', subtitle:'Sterling Elegance', desc:'Explore beautiful sterling silver rings featuring modern and bohemian designs. Affordable luxury for every occasion.', icon:'💍' },
  'gold-necklaces': { title:'Gold Necklaces', subtitle:'Adorned in Gold', desc:'From heritage chains to modern pendants, our gold necklaces are crafted to make you shine at every occasion.', icon:'📿' },
  'silver-necklaces': { title:'Silver Necklaces', subtitle:'Silver Sophistication', desc:'Stunning silver necklaces ranging from layered chains to pendant styles. Perfect for casual and formal wear.', icon:'📿' },
  'earrings': { title:'Earrings', subtitle:'Frame Your Face', desc:'Jhumkas, studs, hoops, and chandbalis — find the perfect pair of earrings to complement your style.', icon:'✨' },
  'bracelets': { title:'Bracelets', subtitle:'Wrist Adornments', desc:'Gold bangles, silver cuffs, and charm bracelets designed to add a touch of elegance to your wrists.', icon:'⌚' },
  'anklets': { title:'Anklets', subtitle:'Grace at Your Feet', desc:'Traditional payals and modern anklets that add a musical charm to every step you take.', icon:'💫' },
  'pendant-sets': { title:'Pendant Sets', subtitle:'Complete the Look', desc:'Matching pendant and earring sets that create a cohesive, polished look effortlessly.', icon:'💎' },
  'wedding-collection': { title:'Wedding Collection', subtitle:'For Your Special Day', desc:'Grand bridal jewellery sets designed to make you the most radiant bride. Tradition meets luxury.', icon:'👑' },
  'daily-wear': { title:'Daily Wear', subtitle:'Everyday Elegance', desc:'Subtle, comfortable, and stylish pieces designed for everyday wear without compromising on elegance.', icon:'🌸' }
};

// ========================
// SHOPPING CART
// ========================
let cart = JSON.parse(localStorage.getItem('jewelora_cart')) || [];

function saveCart() {
  localStorage.setItem('jewelora_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const countEls = document.querySelectorAll('.cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countEls.forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? 'flex' : 'none';
  });
}

function addToCart(productId, category, selectedSize) {
  // Find the product
  let product = null;
  if (category && allProducts[category]) {
    product = allProducts[category].find(p => p.id === productId);
  } else {
    // Search all categories
    for (const cat of Object.values(allProducts)) {
      product = cat.find(p => p.id === productId);
      if (product) break;
    }
  }
  if (!product) return;

  // Check if already in cart
  const existingIndex = cart.findIndex(item => item.id === productId && item.size === (selectedSize || ''));
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      icon: product.icon,
      gradient: product.gradient,
      category: category || '',
      size: selectedSize || '',
      quantity: 1
    });
  }
  saveCart();
  showToast(`${product.name} added to cart!`, '🛒');
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

function updateQuantity(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    removeFromCart(index);
    return;
  }
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ========================
// TOAST NOTIFICATION
// ========================
function showToast(message, icon = '✓') {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">${icon}</span> ${message}`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ========================
// FORMAT PRICE IN INR
// ========================
function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

// ========================
// RENDER STAR RATING
// ========================
function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars += '★';
    else if (i - 0.5 <= rating) stars += '★';
    else stars += '☆';
  }
  return stars;
}

// ========================
// RENDER PRODUCT CARDS
// ========================
function renderProducts(category, containerId, filterOptions) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let products = allProducts[category] ? [...allProducts[category]] : [];

  // Apply filters
  if (filterOptions) {
    // Price filter
    if (filterOptions.priceRange) {
      const [min, max] = filterOptions.priceRange.split('-').map(Number);
      products = products.filter(p => p.price >= min && (max ? p.price <= max : true));
    }
    // Sort
    if (filterOptions.sort === 'price-low') {
      products.sort((a, b) => a.price - b.price);
    } else if (filterOptions.sort === 'price-high') {
      products.sort((a, b) => b.price - a.price);
    } else if (filterOptions.sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    } else if (filterOptions.sort === 'popular') {
      products.sort((a, b) => b.reviews - a.reviews);
    }
  }

  // Update result count
  const countEl = document.getElementById('resultCount');
  if (countEl) {
    countEl.innerHTML = `Showing <span>${products.length}</span> products`;
  }

  container.innerHTML = products.map(product => `
    <div class="product-card" data-id="${product.id}" data-price="${product.price}">
      <div class="product-image">
        <div class="product-thumb ${product.gradient}">
          ${product.icon}
        </div>
        ${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge.toUpperCase()}</span>` : ''}
        <button class="wishlist-btn" onclick="toggleWishlist(this)" aria-label="Add to wishlist">♡</button>
        <button class="quick-view-btn" onclick="openQuickView('${product.id}','${category}')">Quick View</button>
      </div>
      <div class="product-info">
        <div class="product-category-label">${categoryMeta[category]?.title || category}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-details-row">
          ${product.weight ? `<span class="detail-tag">${product.weight}</span>` : ''}
          ${product.purity ? `<span class="detail-tag">${product.purity}</span>` : ''}
          ${product.sizes ? `<span class="detail-tag">Sizes: ${product.sizes.join(', ')}</span>` : ''}
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${formatPrice(product.price)}
            ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <button class="btn btn-cart" onclick="addToCart('${product.id}','${category}')">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ========================
// QUICK VIEW MODAL
// ========================
function openQuickView(productId, category) {
  let product = null;
  if (category && allProducts[category]) {
    product = allProducts[category].find(p => p.id === productId);
  } else {
    for (const cat of Object.keys(allProducts)) {
      product = allProducts[cat].find(p => p.id === productId);
      if (product) { category = cat; break; }
    }
  }
  if (!product) return;

  const modal = document.getElementById('quickViewModal');
  if (!modal) return;

  modal.querySelector('.modal-image').className = `modal-image ${product.gradient}`;
  modal.querySelector('.modal-image').innerHTML = `<span style="font-size:100px">${product.icon}</span>`;
  modal.querySelector('.modal-category').textContent = categoryMeta[category]?.title || category;
  modal.querySelector('.modal-title').textContent = product.name;
  modal.querySelector('.modal-desc').textContent = product.desc;
  modal.querySelector('.modal-price').textContent = formatPrice(product.price);
  modal.querySelector('.modal-rating').innerHTML = `<span class="stars">${renderStars(product.rating)}</span><span class="rating-count">(${product.reviews} reviews)</span>`;

  // Specs
  const specsEl = modal.querySelector('.modal-specs');
  specsEl.innerHTML = '';
  if (product.weight) specsEl.innerHTML += `<span class="spec-tag">Weight: ${product.weight}</span>`;
  if (product.purity) specsEl.innerHTML += `<span class="spec-tag">${product.purity}</span>`;

  // Sizes
  const sizeEl = modal.querySelector('.modal-size-select');
  if (product.sizes && product.sizes.length > 0) {
    sizeEl.style.display = 'flex';
    sizeEl.innerHTML = '<label>Size:</label>' + product.sizes.map((s, i) =>
      `<button class="size-option ${i === 0 ? 'active' : ''}" onclick="selectSize(this)">${s}</button>`
    ).join('');
  } else {
    sizeEl.style.display = 'none';
  }

  // Add to cart button
  const addBtn = modal.querySelector('.modal-add-cart');
  addBtn.onclick = () => {
    const activeSize = sizeEl.querySelector('.size-option.active');
    addToCart(product.id, category, activeSize ? activeSize.textContent : '');
    closeModal();
  };

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('quickViewModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function selectSize(btn) {
  btn.parentElement.querySelectorAll('.size-option').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ========================
// WISHLIST TOGGLE
// ========================
function toggleWishlist(btn) {
  btn.classList.toggle('active');
  btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
  showToast(btn.classList.contains('active') ? 'Added to wishlist!' : 'Removed from wishlist', '♥');
}

// ========================
// SEARCH FUNCTIONALITY
// ========================
function openSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (overlay) {
    overlay.classList.add('active');
    overlay.querySelector('input').focus();
  }
}

function closeSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    overlay.querySelector('input').value = '';
    const results = overlay.querySelector('.search-results');
    if (results) {
      results.classList.remove('has-results');
      results.innerHTML = '';
    }
  }
}

function handleSearch(query) {
  const resultsContainer = document.querySelector('.search-results');
  if (!resultsContainer) return;

  if (query.length < 2) {
    resultsContainer.classList.remove('has-results');
    resultsContainer.innerHTML = '';
    return;
  }

  const q = query.toLowerCase();
  let results = [];

  for (const [category, products] of Object.entries(allProducts)) {
    for (const product of products) {
      if (product.name.toLowerCase().includes(q) || product.desc.toLowerCase().includes(q) || (categoryMeta[category]?.title || '').toLowerCase().includes(q)) {
        results.push({ ...product, category });
      }
    }
  }

  if (results.length === 0) {
    resultsContainer.classList.add('has-results');
    resultsContainer.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted)">No products found</div>';
    return;
  }

  results = results.slice(0, 8); // Limit results
  resultsContainer.classList.add('has-results');
  resultsContainer.innerHTML = results.map(p => `
    <a href="${p.category}.html" class="search-result-item">
      <div class="result-thumb ${p.gradient}" style="display:flex;align-items:center;justify-content:center;font-size:24px">${p.icon}</div>
      <div class="result-info">
        <h4>${p.name}</h4>
        <p>${formatPrice(p.price)} &middot; ${categoryMeta[p.category]?.title || ''}</p>
      </div>
    </a>
  `).join('');
}

// ========================
// DARK / LIGHT MODE
// ========================
function initTheme() {
  const saved = localStorage.getItem('jewelora_theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  }
  updateThemeIcon();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('jewelora_theme', next);
  updateThemeIcon();
}

function updateThemeIcon() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const btns = document.querySelectorAll('.theme-toggle');
  btns.forEach(btn => {
    btn.textContent = isDark ? '☀️' : '🌙';
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  });
}

// ========================
// MOBILE NAVIGATION
// ========================
function toggleMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
}

// Handle dropdown on mobile
function handleDropdownToggle(e) {
  if (window.innerWidth <= 768) {
    const li = e.target.closest('li');
    if (li && li.querySelector('.dropdown')) {
      e.preventDefault();
      li.classList.toggle('dd-open');
    }
  }
}

// ========================
// SCROLL EFFECTS
// ========================
function initScrollEffects() {
  const navbar = document.querySelector('.navbar');
  const scrollTopBtn = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    // Navbar shadow
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    // Scroll to top button
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    }
  });

  // Scroll to top click
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ========================
// FEATURED PRODUCTS SLIDER
// ========================
function initFeaturedSlider() {
  const track = document.querySelector('.slider-track');
  if (!track) return;

  // Collect featured products from various categories
  const featured = [
    ...allProducts['gold-rings'].filter(p => p.badge).slice(0, 2),
    ...allProducts['earrings'].filter(p => p.badge).slice(0, 2),
    ...allProducts['gold-necklaces'].filter(p => p.badge).slice(0, 2),
    ...allProducts['bracelets'].filter(p => p.badge).slice(0, 2),
    ...allProducts['pendant-sets'].filter(p => p.badge).slice(0, 2),
    ...allProducts['wedding-collection'].filter(p => p.badge).slice(0, 2)
  ];

  // Find category for each product
  function findCategory(productId) {
    for (const [cat, products] of Object.entries(allProducts)) {
      if (products.find(p => p.id === productId)) return cat;
    }
    return '';
  }

  track.innerHTML = featured.map(product => {
    const cat = findCategory(product.id);
    return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-image">
        <div class="product-thumb ${product.gradient}">${product.icon}</div>
        ${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge.toUpperCase()}</span>` : ''}
        <button class="quick-view-btn" onclick="openQuickView('${product.id}','${cat}')">Quick View</button>
      </div>
      <div class="product-info">
        <div class="product-category-label">${categoryMeta[cat]?.title || ''}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <span class="stars">${renderStars(product.rating)}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${formatPrice(product.price)}
            ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <button class="btn btn-cart btn-sm" onclick="addToCart('${product.id}','${cat}')">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
  }).join('');

  // Slider navigation
  let pos = 0;
  const cardWidth = 304; // 280 + 24 gap

  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const maxScroll = track.scrollWidth - track.parentElement.clientWidth;
      pos = Math.min(pos + cardWidth * 2, maxScroll);
      track.style.transform = `translateX(-${pos}px)`;
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      pos = Math.max(pos - cardWidth * 2, 0);
      track.style.transform = `translateX(-${pos}px)`;
    });
  }
}

// ========================
// CONTACT FORM VALIDATION
// ========================
function validateContactForm(e) {
  e.preventDefault();
  let isValid = true;
  const form = e.target;

  // Clear previous errors
  form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

  // Name
  const name = form.querySelector('#contactName');
  if (name && name.value.trim().length < 2) {
    name.closest('.form-group').classList.add('error');
    isValid = false;
  }

  // Email
  const email = form.querySelector('#contactEmail');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email.value)) {
    email.closest('.form-group').classList.add('error');
    isValid = false;
  }

  // Message
  const message = form.querySelector('#contactMessage');
  if (message && message.value.trim().length < 10) {
    message.closest('.form-group').classList.add('error');
    isValid = false;
  }

  if (isValid) {
    form.querySelector('.form-success').style.display = 'block';
    form.reset();
    setTimeout(() => {
      form.querySelector('.form-success').style.display = 'none';
    }, 4000);
  }
}

// ========================
// NEWSLETTER FORM
// ========================
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailRegex.test(input.value)) {
    showToast('Thank you for subscribing!', '💌');
    input.value = '';
  } else {
    showToast('Please enter a valid email address', '⚠️');
  }
}

// ========================
// RENDER CART PAGE
// ========================
function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartLayoutEl = document.querySelector('.cart-layout');
  const checkoutFormEl = document.getElementById('checkoutForm');

  if (!cartItemsEl) return;

  if (cart.length === 0) {
    if (cartLayoutEl) cartLayoutEl.style.display = 'none';
    if (cartEmptyEl) cartEmptyEl.style.display = 'block';
    if (checkoutFormEl) checkoutFormEl.classList.remove('active');
    return;
  }

  if (cartLayoutEl) cartLayoutEl.style.display = 'grid';
  if (cartEmptyEl) cartEmptyEl.style.display = 'none';

  cartItemsEl.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-thumb ${item.gradient}" style="display:flex;align-items:center;justify-content:center;font-size:36px">
        ${item.icon}
      </div>
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p class="cart-item-category">${categoryMeta[item.category]?.title || 'Jewellery'}</p>
        ${item.size ? `<p style="font-size:12px;color:var(--text-muted)">Size: ${item.size}</p>` : ''}
        <p class="cart-item-price">${formatPrice(item.price)}</p>
      </div>
      <div class="cart-item-actions">
        <div class="quantity-control">
          <button onclick="updateQuantity(${index}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${index}, 1)">+</button>
        </div>
        <button class="remove-item" onclick="removeFromCart(${index})">✕ Remove</button>
      </div>
    </div>
  `).join('');

  // Update summary
  const subtotal = getCartTotal();
  const shipping = subtotal > 2000 ? 0 : 99;
  const total = subtotal + shipping;

  const subtotalEl = document.getElementById('cartSubtotal');
  const shippingEl = document.getElementById('cartShipping');
  const totalEl = document.getElementById('cartTotal');
  const itemCountEl = document.getElementById('cartItemCount');

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
  if (totalEl) totalEl.textContent = formatPrice(total);
  if (itemCountEl) itemCountEl.textContent = `${cart.reduce((s, i) => s + i.quantity, 0)} items`;
}

// ========================
// CHECKOUT
// ========================
function showCheckout() {
  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.classList.add('active');
    checkoutForm.scrollIntoView({ behavior: 'smooth' });
  }
}

function handleCheckout(e) {
  e.preventDefault();
  let isValid = true;
  const form = e.target;

  form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

  // Validate fields
  const fields = form.querySelectorAll('input[required]');
  fields.forEach(field => {
    if (!field.value.trim()) {
      field.closest('.form-group').classList.add('error');
      isValid = false;
    }
  });

  // Email validation
  const email = form.querySelector('#checkEmail');
  if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.closest('.form-group').classList.add('error');
    isValid = false;
  }

  // Phone validation
  const phone = form.querySelector('#checkPhone');
  if (phone && phone.value && !/^\d{10}$/.test(phone.value.replace(/\s/g, ''))) {
    phone.closest('.form-group').classList.add('error');
    isValid = false;
  }

  if (isValid) {
    cart = [];
    saveCart();
    showToast('Order placed successfully! Thank you! 🎉', '✅');
    form.reset();
    form.classList.remove('active');
    setTimeout(() => renderCart(), 500);
  }
}

// ========================
// FILTER & SORT HANDLERS
// ========================
function initFilters(category) {
  const priceFilter = document.getElementById('priceFilter');
  const sortFilter = document.getElementById('sortFilter');

  function applyFilters() {
    const opts = {};
    if (priceFilter && priceFilter.value) opts.priceRange = priceFilter.value;
    if (sortFilter && sortFilter.value) opts.sort = sortFilter.value;
    renderProducts(category, 'productGrid', opts);
  }

  if (priceFilter) priceFilter.addEventListener('change', applyFilters);
  if (sortFilter) sortFilter.addEventListener('change', applyFilters);
}

// ========================
// INITIALIZATION
// ========================
document.addEventListener('DOMContentLoaded', () => {
  // Theme
  initTheme();

  // Cart count
  updateCartCount();

  // Scroll effects
  initScrollEffects();

  // Search
  const searchInput = document.querySelector('.search-box input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
  }

  // Close search on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearch();
      closeModal();
    }
  });

  // Close modal on overlay click
  const modalOverlay = document.getElementById('quickViewModal');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Mobile nav dropdown toggle
  document.querySelectorAll('.nav-links > li > a').forEach(link => {
    link.addEventListener('click', handleDropdownToggle);
  });

  // Featured slider (homepage)
  if (document.querySelector('.slider-track')) {
    initFeaturedSlider();
  }

  // Product page rendering
  const pageCategory = document.body.getAttribute('data-category');
  if (pageCategory && allProducts[pageCategory]) {
    renderProducts(pageCategory, 'productGrid');
    initFilters(pageCategory);
  }

  // Cart page rendering
  if (document.getElementById('cartItems')) {
    renderCart();
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', validateContactForm);
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', handleNewsletter);
  }

  // Checkout form
  const checkoutForm = document.querySelector('#checkoutForm form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckout);
  }

  // Animate elements on scroll (intersection observer)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
});
