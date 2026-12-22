/**
 * Signature HUB — Editable Menu Data
 * Managed via /admin.html
 */

const MENU_CATEGORIES = [
  {
    "id": "pour-house",
    "label": "Pour House",
    "subtitle": "Signatures, Cocktails & Coolers",
    "image": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": "snacks",
    "label": "Snacks",
    "subtitle": "Bar Bites & Starters",
    "image": "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": "food",
    "label": "Food",
    "subtitle": "Mains, Breads & Comfort Plates",
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80"
  },
  {
    "id": "tea-coffee",
    "label": "Tea & Coffee",
    "subtitle": "Hot Brews & Cold Classics",
    "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80"
  }
];

const MENU_ITEMS = [
  {
    "category": "pour-house",
    "name": "Signature Hub Smoked Old Fashioned",
    "description": "House bourbon, aromatic bitters, demerara syrup, orange peel smoke.",
    "price": 599,
    "diet": "veg",
    "tag": "Signature",
    "image": "./images/signature-hub-smoked-old-fashioned-mxyh0vu5.jpg"
  },
  {
    "category": "pour-house",
    "name": "Classic Whiskey Sour",
    "description": "Whiskey shaken with fresh lime juice, simple syrup & silky foam.",
    "price": 381,
    "diet": "veg",
    "image": "./images/classic-whiskey-sour-mxyh51fh.jpg"
  },
  {
    "category": "pour-house",
    "name": "Virgin Mint Mojito",
    "description": "Muddled fresh mint, lime wedges, sparkling soda & crushed ice.",
    "price": 180,
    "diet": "veg",
    "tag": "Bestseller",
    "image": "./images/virgin-mint-mojito-mxyh5w45.jpg"
  },
  {
    "category": "pour-house",
    "name": "Blue Lagoon Cooler",
    "description": "Tangy citrus blend with blue curacao syrup and chilled fizz.",
    "price": 200,
    "diet": "veg"
  },
  {
    "category": "pour-house",
    "name": "Cucumber Basil Gin & Tonic",
    "description": "Crisp botanical gin, tonic water, cucumber ribbon & sweet basil.",
    "price": 420,
    "diet": "veg"
  },
  {
    "category": "pour-house",
    "name": "Berry Smash Mocktail",
    "description": "Mixed berry compote, fresh lemon, mint & sparkling tonic.",
    "price": 220,
    "diet": "veg"
  },
  {
    "category": "snacks",
    "name": "Crispy Paneer Chilli",
    "description": "Wok-tossed cottage cheese with bell peppers, garlic & spicy soy glaze.",
    "price": 280,
    "diet": "veg",
    "tag": "Bestseller"
  },
  {
    "category": "snacks",
    "name": "Peri-Peri Masala Fries",
    "description": "Golden crispy fries dusted with zesty peri-peri seasoning & dip.",
    "price": 160,
    "diet": "veg"
  },
  {
    "category": "snacks",
    "name": "Loaded Nachos Supreme",
    "description": "Tortilla chips topped with cheese sauce, jalapenos, salsa & sour cream.",
    "price": 240,
    "diet": "veg"
  },
  {
    "category": "snacks",
    "name": "Smoky Chicken Tikka",
    "description": "Char-grilled chicken morsels marinated in spiced yogurt & herbs.",
    "price": 340,
    "diet": "non-veg",
    "tag": "Signature"
  },
  {
    "category": "snacks",
    "name": "Crispy Garlic Chicken Wings",
    "description": "Juicy wings tossed in butter garlic chilli sauce with scallions.",
    "price": 320,
    "diet": "non-veg"
  },
  {
    "category": "snacks",
    "name": "Masala Peanut Chaat",
    "description": "Classic bar crunch with roasted peanuts, onion, tomato, lime & spices.",
    "price": 120,
    "diet": "veg"
  },
  {
    "category": "food",
    "name": "Signature Paneer Butter Masala",
    "description": "Rich tomato-cashew gravy finished with butter, cream & kasuri methi.",
    "price": 310,
    "diet": "veg",
    "tag": "Bestseller"
  },
  {
    "category": "food",
    "name": "Dal Tadka & Jeera Rice",
    "description": "Slow-simmered yellow lentils tempered with garlic, cumin & ghee.",
    "price": 260,
    "diet": "veg"
  },
  {
    "category": "food",
    "name": "Murgh Makhani (Butter Chicken)",
    "description": "Tender tandoori chicken simmered in velvety spiced tomato gravy.",
    "price": 380,
    "diet": "non-veg",
    "tag": "Signature"
  },
  {
    "category": "food",
    "name": "Veg Hakka Noodles",
    "description": "Street-style wok noodles tossed with crunchy veggies & aromatic sauces.",
    "price": 230,
    "diet": "veg"
  },
  {
    "category": "food",
    "name": "Chicken Dum Biryani",
    "description": "Fragrant basmati rice layered with spiced chicken, mint & caramelized onion.",
    "price": 360,
    "diet": "non-veg"
  },
  {
    "category": "food",
    "name": "Garlic Butter Naan",
    "description": "Soft clay-oven flatbread brushed with roasted garlic butter.",
    "price": 70,
    "diet": "veg"
  },
  {
    "category": "tea-coffee",
    "name": "Kulhad Masala Chai",
    "description": "Freshly brewed Indian tea infused with ginger, cardamom & whole spices.",
    "price": 60,
    "diet": "veg",
    "tag": "Bestseller"
  },
  {
    "category": "tea-coffee",
    "name": "Classic Cappuccino",
    "description": "Double espresso shot topped with steamed milk & velvety microfoam.",
    "price": 140,
    "diet": "veg"
  },
  {
    "category": "tea-coffee",
    "name": "Iced Caramel Cold Coffee",
    "description": "Chilled espresso blended with creamy milk, ice & caramel drizzle.",
    "price": 170,
    "diet": "veg",
    "tag": "Signature"
  },
  {
    "category": "tea-coffee",
    "name": "Lemon Honey Green Tea",
    "description": "Light, soothing green tea balanced with fresh lemon & golden honey.",
    "price": 90,
    "diet": "veg"
  }
];
