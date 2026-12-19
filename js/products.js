// THE ROYAL VEG KITCHEN - 100% Pure Vegetarian Catalog
const PRODUCTS = [
  { id: 1, name: "Paneer Butter Masala", category: "north-indian", price: 320, rating: 4.9, tag: "Bestseller", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80", desc: "Soft malai paneer cubes simmered in velvety tomato, cashew, and butter gravy." },
  { id: 2, name: "Shahi Paneer", category: "north-indian", price: 340, rating: 4.8, tag: "Royal", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80", desc: "Rich Mughlai-style cottage cheese curry finished with saffron and cream." },
  { id: 3, name: "Kadai Paneer", category: "north-indian", price: 330, rating: 4.8, tag: "Spicy", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80", desc: "Freshly pounded coriander and red chillies tossed with paneer and bell peppers." },
  { id: 4, name: "Dal Makhani", category: "north-indian", price: 280, rating: 4.9, tag: "Signature", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80", desc: "Black lentils slow-cooked overnight with churned butter and aromatic spices." },
  { id: 5, name: "Royal Veg Biryani", category: "north-indian", price: 310, rating: 4.8, tag: "Aromatic", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80", desc: "Long-grain basmati rice layered with spiced vegetables, saffron, and mint." },
  { id: 6, name: "Chole Bhature", category: "north-indian", price: 240, rating: 4.7, tag: "Classic", img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80", desc: "Punjabi spiced chickpeas served with fluffy golden fried bhature." },
  { id: 7, name: "Masala Dosa", category: "south-indian", price: 190, rating: 4.8, tag: "Crispy", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80", desc: "Golden rice-lentil crepe stuffed with spiced potato masala, sambar & chutneys." },
  { id: 8, name: "Mysore Paneer Dosa", category: "south-indian", price: 240, rating: 4.9, tag: "Chef Special", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80", desc: "Spicy garlic-chilli chutney spread layered with grated paneer." },
  { id: 9, name: "Idli Sambar Platter", category: "south-indian", price: 160, rating: 4.7, tag: "Light", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80", desc: "Steamed fluffy rice cakes paired with piping hot vegetable sambar." },
  { id: 10, name: "Veg Manchurian", category: "chinese", price: 230, rating: 4.8, tag: "Popular", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80", desc: "Crispy vegetable dumplings tossed in savory garlic-soy Manchurian sauce." },
  { id: 11, name: "Veg Hakka Noodles", category: "chinese", price: 220, rating: 4.7, tag: "Wok Tossed", img: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=700&q=80", desc: "Smoky stir-fried noodles with crunchy exotic veggies and pepper." },
  { id: 12, name: "Chilli Paneer Dry", category: "chinese", price: 270, rating: 4.9, tag: "Bestseller", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80", desc: "Golden paneer cubes glazed with bell peppers, spring onion, and chilli sauce." },
  { id: 13, name: "Margherita Pizza", category: "italian", price: 360, rating: 4.8, tag: "Wood Fired", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80", desc: "Classic San Marzano tomato sauce, fresh mozzarella, and basil leaves." },
  { id: 14, name: "White Sauce Pasta", category: "italian", price: 320, rating: 4.8, tag: "Creamy", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80", desc: "Penne pasta in silky Parmesan Alfredo sauce with broccoli and olives." },
  { id: 15, name: "Farmhouse Veg Pizza", category: "italian", price: 420, rating: 4.9, tag: "Loaded", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80", desc: "Loaded with sweet corn, jalapenos, olives, mushrooms, and extra cheese." },
  { id: 16, name: "Royal Veg Thali", category: "thali", price: 499, rating: 5.0, tag: "Grand Feast", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80", desc: "Complete royal platter: Shahi Paneer, Dal Makhani, Mix Veg, Pulao, Naan, Raita & Sweet." },
  { id: 17, name: "Maharaja Deluxe Thali", category: "thali", price: 649, rating: 5.0, tag: "Signature", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=700&q=80", desc: "An extravagant 14-item royal vegetarian feast served on traditional brassware." },
  { id: 18, name: "Paneer Tikka", category: "starters", price: 290, rating: 4.9, tag: "Tandoori", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80", desc: "Char-grilled cottage cheese marinated in spiced hung curd and saffron." },
  { id: 19, name: "Hara Bhara Kabab", category: "starters", price: 240, rating: 4.7, tag: "Crispy", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80", desc: "Spinach, green peas, and potato patties stuffed with spiced paneer." },
  { id: 20, name: "Gulab Jamun", category: "desserts", price: 140, rating: 4.9, tag: "Warm", img: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=700&q=80", desc: "Soft milk-solid dumplings soaked in warm cardamom-rose sugar syrup." },
  { id: 21, name: "Royal Rasmalai", category: "desserts", price: 170, rating: 4.9, tag: "Chilled", img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=700&q=80", desc: "Delicate chenna discs steeped in chilled saffron-pistachio rabri." },
  { id: 22, name: "Sizzling Chocolate Brownie", category: "desserts", price: 220, rating: 4.8, tag: "Eggless", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80", desc: "100% eggless fudgy walnut brownie topped with vanilla bean ice cream." },
  { id: 23, name: "Virgin Mint Mojito", category: "beverages", price: 150, rating: 4.8, tag: "Refreshing", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80", desc: "Fresh mint leaves, lime wedges, crushed ice, and sparkling soda." },
  { id: 24, name: "Royal Mango Lassi", category: "beverages", price: 140, rating: 4.9, tag: "Seasonal", img: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=80", desc: "Thick churned yogurt blended with Alphonso mango pulp and pistachios." }
];

function renderFoodCard(p) {
  const wish = JSON.parse(localStorage.getItem('rvk_wish') || '[]');
  const isWished = wish.includes(p.id);
  return `
    <div class="card food-card reveal visible">
      <div class="img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="food-tag">${p.tag}</span>
        <button class="wish-btn ${isWished ? 'active' : ''}" onclick="toggleWishlist(${p.id}, this)" aria-label="Wishlist">
          <i class="fa${isWished ? 's' : 'r'} fa-heart"></i>
        </button>
      </div>
      <div class="food-body">
        <div class="food-title-row">
          <h3>${p.name}</h3>
          <span class="veg-badge" title="100% Pure Vegetarian"></span>
        </div>
        <p class="food-desc">${p.desc}</p>
        <div class="food-meta">
          <span class="price">₹${p.price}</span>
          <span class="rating"><i class="fas fa-star"></i> ${p.rating}</span>
        </div>
        <div class="food-actions">
          <input type="number" class="qty-input" id="qty-${p.id}" value="1" min="1" max="20">
          <button class="btn btn-gold btn-sm" style="flex:1" onclick="addToCart(${p.id})">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>`;
}

function renderProducts(containerId, filterCat = 'all', limit = 0) {
  const el = document.getElementById(containerId);
  if (!el) return;
  let list = filterCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filterCat);
  if (limit > 0) list = list.slice(0, limit);
  el.innerHTML = list.map(renderFoodCard).join('');
}

function setupFilters(containerId) {
  const search = document.getElementById('searchInput');
  const cat = document.getElementById('categoryFilter');
  const sort = document.getElementById('sortFilter');
  if (!search && !cat && !sort) return;

  function apply() {
    let list = [...PRODUCTS];
    if (search && search.value.trim()) {
      const q = search.value.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    }
    if (cat && cat.value !== 'all') list = list.filter(p => p.category === cat.value);
    if (sort) {
      if (sort.value === 'low') list.sort((a,b) => a.price - b.price);
      if (sort.value === 'high') list.sort((a,b) => b.price - a.price);
      if (sort.value === 'rating') list.sort((a,b) => b.rating - a.rating);
    }
    const el = document.getElementById(containerId);
    if (el) el.innerHTML = list.length ? list.map(renderFoodCard).join('') : '<p>No vegetarian dishes found.</p>';
  }
  [search, cat, sort].forEach(ctrl => ctrl && ctrl.addEventListener('input', apply));
}
