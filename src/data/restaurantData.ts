export interface Dish {
  id: string;
  name: string;
  category: 'Prime Cuts' | 'Wood-Fired Mains' | 'Starters & Raw' | 'Sides' | 'Pastry & Sweets' | 'Cocktails';
  price: number;
  description: string;
  ingredients: string[];
  winePairing?: string;
  dietary?: ('GF' | 'DF' | 'V' | 'Signature')[];
  image: string;
}

export interface DiningSpace {
  id: string;
  name: string;
  capacity: string;
  headline: string;
  description: string;
  features: string[];
  image: string;
}

export const MENU_ITEMS: Dish[] = [
  {
    id: 'ember-ribeye',
    name: 'Ember-Grilled Dry-Aged Ribeye',
    category: 'Prime Cuts',
    price: 68,
    description: '45-day dry-aged USDA Prime ribeye seared over white oak coals, roasted marrow bone, charred baby leeks, Maldon flaky sea salt.',
    ingredients: ['Dry-Aged Prime Ribeye', 'Roasted Veal Bone Marrow', 'Charred Spring Leeks', 'Maldon Flake Salt', 'Rosemary-Thyme Basting Butter'],
    winePairing: '2019 Caymus Vineyards Cabernet Sauvignon, Napa Valley',
    dietary: ['GF', 'Signature'],
    image: '/src/assets/images/dish_wood_fired_ribeye_1793550876939.jpg',
  },
  {
    id: 'oak-short-rib',
    name: 'Oak-Smoked Wagyu Short Rib',
    category: 'Prime Cuts',
    price: 54,
    description: 'Slow-smoked for 14 hours over aged hickory, fermented black garlic glaze, parsnip silk, smoked shallot crumble.',
    ingredients: ['Snake River Farms Wagyu Short Rib', 'Black Garlic Reduction', 'Parsnip Purée', 'Pickled Mustard Seeds', 'Smoked Beef Jus'],
    winePairing: '2020 Domaine de la Janasse Châteauneuf-du-Pape, Rhône',
    dietary: ['GF', 'Signature'],
    image: '/src/assets/images/dish_smoked_short_rib_1793550896501.jpg',
  },
  {
    id: 'roasted-salmon',
    name: 'Cedar Plank Fire-Roasted King Salmon',
    category: 'Wood-Fired Mains',
    price: 44,
    description: 'Wild Alaskan king salmon roasted on charred red cedar, green herb emulsion, blistered heirloom cherry tomatoes, preserved Meyer lemon.',
    ingredients: ['Wild King Salmon', 'Red Cedar Plank', 'Chive-Dill Oil', 'Charred Lemon', 'Sea Fennel'],
    winePairing: '2021 Kistler Vineyards Les Noisetiers Chardonnay, Sonoma Coast',
    dietary: ['GF', 'DF'],
    image: '/src/assets/images/dish_roasted_salmon_1793550896817.jpg',
  },
  {
    id: 'burrata-heirloom',
    name: 'Charred Heirloom & Smoked Burrata',
    category: 'Starters & Raw',
    price: 24,
    description: 'Creamy artisanal burrata smoked over applewood embers, multicolored heirloom tomatoes, basil oil, toasted sourdough crisps.',
    ingredients: ['Local Smoked Burrata', 'Heirloom Tomatoes', 'Sourdough Focaccia', 'Aged Balsamic Tradizionale', 'Opal Basil'],
    winePairing: '2022 Gravner Ribolla Gialla, Friuli-Venezia Giulia',
    dietary: ['V', 'Signature'],
    image: '/src/assets/images/ember_restaurant_interior_1793550876304.jpg',
  },
  {
    id: 'truffle-fries',
    name: 'Duck Fat & Truffle Fries',
    category: 'Sides',
    price: 18,
    description: 'Hand-cut Russet potatoes triple-cooked in duck fat, shaved 24-month Parmigiano-Reggiano, black winter truffle aioli.',
    ingredients: ['Idaho Russet Potatoes', 'Rendered Duck Fat', 'Black Summer Truffle', 'Aged Parmigiano', 'Fleur de Sel'],
    winePairing: 'Billecart-Salmon Brut Rosé Champagne',
    dietary: ['GF'],
    image: '/src/assets/images/hero_wood_fire_steak_1793550875391.jpg',
  },
  {
    id: 'chocolate-fondant',
    name: 'Smoked Dark Chocolate Fondant',
    category: 'Pastry & Sweets',
    price: 20,
    description: 'Valrhona 72% Guanaja molten chocolate cake with subtle oak smoke, bourbon vanilla bean gelato, candied cacao nibs.',
    ingredients: ['Valrhona 72% Dark Chocolate', 'Bourbon Vanilla Bean Gelato', 'Sea Salt Flakes', 'Smoked Cocoa Butter', 'Blackberries'],
    winePairing: 'Taylor Fladgate 20-Year-Old Tawny Port, Douro',
    dietary: ['V', 'Signature'],
    image: '/src/assets/images/dish_chocolate_fondant_1793550897786.jpg',
  },
];

export const DINING_SPACES: DiningSpace[] = [
  {
    id: 'main-dining',
    name: 'The Main Hearth Room',
    capacity: 'Up to 70 Guests',
    headline: 'Immersive Ambiance Anchored by Open Fire',
    description: 'Warm, dimly illuminated room featuring custom dark oak banquettes, blackened steel fixtures, and an unobstructed panorama of our 12-foot exhibition wood-burning hearth.',
    features: ['Exhibition Kitchen View', 'Full A La Carte Menu', 'Candlelit Intimacy', 'Bespoke Sommelier Service'],
    image: '/src/assets/images/ember_restaurant_interior_1793550876304.jpg',
  },
  {
    id: 'oak-room',
    name: 'The Oak Room',
    capacity: '12 – 22 Guests',
    headline: 'Exclusive Private Sanctuary with Dedicated Sommelier',
    description: 'Crafted for milestone celebrations, board meetings, and intimate gatherings. Framed in hand-hewn American white oak with its own copper fireplace and direct access to the climate-controlled reserve wine cellar.',
    features: ['Custom Multi-Course Tasting Menu', 'Dedicated Service Team', 'Floor-to-Ceiling Wine Cellar', 'Private Acoustic Insulation'],
    image: '/src/assets/images/experience_oak_room_1793550897902.jpg',
  },
  {
    id: 'chefs-counter',
    name: 'The Ember Counter',
    capacity: '8 Front-Row Seats',
    headline: 'Direct Interaction with Head Chef Marcus Vance',
    description: 'An interactive 9-course omakase-style hearth journey. Sit directly adjacent to the embers as our culinary team slices, seasons, and plates each course before your eyes.',
    features: ['9-Course Blind Tasting', 'Exclusive Reserve Wine Pairings', 'Personal Chef Commentary', 'Limited to 2 Seatings Nightly'],
    image: '/src/assets/images/hero_wood_fire_steak_1793550875391.jpg',
  },
];

export const TESTIMONIALS = [
  {
    critic: 'The Michelin Guide',
    badge: 'Inspectors’ Assessment (Demo)',
    quote: 'Ember & Oak achieves an uncommon harmony between primal open-fire cooking and contemporary culinary finesse. The 45-day dry-aged ribeye is a masterclass in sear and moisture retention.',
    author: 'Gastronomy Editorial Review',
  },
  {
    critic: 'Food & Wine Magazine',
    badge: 'Dining Feature (Demo)',
    quote: 'Chef Marcus Vance has created a West Village jewel where the scent of aged hickory and white oak welcomes you like an embrace. The wine program alone justifies the pilgrimage.',
    author: 'Culinary Editor-at-Large',
  },
  {
    critic: 'The Manhattan Gourmet',
    badge: 'Verified Private Event Host (Demo)',
    quote: 'Hosting our board dinner in The Oak Room was flawless. The service was anticipatory without being intrusive, and the molten chocolate fondant concluded the evening on an unforgettable note.',
    author: 'David & Sarah Sterling',
  },
];
