/**
 * Swad Rasoi & Mithai - Products & Seed Data Engine
 * Initial seed catalog with 35+ authentic Indian sweets, chaat, chinese, mains & drinks
 */

const DEFAULT_CATEGORIES = [
  { id: 'sweets', name: 'Sweets & Mithai', icon: '🍬', description: 'Traditional pure desi ghee sweets & Bengali delights', active: true },
  { id: 'chaat', name: 'Chaat & Snacks', icon: '🌶️', description: 'Tangy, spicy street food delicacies & crispy snacks', active: true },
  { id: 'chinese', name: 'Chinese Delights', icon: '🍜', description: 'Wok-tossed noodles, fried rice & sizzling appetizers', active: true },
  { id: 'main-course', name: 'Main Course', icon: '🍛', description: 'Rich curries, fragrant biryanis & tandoori breads', active: true },
  { id: 'beverages', name: 'Beverages', icon: '🥤', description: 'Refreshing lassis, cooling shakes & traditional chai', active: true }
];

const DEFAULT_PRODUCTS = [
  // ================= 🍬 SWEETS (12 Items) =================
  {
    id: 'prod-sw-01',
    name: 'Rasgulla',
    category: 'sweets',
    price: 140,
    originalPrice: 160,
    rating: 4.9,
    reviewsCount: 342,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Pure Chenna',
    prepTime: '15 mins',
    portion: '4 Pcs / Pack',
    description: 'Fresh, melt-in-the-mouth soft and juicy authentic Bengali cottage cheese dumplings soaked in fragrant cardamom sugar syrup.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    tags: ['Bengali Sweet', 'Soft & Spongy', 'Low Sugar option']
  },
  {
    id: 'prod-sw-02',
    name: 'Rasmalai',
    category: 'sweets',
    price: 180,
    originalPrice: 200,
    rating: 4.9,
    reviewsCount: 512,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Chef Special',
    prepTime: '15 mins',
    portion: '2 Large Pcs',
    description: 'Royal dessert made of flattened chenna patties soaked in thick, creamy saffron-pistachio rabdi flavored with rich cardamom.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    tags: ['Kesar & Pista', 'Royal Sweet', 'Chilled Delight']
  },
  {
    id: 'prod-sw-03',
    name: 'Gulab Jamun',
    category: 'sweets',
    price: 120,
    originalPrice: 140,
    rating: 4.8,
    reviewsCount: 420,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Hot Favorite',
    prepTime: '10 mins',
    portion: '4 Pcs / Pack',
    description: 'Golden-fried khoya dumplings bathed in aromatic rose and saffron-infused warm sugar syrup. Served warm.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80',
    tags: ['Pure Mawa', 'Served Warm', 'All-Time Hit']
  },
  {
    id: 'prod-sw-04',
    name: 'Kaju Katli',
    category: 'sweets',
    price: 320,
    originalPrice: 360,
    rating: 4.9,
    reviewsCount: 680,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Premium Nut',
    prepTime: 'Ready',
    portion: '250g Box',
    description: 'Diamond-shaped delicate fudge crafted from handpicked Goan cashews and pure silver leaf. Delicate and silky texture.',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80',
    tags: ['100% Cashew', 'Festive Gift', 'Silver Vark']
  },
  {
    id: 'prod-sw-05',
    name: 'Soan Papdi',
    category: 'sweets',
    price: 150,
    originalPrice: 175,
    rating: 4.6,
    reviewsCount: 190,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Flaky Treat',
    prepTime: 'Ready',
    portion: '400g Box',
    description: 'Crisp, flaky and layered square dessert made with gram flour, clarified butter, roasted pistachios and aromatic almonds.',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80',
    tags: ['Desi Ghee', 'Crisp Flakes', 'Pistachio Topped']
  },
  {
    id: 'prod-sw-06',
    name: 'Kesariya Jalebi',
    category: 'sweets',
    price: 130,
    originalPrice: 150,
    rating: 4.8,
    reviewsCount: 310,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Fresh & Crisp',
    prepTime: '15 mins',
    portion: '250g',
    description: 'Spiral crispy golden jalebis fried in pure desi ghee and immersed in luscious kesar-infused sugar syrup. Served piping hot.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    tags: ['Piping Hot', 'Desi Ghee', 'Crunchy']
  },
  {
    id: 'prod-sw-07',
    name: 'Special Milk Cake',
    category: 'sweets',
    price: 240,
    originalPrice: 270,
    rating: 4.7,
    reviewsCount: 220,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Grainy Texture',
    prepTime: 'Ready',
    portion: '250g Box',
    description: 'Traditional Alwar-style slow cooked caramelized solid milk fudge with distinct dual-tone brown gradient and nutty aroma.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    tags: ['Slow Cooked', 'Rich Mawa', 'Caramel']
  },
  {
    id: 'prod-sw-08',
    name: 'Motichoor Laddu',
    category: 'sweets',
    price: 160,
    originalPrice: 190,
    rating: 4.8,
    reviewsCount: 410,
    isVeg: true,
    isFeatured: true,
    isBestseller: false,
    badge: 'Pure Desi Ghee',
    prepTime: 'Ready',
    portion: '250g Box',
    description: 'Tiny gram flour pearls fried in desi ghee, blended with aromatic saffron syrup, melon seeds, and hand-rolled with love.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    tags: ['Prasad Sweet', 'Melon Seeds', 'Aromatic']
  },
  {
    id: 'prod-sw-09',
    name: 'Besan Laddu',
    category: 'sweets',
    price: 150,
    originalPrice: 175,
    rating: 4.7,
    reviewsCount: 280,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Homestyle',
    prepTime: 'Ready',
    portion: '250g Box',
    description: 'Slow roasted coarse gram flour in golden ghee with crunchy almonds, cardamom powder, and unrefined raw boora sugar.',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80',
    tags: ['Slow Roasted', 'Nutty Flavor', 'Classic']
  },
  {
    id: 'prod-sw-10',
    name: 'Pista Mawa Barfi',
    category: 'sweets',
    price: 210,
    originalPrice: 240,
    rating: 4.7,
    reviewsCount: 195,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Mawa Rich',
    prepTime: 'Ready',
    portion: '250g Box',
    description: 'Rich condensed milk fudge generously layered with roasted pistachio slivers and cardamom essence.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80',
    tags: ['Pistachio', 'Smooth Khoya', 'Traditional']
  },
  {
    id: 'prod-sw-11',
    name: 'Royal Cham Cham',
    category: 'sweets',
    price: 150,
    originalPrice: 175,
    rating: 4.8,
    reviewsCount: 165,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Mawa Stuffed',
    prepTime: '15 mins',
    portion: '4 Pcs',
    description: 'Elongated juicy chenna sweet gently stuffed with sweetened mawa, saffron glaze and desiccated coconut coating.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    tags: ['Stuffed Sweet', 'Coconut Coated', 'Bengali Classic']
  },
  {
    id: 'prod-sw-12',
    name: 'Nolen Gur Sandesh',
    category: 'sweets',
    price: 190,
    originalPrice: 220,
    rating: 4.9,
    reviewsCount: 230,
    isVeg: true,
    isFeatured: true,
    isBestseller: false,
    badge: 'Date Palm Jaggery',
    prepTime: 'Ready',
    portion: '4 Pcs',
    description: 'Artisanal Bengali cottage cheese fudge infused with authentic winter date palm jaggery (Nolen Gur) and pistachios.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    tags: ['Natural Jaggery', 'Delicate', 'Bengali Gourmet']
  },

  // ================= 🌶️ CHAAT & SNACKS (8 Items) =================
  {
    id: 'prod-ch-01',
    name: 'Aloo Tikki Chaat',
    category: 'chaat',
    price: 110,
    originalPrice: 130,
    rating: 4.9,
    reviewsCount: 520,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Crispy Gold',
    prepTime: '15 mins',
    portion: '1 Plate (2 Tikkis)',
    description: 'Crispy spiced potato cutlets topped with warm white pea ragda, whisked sweet yogurt, spicy mint chutney, and tangy saunth.',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
    tags: ['Street Food Hero', 'Tangy & Spicy', 'Extra Crisp']
  },
  {
    id: 'prod-ch-02',
    name: 'Dahi Papdi Chaat',
    category: 'chaat',
    price: 120,
    originalPrice: 140,
    rating: 4.8,
    reviewsCount: 460,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Customer Fav',
    prepTime: '10 mins',
    portion: '1 Plate',
    description: 'Crunchy flour crisps layered with boiled spiced potatoes, chickpeas, chilled sweetened curd, dual chutneys, and fine sev.',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
    tags: ['Creamy Yogurt', 'Crunchy Sev', 'Sweet & Sour']
  },
  {
    id: 'prod-ch-03',
    name: 'Golgappa / Pani Puri',
    category: 'chaat',
    price: 80,
    originalPrice: 99,
    rating: 4.9,
    reviewsCount: 890,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: '8 Pcs Platter',
    prepTime: '10 mins',
    portion: '8 Puris + 2 Waters',
    description: 'Crispy hollow semolina puris packed with spiced potato-chickpea stuffing, served with chilled mint-coriander water & sweet tamarind water.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    tags: ['Signature Pani', 'Spicy Mint', 'Sweet Saunth']
  },
  {
    id: 'prod-ch-04',
    name: 'Dahi Bhalla',
    category: 'chaat',
    price: 130,
    originalPrice: 150,
    rating: 4.8,
    reviewsCount: 390,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Velvety Soft',
    prepTime: '10 mins',
    portion: '2 Large Bhallas',
    description: 'Pillowy soft lentil dumplings soaked in creamy whipped yogurt, finished with roasted cumin powder, red chili, and pomegranate pearls.',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
    tags: ['Urad Dal', 'Anar Dana', 'Cooling']
  },
  {
    id: 'prod-ch-05',
    name: 'Punjabi Samosa (2 Pcs)',
    category: 'chaat',
    price: 60,
    originalPrice: 70,
    rating: 4.8,
    reviewsCount: 750,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Chai Partner',
    prepTime: '10 mins',
    portion: '2 Pcs with Chutneys',
    description: 'Flaky, pyramid-shaped golden pastries stuffed with spicy tempered potatoes, green peas, raisins, and roasted cashews.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    tags: ['Crisp Crust', 'Green Chutney', 'Kaju Kishmish']
  },
  {
    id: 'prod-ch-06',
    name: 'Khasta Pyaaz Kachori',
    category: 'chaat',
    price: 70,
    originalPrice: 80,
    rating: 4.7,
    reviewsCount: 310,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Rajasthani',
    prepTime: '10 mins',
    portion: '2 Pcs',
    description: 'Crispy and puffed Rajasthani kachoris loaded with spicy caramelized onion and aromatic lentil masala. Served with date-tamarind dip.',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
    tags: ['Spicy Onion', 'Crispy Layer', 'Jodhpur Special']
  },
  {
    id: 'prod-ch-07',
    name: 'Special Pav Bhaji',
    category: 'chaat',
    price: 160,
    originalPrice: 185,
    rating: 4.9,
    reviewsCount: 620,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Extra Butter',
    prepTime: '15 mins',
    portion: 'Bhaji + 2 Butter Pavs',
    description: 'Mashed medley of fresh vegetables simmered in rich spices and generous Amul butter, served with toasted buttery pav buns and lemon wedges.',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
    tags: ['Amul Butter', 'Toasted Pav', 'Mumbai Style']
  },
  {
    id: 'prod-ch-08',
    name: 'Crispy Veg Cutlet',
    category: 'chaat',
    price: 90,
    originalPrice: 110,
    rating: 4.6,
    reviewsCount: 180,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Crunchy Snack',
    prepTime: '15 mins',
    portion: '2 Pcs',
    description: 'Golden crumb-fried patties of beetroot, potato, carrots, and french beans seasoned with aromatic garam masala.',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
    tags: ['Hearty Veg', 'Beetroot Touch', 'Green Mint Dip']
  },

  // ================= 🍜 CHINESE FOOD (7 Items) =================
  {
    id: 'prod-cn-01',
    name: 'Desi Veg Chowmein',
    category: 'chinese',
    price: 140,
    originalPrice: 160,
    rating: 4.8,
    reviewsCount: 430,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Wok Sizzler',
    prepTime: '15 mins',
    portion: 'Serves 1-2',
    description: 'Street-style wok-tossed noodles with shredded cabbage, capsicum, carrots, onions, spring greens, dark soy and spicy chili oil.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
    tags: ['Desi Chinese', 'Wok Hei', 'Spicy Soy']
  },
  {
    id: 'prod-cn-02',
    name: 'Chilli Garlic Hakka Noodles',
    category: 'chinese',
    price: 160,
    originalPrice: 180,
    rating: 4.7,
    reviewsCount: 380,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Garlic Punch',
    prepTime: '15 mins',
    portion: 'Serves 1-2',
    description: 'Long silky noodles tossed with julienned vegetables, roasted garlic cloves, red chili flakes, and toasted sesame oil.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
    tags: ['Roasted Garlic', 'Silky Noodles', 'Aromatic']
  },
  {
    id: 'prod-cn-03',
    name: 'Schezwan Fried Rice',
    category: 'chinese',
    price: 170,
    originalPrice: 195,
    rating: 4.8,
    reviewsCount: 350,
    isVeg: true,
    isFeatured: true,
    isBestseller: false,
    badge: 'Fiery & Spicy',
    prepTime: '15 mins',
    portion: 'Serves 1-2',
    description: 'Steamed basmati rice stir-fried in intense house-made fiery Schezwan sauce with finely chopped crunchy vegetables.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80',
    tags: ['Schezwan Sauce', 'Basmati Rice', 'Crunchy Veg']
  },
  {
    id: 'prod-cn-04',
    name: 'Veg Manchurian (Dry/Gravy)',
    category: 'chinese',
    price: 180,
    originalPrice: 210,
    rating: 4.9,
    reviewsCount: 490,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Party Hit',
    prepTime: '20 mins',
    portion: '8 Dumplings',
    description: 'Crispy fried vegetable dumplings tossed in a savory, tangy Manchurian sauce bursting with ginger, garlic, and fresh scallions.',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80',
    tags: ['Ginger Garlic', 'Crispy Balls', 'Tangy Gravy']
  },
  {
    id: 'prod-cn-05',
    name: 'Chilli Paneer (Dry)',
    category: 'chinese',
    price: 210,
    originalPrice: 240,
    rating: 4.9,
    reviewsCount: 610,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Top Starter',
    prepTime: '15 mins',
    portion: 'Serves 2',
    description: 'Succulent cubes of fresh cottage cheese batter-fried and tossed with crunchy bell peppers, shallots, green chilies, and tangy soya sauce.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
    tags: ['Fresh Paneer', 'Capsicum Crunch', 'Spicy Indo-Chinese']
  },
  {
    id: 'prod-cn-06',
    name: 'Crispy Veg Spring Rolls',
    category: 'chinese',
    price: 150,
    originalPrice: 175,
    rating: 4.7,
    reviewsCount: 290,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Golden Crisp',
    prepTime: '15 mins',
    portion: '6 Pcs + Sweet Chili Dip',
    description: 'Ultra-crispy golden pastry wraps stuffed with seasoned shredded vegetables and glass noodles. Served with sweet chili sauce.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    tags: ['Golden Crust', 'Sweet Chili Dip', 'Finger Food']
  },
  {
    id: 'prod-cn-07',
    name: 'Steamed Veg Momos',
    category: 'chinese',
    price: 130,
    originalPrice: 150,
    rating: 4.8,
    reviewsCount: 540,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Himalayan Style',
    prepTime: '15 mins',
    portion: '8 Pcs + Spicy Dip',
    description: 'Thin-skinned steamed Tibetan dumplings packed with finely minced cabbage, carrots, onions, and herbs. Served with fiery garlic-red chili dip.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80',
    tags: ['Steamed', 'Fiery Dip', 'Juicy Veggies']
  },

  // ================= 🍛 MAIN FOOD (7 Items) =================
  {
    id: 'prod-mn-01',
    name: 'Paneer Butter Masala',
    category: 'main-course',
    price: 260,
    originalPrice: 290,
    rating: 4.9,
    reviewsCount: 780,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'All-Time Legend',
    prepTime: '20 mins',
    portion: 'Serves 2',
    description: 'Soft malai paneer cubes simmered in a velvety, rich tomato, butter and cashew cream gravy perfumed with dried fenugreek leaves (Kasuri Methi).',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    tags: ['Amul Butter', 'Kasuri Methi', 'Makhani Gravy']
  },
  {
    id: 'prod-mn-02',
    name: 'Royal Shahi Paneer',
    category: 'main-course',
    price: 270,
    originalPrice: 300,
    rating: 4.8,
    reviewsCount: 490,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Mughlai Royalty',
    prepTime: '20 mins',
    portion: 'Serves 2',
    description: 'Fit for royalty — tender cottage cheese bathed in an opulent white gravy made of cashew paste, melon seeds, saffron, and aromatic spices.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
    tags: ['Kesar Gravy', 'Cashew Cream', 'Mughlai']
  },
  {
    id: 'prod-mn-03',
    name: 'Slow Cooked Dal Makhani',
    category: 'main-course',
    price: 230,
    originalPrice: 260,
    rating: 4.9,
    reviewsCount: 840,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Overnight Simmered',
    prepTime: '15 mins',
    portion: 'Serves 2',
    description: 'Whole black lentils and kidney beans slow-cooked overnight on gentle charcoal fire, enriched with butter, cream, and roasted spices.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    tags: ['Charcoal Cooked', 'Creamy Urad', 'Pure Ghee']
  },
  {
    id: 'prod-mn-04',
    name: 'Dum Hyderabadi Veg Biryani',
    category: 'main-course',
    price: 240,
    originalPrice: 280,
    rating: 4.9,
    reviewsCount: 670,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Handi Cooked',
    prepTime: '25 mins',
    portion: 'Serves 1-2 (with Raita)',
    description: 'Aromatic long-grain basmati rice layered with garden fresh vegetables, saffron, mint, and fried onions, cooked in sealed earthen pot on dum.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    tags: ['Dum Pukht', 'Saffron Rice', 'Served with Raita']
  },
  {
    id: 'prod-mn-05',
    name: 'Amritsari Butter Naan',
    category: 'main-course',
    price: 55,
    originalPrice: 65,
    rating: 4.8,
    reviewsCount: 920,
    isVeg: true,
    isFeatured: false,
    isBestseller: true,
    badge: 'Tandoor Baked',
    prepTime: '10 mins',
    portion: '1 Pc',
    description: 'Soft and pillowy leavened flatbread baked in intense clay tandoor and brushed lavishly with fresh golden butter.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    tags: ['Clay Oven', 'Fluffy', 'Amul Butter']
  },
  {
    id: 'prod-mn-06',
    name: 'Crispy Tandoori Roti',
    category: 'main-course',
    price: 30,
    originalPrice: 35,
    rating: 4.7,
    reviewsCount: 450,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: '100% Whole Wheat',
    prepTime: '10 mins',
    portion: '1 Pc (Butter optional)',
    description: 'Healthy and traditional stone-ground whole wheat flatbread baked against the searing clay walls of a charcoal tandoor.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    tags: ['Whole Wheat', 'Healthy', 'Charred Edge']
  },
  {
    id: 'prod-mn-07',
    name: 'Fragrant Jeera Rice',
    category: 'main-course',
    price: 130,
    originalPrice: 150,
    rating: 4.7,
    reviewsCount: 310,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Aromatic Cumin',
    prepTime: '15 mins',
    portion: 'Serves 2',
    description: 'Steamed aged basmati rice tempered in pure desi ghee with whole roasted cumin seeds and fresh coriander.',
    image: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=600&q=80',
    tags: ['Desi Ghee', 'Roasted Jeera', 'Fluffy Grains']
  },

  // ================= 🥤 BEVERAGES (9 Items) =================
  {
    id: 'prod-bv-01',
    name: 'Kulhad Masala Chai',
    category: 'beverages',
    price: 45,
    originalPrice: 50,
    rating: 4.9,
    reviewsCount: 650,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Earthen Kulhad',
    prepTime: '10 mins',
    portion: '200ml Kulhad',
    description: 'Piping hot full-cream milk tea brewed with hand-crushed ginger, green cardamom, cinnamon, cloves, and premium Assam tea leaves.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    tags: ['Ginger & Elaichi', 'Earthen Cup', 'Hot & Fresh']
  },
  {
    id: 'prod-bv-02',
    name: 'Creamy Cold Coffee with Ice Cream',
    category: 'beverages',
    price: 120,
    originalPrice: 140,
    rating: 4.8,
    reviewsCount: 410,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'With Vanilla Scoop',
    prepTime: '10 mins',
    portion: '350ml Glass',
    description: 'Frothy, thick blended espresso coffee with chilled full-cream milk, chocolate drizzle, and a scoop of vanilla ice cream.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
    tags: ['Espresso Blend', 'Chocolate Swirl', 'Ice Cream Topping']
  },
  {
    id: 'prod-bv-03',
    name: 'Alphonso Mango Shake',
    category: 'beverages',
    price: 130,
    originalPrice: 150,
    rating: 4.9,
    reviewsCount: 520,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: '100% Real Mango',
    prepTime: '10 mins',
    portion: '350ml Glass',
    description: 'Thick, creamy milkshake made from pure Ratnagiri Alphonso mango pulp, topped with chopped pistachios and almonds.',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80',
    tags: ['Real Alphonso', 'Dry Fruits', 'Seasonal Special']
  },
  {
    id: 'prod-bv-04',
    name: 'Special Malai Sweet Lassi',
    category: 'beverages',
    price: 90,
    originalPrice: 105,
    rating: 4.9,
    reviewsCount: 680,
    isVeg: true,
    isFeatured: true,
    isBestseller: true,
    badge: 'Thick Malai Layer',
    prepTime: '10 mins',
    portion: '350ml Kulhad',
    description: 'Traditional Punjabi churned sweet yogurt drink served chilled in clay kulhad, topped with a thick dollop of fresh malai and rose syrup.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
    tags: ['Clay Kulhad', 'Fresh Malai', 'Rose Water']
  },
  {
    id: 'prod-bv-05',
    name: 'Fresh Lime Soda (Sweet & Salt)',
    category: 'beverages',
    price: 65,
    originalPrice: 75,
    rating: 4.7,
    reviewsCount: 290,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Instant Refresh',
    prepTime: '5 mins',
    portion: '300ml Glass',
    description: 'Sparkling club soda infused with freshly squeezed kagzi lemons, black rock salt, mint leaves, and roasted cumin powder.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    tags: ['Kagzi Lemon', 'Fizzy Soda', 'Cooling Mint']
  },
  {
    id: 'prod-bv-06',
    name: 'Coca-Cola Can (330ml)',
    category: 'beverages',
    price: 50,
    originalPrice: 50,
    rating: 4.6,
    reviewsCount: 210,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Chilled Can',
    prepTime: 'Ready',
    portion: '330ml Can',
    description: 'Classic chilled refreshing Coca-Cola can served chilled with ice cup upon request.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
    tags: ['Chilled', 'Fizzy', 'Original Taste']
  },
  {
    id: 'prod-bv-07',
    name: 'Sprite Can (330ml)',
    category: 'beverages',
    price: 50,
    originalPrice: 50,
    rating: 4.6,
    reviewsCount: 190,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Chilled Can',
    prepTime: 'Ready',
    portion: '330ml Can',
    description: 'Crisp, refreshing lemon-lime flavored carbonated soft drink served chilled.',
    image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=600&q=80',
    tags: ['Lemon Lime', 'Chilled', 'Thirst Quencher']
  },
  {
    id: 'prod-bv-08',
    name: 'Packaged Mineral Water (1L)',
    category: 'beverages',
    price: 25,
    originalPrice: 25,
    rating: 4.8,
    reviewsCount: 150,
    isVeg: true,
    isFeatured: false,
    isBestseller: false,
    badge: 'Purified & Sealed',
    prepTime: 'Ready',
    portion: '1 Litre Bottle',
    description: 'Sealed 1 Litre packaged mineral water with added electrolytes for pure and clean hydration.',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80',
    tags: ['1 Litre', 'Sealed Bottle', 'Mineral Rich']
  },
  {
    id: 'prod-bv-09',
    name: 'Fresh Orange Juice',
    category: 'beverages',
    price: 110,
    originalPrice: 130,
    rating: 4.8,
    reviewsCount: 310,
    isVeg: true,
    isFeatured: true,
    isBestseller: false,
    badge: 'No Added Sugar',
    prepTime: '10 mins',
    portion: '300ml Glass',
    description: '100% freshly pressed Nagpur oranges with pulp, rich in natural Vitamin C and invigorating citrus flavor.',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    tags: ['100% Fresh', 'Nagpur Orange', 'Cold Pressed']
  }
];

const DEFAULT_COUPONS = [
  {
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    minOrder: 200,
    maxDiscount: 100,
    description: 'Get 10% OFF on all orders above ₹200 (Max ₹100)',
    active: true,
    expiry: '2026-12-31'
  },
  {
    code: 'SWEET20',
    type: 'category',
    category: 'sweets',
    value: 20,
    minOrder: 300,
    maxDiscount: 150,
    description: 'Get 20% OFF exclusively on our handcrafted Sweets catalog above ₹300',
    active: true,
    expiry: '2026-12-31'
  },
  {
    code: 'FIRSTORDER',
    type: 'fixed',
    value: 50,
    minOrder: 250,
    description: 'Flat ₹50 OFF on your first food order above ₹250',
    active: true,
    expiry: '2026-12-31'
  },
  {
    code: 'FESTIVE100',
    type: 'fixed',
    value: 100,
    minOrder: 600,
    description: 'Special Festive Bonanza: Flat ₹100 OFF on orders above ₹600',
    active: true,
    expiry: '2026-12-31'
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 'rev-01',
    name: 'Ananya Sharma',
    city: 'New Delhi',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: '2 days ago',
    comment: 'The Rasmalai and Paneer Butter Masala are unmatched! Delivered hot and the desi ghee aroma filled our dining room. 10/10 service!'
  },
  {
    id: 'rev-02',
    name: 'Rajesh Verma',
    city: 'Noida',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: '1 week ago',
    comment: 'Ordered 2kg Kaju Katli and Golgappa kit for our family gathering. The packaging was eco-friendly and food quality was exceptionally fresh.'
  },
  {
    id: 'rev-03',
    name: 'Pooja Agarwal',
    city: 'Gurugram',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Best Chaat in town! The Aloo Tikki was super crispy and the Dal Makhani reminded me of classic Punjab highway dhabas. Highly recommended.'
  },
  {
    id: 'rev-04',
    name: 'Vikram Mehta',
    city: 'Delhi NCR',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Seamless ordering experience and fast delivery within 28 minutes. Everything was warm, fresh, and authentically spiced.'
  }
];

const DEFAULT_ORDERS = [
  {
    orderId: 'SWAD-8921',
    customer: {
      name: 'Rohan Malhotra',
      email: 'rohan.m@example.com',
      phone: '+91 98765 43210',
      address: 'B-402, Royal Palms, Sector 62',
      city: 'Noida',
      pincode: '201301'
    },
    items: [
      { id: 'prod-sw-02', name: 'Rasmalai', price: 180, quantity: 2, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80' },
      { id: 'prod-ch-01', name: 'Aloo Tikki Chaat', price: 110, quantity: 2, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80' },
      { id: 'prod-bv-04', name: 'Special Malai Sweet Lassi', price: 90, quantity: 2, image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80' }
    ],
    subtotal: 760,
    discount: 76,
    couponCode: 'WELCOME10',
    tax: 34.2,
    deliveryFee: 0,
    total: 718.2,
    paymentMethod: 'UPI (GPay)',
    paymentStatus: 'Paid',
    orderStatus: 'Delivered',
    date: '2026-08-22T19:30:00.000Z',
    deliverySlot: 'Standard (30-40 mins)'
  },
  {
    orderId: 'SWAD-8922',
    customer: {
      name: 'Meera Sengupta',
      email: 'meera.s@example.com',
      phone: '+91 98112 34567',
      address: 'Flat 12, Gulmohar Apartments, Saket',
      city: 'New Delhi',
      pincode: '110017'
    },
    items: [
      { id: 'prod-mn-01', name: 'Paneer Butter Masala', price: 260, quantity: 1, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80' },
      { id: 'prod-mn-03', name: 'Slow Cooked Dal Makhani', price: 230, quantity: 1, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80' },
      { id: 'prod-mn-05', name: 'Amritsari Butter Naan', price: 55, quantity: 4, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80' }
    ],
    subtotal: 710,
    discount: 50,
    couponCode: 'FIRSTORDER',
    tax: 33,
    deliveryFee: 0,
    total: 693,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    orderStatus: 'Out for Delivery',
    date: '2026-08-22T21:15:00.000Z',
    deliverySlot: 'Express Delivery'
  },
  {
    orderId: 'SWAD-8923',
    customer: {
      name: 'Amitabh Sen',
      email: 'amitabh.sen@example.com',
      phone: '+91 99000 88776',
      address: 'Villa 18, Green Meadows, DLF Phase 5',
      city: 'Gurugram',
      pincode: '122002'
    },
    items: [
      { id: 'prod-sw-04', name: 'Kaju Katli', price: 320, quantity: 2, image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80' },
      { id: 'prod-sw-06', name: 'Kesariya Jalebi', price: 130, quantity: 2, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80' }
    ],
    subtotal: 900,
    discount: 100,
    couponCode: 'FESTIVE100',
    tax: 40,
    deliveryFee: 0,
    total: 840,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending',
    orderStatus: 'Preparing',
    date: '2026-08-23T00:10:00.000Z',
    deliverySlot: 'Standard'
  }
];

// Helper to initialize and retrieve LocalStorage data
window.StorageEngine = {
  KEYS: {
    PRODUCTS: 'swad_products_v1',
    CATEGORIES: 'swad_categories_v1',
    COUPONS: 'swad_coupons_v1',
    REVIEWS: 'swad_reviews_v1',
    ORDERS: 'swad_orders_v1',
    CART: 'swad_cart_v1',
    USER: 'swad_user_v1',
    WISHLIST: 'swad_wishlist_v1',
    ADMIN_SESSION: 'swad_admin_session_v1'
  },

  init() {
    if (!localStorage.getItem(this.KEYS.PRODUCTS)) {
      localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    }
    if (!localStorage.getItem(this.KEYS.CATEGORIES)) {
      localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
    }
    if (!localStorage.getItem(this.KEYS.COUPONS)) {
      localStorage.setItem(this.KEYS.COUPONS, JSON.stringify(DEFAULT_COUPONS));
    }
    if (!localStorage.getItem(this.KEYS.REVIEWS)) {
      localStorage.setItem(this.KEYS.REVIEWS, JSON.stringify(DEFAULT_REVIEWS));
    }
    if (!localStorage.getItem(this.KEYS.ORDERS)) {
      localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
    }
    if (!localStorage.getItem(this.KEYS.CART)) {
      localStorage.setItem(this.KEYS.CART, JSON.stringify([]));
    }
    if (!localStorage.getItem(this.KEYS.WISHLIST)) {
      localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(['prod-sw-01', 'prod-ch-01']));
    }
  },

  getProducts() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.PRODUCTS)) || DEFAULT_PRODUCTS;
    } catch (e) {
      return DEFAULT_PRODUCTS;
    }
  },

  saveProducts(products) {
    localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(products));
  },

  getCategories() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.CATEGORIES)) || DEFAULT_CATEGORIES;
    } catch (e) {
      return DEFAULT_CATEGORIES;
    }
  },

  saveCategories(categories) {
    localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(categories));
  },

  getCoupons() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.COUPONS)) || DEFAULT_COUPONS;
    } catch (e) {
      return DEFAULT_COUPONS;
    }
  },

  saveCoupons(coupons) {
    localStorage.setItem(this.KEYS.COUPONS, JSON.stringify(coupons));
  },

  getOrders() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.ORDERS)) || DEFAULT_ORDERS;
    } catch (e) {
      return DEFAULT_ORDERS;
    }
  },

  saveOrders(orders) {
    localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(orders));
  },

  getReviews() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.REVIEWS)) || DEFAULT_REVIEWS;
    } catch (e) {
      return DEFAULT_REVIEWS;
    }
  },

  saveReviews(reviews) {
    localStorage.setItem(this.KEYS.REVIEWS, JSON.stringify(reviews));
  },

  getCart() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.CART)) || [];
    } catch (e) {
      return [];
    }
  },

  saveCart(cart) {
    localStorage.setItem(this.KEYS.CART, JSON.stringify(cart));
  },

  getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.WISHLIST)) || [];
    } catch (e) {
      return [];
    }
  },

  saveWishlist(wishlist) {
    localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(wishlist));
  },

  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.USER)) || null;
    } catch (e) {
      return null;
    }
  },

  setCurrentUser(user) {
    if (user) {
      localStorage.setItem(this.KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(this.KEYS.USER);
    }
  }
};

// Initialize immediately upon script execution
window.StorageEngine.init();
