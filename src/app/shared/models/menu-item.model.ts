// ============================================================
// MENU ITEM MODEL
// ============================================================

export type MenuCategory =
  | 'soups'
  | 'veg-starters'
  | 'non-veg-starters'
  | 'chinese'
  | 'tandoori'
  | 'main-course'
  | 'breads'
  | 'biryani'
  | 'rice-noodles'
  | 'desserts'
  | 'beverages';

export type DietaryType = 'veg' | 'non-veg' | 'vegan' | 'contains-egg';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  dietary?: DietaryType;
  price?: number;           // ⚠️ Omit if unverified — never fabricate prices
  priceVerified?: boolean;
  image?: string;
  tags?: string[];
  isSignature?: boolean;
  isAvailable: boolean;
  spiceLevel?: 1 | 2 | 3;  // 1=mild, 2=medium, 3=hot
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string; icon: string }[] = [
  { id: 'soups',           label: 'Soups',                    icon: '🍲' },
  { id: 'veg-starters',   label: 'Vegetarian Starters',      icon: '🌿' },
  { id: 'non-veg-starters', label: 'Non-Veg Starters',       icon: '🍗' },
  { id: 'chinese',        label: 'Chinese',                   icon: '🥢' },
  { id: 'tandoori',       label: 'Tandoori',                  icon: '🔥' },
  { id: 'main-course',    label: 'Main Course',               icon: '🍛' },
  { id: 'breads',         label: 'Indian Breads',             icon: '🫓' },
  { id: 'biryani',        label: 'Biryani',                   icon: '🍚' },
  { id: 'rice-noodles',   label: 'Rice & Noodles',            icon: '🍜' },
  { id: 'desserts',       label: 'Desserts',                  icon: '🍮' },
  { id: 'beverages',      label: 'Beverages',                 icon: '☕' },
];

// ⚠️ Candidate menu items from listing — confirm with actual restaurant menu.
// Prices are NOT shown as they are unverified.
export const MENU_ITEMS: MenuItem[] = [
  // Soups
  {
    id: 'hot-sour-veg-soup',
    name: 'Hot & Sour Veg Soup',
    description: 'Classic Chinese-style hot and sour soup with vegetables',
    category: 'soups', dietary: 'veg', isAvailable: true,
  },
  {
    id: 'sweet-corn-soup',
    name: 'Sweet Corn Soup',
    description: 'Creamy sweet corn soup, a beloved classic',
    category: 'soups', dietary: 'veg', isAvailable: true,
  },
  {
    id: 'chicken-soup',
    name: 'Chicken Clear Soup',
    description: 'Light, flavourful chicken broth with aromatic herbs',
    category: 'soups', dietary: 'non-veg', isAvailable: true,
  },
  // Vegetarian Starters
  {
    id: 'crispy-baby-corn',
    name: 'Crispy Baby Corn',
    description: 'Golden-fried tender baby corn with a delicate spiced coating',
    category: 'veg-starters', dietary: 'veg', isAvailable: true,
    isSignature: true, image: 'assets/sitara/food/starters.jpg', spiceLevel: 2,
    tags: ['signature', 'popular'],
  },
  {
    id: 'kadai-veg-curry',
    name: 'Kadai Veg Curry',
    description: 'Vibrant cottage cheese and vegetables in a rich kadai masala',
    category: 'main-course', dietary: 'veg', isAvailable: true,
    isSignature: true, image: 'assets/sitara/food/curry.jpg', spiceLevel: 2,
    tags: ['signature'],
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    description: 'Marinated cottage cheese grilled to perfection in the tandoor',
    category: 'tandoori', dietary: 'veg', isAvailable: true, spiceLevel: 2,
  },
  // Non-Veg Starters
  {
    id: 'hong-kong-chicken',
    name: 'Hong Kong Chicken',
    description: 'Crispy chicken in a tangy Hong Kong-style sauce',
    category: 'non-veg-starters', dietary: 'non-veg', isAvailable: true,
    isSignature: true, image: 'assets/sitara/food/starters.jpg', spiceLevel: 2,
    tags: ['signature', 'popular'],
  },
  {
    id: 'apollo-fish',
    name: 'Apollo Fish',
    description: 'Andhra-style deep-fried fish tossed with curry leaves and spices',
    category: 'non-veg-starters', dietary: 'non-veg', isAvailable: true,
    isSignature: true, image: 'assets/sitara/food/apollo-fish.jpg', spiceLevel: 3,
    tags: ['signature', 'andhra-special'],
  },
  {
    id: 'chicken-65',
    name: 'Chicken 65',
    description: 'Iconic South Indian spicy fried chicken, crispy and flavourful',
    category: 'non-veg-starters', dietary: 'non-veg', isAvailable: true, spiceLevel: 3,
  },
  // Tandoori
  {
    id: 'tandoori-chicken',
    name: 'Tandoori Chicken',
    description: 'Whole chicken marinated overnight and charred in the clay oven',
    category: 'tandoori', dietary: 'non-veg', isAvailable: true, spiceLevel: 2,
  },
  // Chinese
  {
    id: 'veg-manchurian',
    name: 'Veg Manchurian',
    description: 'Crispy vegetable balls in a tangy Manchurian sauce',
    category: 'chinese', dietary: 'veg', isAvailable: true, spiceLevel: 2,
  },
  {
    id: 'chilli-chicken',
    name: 'Chilli Chicken',
    description: 'Wok-tossed chicken with peppers, onions, and aromatic sauces',
    category: 'chinese', dietary: 'non-veg', isAvailable: true, spiceLevel: 3,
  },
  // Main Course
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    description: 'Tender chicken in a velvety tomato and cream sauce',
    category: 'main-course', dietary: 'non-veg', isAvailable: true, spiceLevel: 1,
  },
  {
    id: 'dal-makhani',
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils and kidney beans, rich and creamy',
    category: 'main-course', dietary: 'veg', isAvailable: true, spiceLevel: 1,
  },
  // Breads
  {
    id: 'lacha-paratha',
    name: 'Lacha Paratha',
    description: 'Flaky, layered whole-wheat bread from the tandoor',
    category: 'breads', dietary: 'veg', isAvailable: true,
    tags: ['popular'],
  },
  {
    id: 'alu-paratha',
    name: 'Alu Paratha',
    description: 'Soft whole-wheat bread stuffed with spiced mashed potato',
    category: 'breads', dietary: 'veg', isAvailable: true,
    tags: ['popular'],
  },
  {
    id: 'butter-naan',
    name: 'Butter Naan',
    description: 'Classic leavened bread brushed with butter, baked in tandoor',
    category: 'breads', dietary: 'veg', isAvailable: true,
  },
  // Biryani
  {
    id: 'mughlai-chicken-biryani',
    name: 'Mughlai Chicken Biryani',
    description: 'Aromatic dum-cooked biryani with tender chicken, saffron and whole spices',
    category: 'biryani', dietary: 'non-veg', isAvailable: true,
    isSignature: true, image: 'assets/sitara/food/biryani.jpg', spiceLevel: 2,
    tags: ['signature', 'bestseller'],
  },
  {
    id: 'dilkush-biryani',
    name: 'Dilkush Biryani',
    description: 'Sitara\'s special biryani — a heartwarming blend of fragrant rice and spices',
    category: 'biryani', dietary: 'non-veg', isAvailable: true,
    isSignature: true, image: 'assets/sitara/food/biryani.jpg', spiceLevel: 2,
    tags: ['signature', 'house-special'],
  },
  {
    id: 'veg-biryani',
    name: 'Vegetable Biryani',
    description: 'Fragrant basmati rice with seasonal vegetables and whole spices',
    category: 'biryani', dietary: 'veg', isAvailable: true,
  },
  // Rice & Noodles
  {
    id: 'veg-fried-rice',
    name: 'Veg Fried Rice',
    description: 'Wok-tossed basmati with fresh vegetables and Chinese seasonings',
    category: 'rice-noodles', dietary: 'veg', isAvailable: true,
  },
  {
    id: 'chicken-hakka-noodles',
    name: 'Chicken Hakka Noodles',
    description: 'Stir-fried noodles with chicken and garden vegetables',
    category: 'rice-noodles', dietary: 'non-veg', isAvailable: true,
  },
  // Desserts
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun',
    description: 'Soft milk-solid dumplings soaked in rose-scented sugar syrup',
    category: 'desserts', dietary: 'veg', isAvailable: true,
  },
  {
    id: 'rasmalai',
    name: 'Rasmalai',
    description: 'Chilled cottage cheese patties in saffron-infused cream',
    category: 'desserts', dietary: 'veg', isAvailable: true,
    image: 'assets/sitara/food/desserts.jpg',
  },
  {
    id: 'chocolate-cake',
    name: 'Chocolate Cake',
    description: 'Rich chocolate layered cake with a velvety ganache finish',
    category: 'desserts', dietary: 'veg', isAvailable: true,
    image: 'assets/sitara/food/desserts.jpg',
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    description: 'Selection of premium ice cream flavours',
    category: 'desserts', dietary: 'veg', isAvailable: true,
  },
  // Beverages
  {
    id: 'fresh-lime-soda',
    name: 'Fresh Lime Soda',
    description: 'Refreshing freshly squeezed lime with soda',
    category: 'beverages', dietary: 'veg', isAvailable: true,
  },
  {
    id: 'mango-lassi',
    name: 'Mango Lassi',
    description: 'Creamy yoghurt blended with Alphonso mango',
    category: 'beverages', dietary: 'veg', isAvailable: true,
  },
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    description: 'Traditional spiced tea brewed with aromatic whole spices',
    category: 'beverages', dietary: 'veg', isAvailable: true,
  },
];
