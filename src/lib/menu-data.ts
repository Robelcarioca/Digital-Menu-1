export type MenuCategory =
  | "Breakfast"
  | "Pizza"
  | "Burgers"
  | "Plates"
  | "Bowls"
  | "Juice"
  | "Cold Specials"
  | "Fizz"
  | "Soft Beverages"
  | "Drinks"
  | "Extras";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  image: string;
  featured?: boolean;
  popular?: boolean;
  tags?: string[];
};

export const categories: MenuCategory[] = [
  "Breakfast",
  "Pizza",
  "Burgers",
  "Plates",
  "Bowls",
  "Juice",
  "Cold Specials",
  "Fizz",
  "Soft Beverages",
  "Drinks",
  "Extras"
];

const rawMenuItems: Omit<MenuItem, "image">[] = [
  {
    id: "egg-sandwich",
    name: "Egg Sandwich",
    category: "Breakfast",
    price: 260,
    description: "Toasted bread, seasoned egg, fresh tomato, and house sauce.",
    popular: true
  },
  {
    id: "club-sandwich",
    name: "Club Sandwich",
    category: "Breakfast",
    price: 420,
    description: "Layered chicken, egg, vegetables, and crisp fries on the side.",
    featured: true
  },
  {
    id: "tuna-sandwich",
    name: "Tuna Sandwich",
    category: "Breakfast",
    price: 320,
    description: "Tuna, vegetables, and light house dressing on toasted bread.",
  },
  {
    id: "avocado-toast",
    name: "Avocado Toast",
    category: "Breakfast",
    price: 350,
    description: "Creamy avocado over toast with herbs and lemon.",
    popular: true
  },
  {
    id: "english-breakfast",
    name: "English Breakfast",
    category: "Breakfast",
    price: 650,
    description: "Eggs, sausage, toast, beans, grilled tomato, and potatoes.",
    featured: true
  },
  {
    id: "omelette-toast",
    name: "Omelette with Toast",
    category: "Breakfast",
    price: 320,
    description: "Fluffy omelette served with toast and simple garnish.",
  },
  {
    id: "chechebsa",
    name: "Chechebsa",
    category: "Breakfast",
    price: 220,
    description: "Warm Ethiopian breakfast tossed with spiced butter.",
  },
  {
    id: "fetira-egg",
    name: "Fetira with Egg",
    category: "Breakfast",
    price: 260,
    description: "Flaky breakfast flatbread served with egg.",
  },
  {
    id: "firfir",
    name: "Firfir",
    category: "Breakfast",
    price: 220,
    description: "Traditional spiced breakfast with warm injera pieces.",
  },
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    category: "Pizza",
    price: 620,
    description: "Tomato, mozzarella, basil, and olive oil.",
    popular: true
  },
  {
    id: "chicken-pizza",
    name: "Chicken Pizza",
    category: "Pizza",
    price: 780,
    description: "Seasoned chicken, peppers, onion, and melted cheese.",
  },
  {
    id: "beef-pizza",
    name: "Beef Pizza",
    category: "Pizza",
    price: 820,
    description: "Beef, tomato sauce, mozzarella, and herbs.",
  },
  {
    id: "chicken-burger",
    name: "Chicken Burger",
    category: "Burgers",
    price: 680,
    description: "Juicy chicken patty, lettuce, tomato, and signature sauce.",
    popular: true
  },
  {
    id: "beef-burger",
    name: "Beef Burger",
    category: "Burgers",
    price: 750,
    description: "Grilled beef patty, cheese, pickles, and golden fries.",
    featured: true
  },
  {
    id: "pasta-alfredo",
    name: "Pasta Alfredo",
    category: "Plates",
    price: 620,
    description: "Creamy pasta with parmesan-style sauce and herbs.",
  },
  {
    id: "spaghetti-bolognese",
    name: "Spaghetti Bolognese",
    category: "Plates",
    price: 650,
    description: "Classic spaghetti with rich beef tomato sauce.",
    popular: true
  },
  {
    id: "chicken-wrap",
    name: "Chicken Wrap",
    category: "Bowls",
    price: 420,
    description: "Grilled chicken, crisp vegetables, and creamy dressing.",
  },
  {
    id: "beef-wrap",
    name: "Beef Wrap",
    category: "Bowls",
    price: 450,
    description: "Seasoned beef wrapped with vegetables and sauce.",
  },
  {
    id: "chicken-avocado-wrap",
    name: "Chicken Avocado Wrap",
    category: "Bowls",
    price: 520,
    description: "Chicken, avocado, greens, and creamy dressing.",
    featured: true
  },
  {
    id: "caesar-salad",
    name: "Caesar Salad",
    category: "Bowls",
    price: 420,
    description: "Romaine lettuce, croutons, parmesan-style topping, and dressing.",
  },
  {
    id: "chicken-caesar",
    name: "Chicken Caesar Salad",
    category: "Bowls",
    price: 520,
    description: "Caesar salad finished with tender grilled chicken.",
    featured: true
  },
  {
    id: "chicken-panini",
    name: "Chicken Panini",
    category: "Plates",
    price: 480,
    description: "Pressed chicken panini with melted cheese and vegetables.",
  },
  {
    id: "beef-panini",
    name: "Beef Panini",
    category: "Plates",
    price: 520,
    description: "Pressed beef panini with a toasted golden finish.",
  },
  {
    id: "orange-juice",
    name: "Orange Juice",
    category: "Juice",
    price: 250,
    description: "Freshly pressed orange juice.",
  },
  {
    id: "mango-juice",
    name: "Mango Juice",
    category: "Juice",
    price: 280,
    description: "Smooth mango juice served chilled.",
  },
  {
    id: "avocado-juice",
    name: "Avocado Juice",
    category: "Juice",
    price: 300,
    description: "Creamy avocado juice, blended fresh.",
    popular: true
  },
  {
    id: "mixed-fruit",
    name: "Mixed Fruit Juice",
    category: "Juice",
    price: 320,
    description: "A bright blend of seasonal fruits.",
  },
  {
    id: "strawberry-smoothie",
    name: "Strawberry Smoothie",
    category: "Juice",
    price: 350,
    description: "Cold strawberry smoothie with a creamy texture.",
  },
  {
    id: "mango-smoothie",
    name: "Mango Smoothie",
    category: "Juice",
    price: 350,
    description: "Sweet mango smoothie blended fresh.",
  },
  {
    id: "protein-smoothie",
    name: "Protein Smoothie",
    category: "Juice",
    price: 450,
    description: "Filling smoothie for a stronger refreshment.",
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    category: "Cold Specials",
    price: 250,
    description: "Cold milk over espresso with a smooth finish.",
  },
  {
    id: "frappuccino",
    name: "Frappuccino",
    category: "Cold Specials",
    price: 390,
    description: "Blended cold coffee with a creamy café texture.",
    popular: true
  },
  {
    id: "caramel-frappe",
    name: "Caramel Frappe",
    category: "Cold Specials",
    price: 420,
    description: "Icy blended caramel coffee with a smooth finish.",
    featured: true
  },
  {
    id: "oreo-milkshake",
    name: "Oreo Milkshake",
    category: "Cold Specials",
    price: 450,
    description: "Thick cookie milkshake with a sweet finish.",
    featured: true
  },
  {
    id: "tropical-smoothie",
    name: "Tropical Smoothie",
    category: "Cold Specials",
    price: 380,
    description: "Mango, banana, and fruit notes blended cold.",
  },
  {
    id: "lemon-fizz",
    name: "Lemon Fizz",
    category: "Fizz",
    price: 180,
    description: "Sparkling lemon cooler served over ice.",
  },
  {
    id: "mint-fizz",
    name: "Mint Fizz",
    category: "Fizz",
    price: 190,
    description: "Fresh mint, citrus, bubbles, and ice.",
  },
  {
    id: "coca-cola",
    name: "Coca-Cola",
    category: "Soft Beverages",
    price: 110,
    description: "Classic chilled Coca-Cola.",
  },
  {
    id: "fanta",
    name: "Fanta",
    category: "Soft Beverages",
    price: 110,
    description: "Chilled Fanta.",
  },
  {
    id: "sprite",
    name: "Sprite",
    category: "Soft Beverages",
    price: 110,
    description: "Chilled Sprite.",
  },
  {
    id: "schweppes",
    name: "Schweppes",
    category: "Soft Beverages",
    price: 120,
    description: "Classic chilled tonic-style soft beverage.",
  },
  {
    id: "ambo-water",
    name: "Ambo Water",
    category: "Soft Beverages",
    price: 100,
    description: "Sparkling mineral water.",
  },
  {
    id: "water",
    name: "Water 500ml",
    category: "Soft Beverages",
    price: 70,
    description: "Bottled still water.",
  },
  {
    id: "ethiopian-coffee",
    name: "Ethiopian Coffee",
    category: "Drinks",
    price: 120,
    description: "Traditional Ethiopian coffee aroma and depth.",
    featured: true,
    popular: true
  },
  {
    id: "macchiato",
    name: "Macchiato",
    category: "Drinks",
    price: 160,
    description: "Espresso marked with steamed milk.",
  },
  {
    id: "espresso-single",
    name: "Espresso Single",
    category: "Drinks",
    price: 120,
    description: "A clean single shot with a bold finish.",
  },
  {
    id: "espresso-double",
    name: "Espresso Double",
    category: "Drinks",
    price: 180,
    description: "Double espresso for a stronger café moment.",
  },
  {
    id: "double-macchiato",
    name: "Double Macchiato",
    category: "Drinks",
    price: 240,
    description: "Double espresso softened with steamed milk.",
  },
  {
    id: "americano",
    name: "Americano",
    category: "Drinks",
    price: 180,
    description: "Espresso lengthened with hot water.",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "Drinks",
    price: 240,
    description: "Espresso, steamed milk, and soft foam.",
  },
  {
    id: "cafe-latte",
    name: "Cafe Latte",
    category: "Drinks",
    price: 220,
    description: "Espresso with silky steamed milk.",
  },
  {
    id: "vanilla-latte",
    name: "Vanilla Latte",
    category: "Drinks",
    price: 260,
    description: "Latte with soft vanilla sweetness.",
  },
  {
    id: "caramel-latte",
    name: "Caramel Latte",
    category: "Drinks",
    price: 280,
    description: "Latte finished with caramel warmth.",
  },
  {
    id: "mocha",
    name: "Mocha",
    category: "Drinks",
    price: 290,
    description: "Coffee and chocolate with a creamy finish.",
  },
  {
    id: "flat-white",
    name: "Flat White",
    category: "Drinks",
    price: 250,
    description: "Velvety milk and espresso in balance.",
  },
  {
    id: "affogato",
    name: "Affogato",
    category: "Cold Specials",
    price: 350,
    description: "Espresso poured over a cold creamy scoop.",
  },
  {
    id: "iced-americano",
    name: "Iced Americano",
    category: "Cold Specials",
    price: 190,
    description: "Espresso, cold water, and ice.",
  },
  {
    id: "bole-signature-latte",
    name: "Bole Signature Latte",
    category: "Drinks",
    price: 320,
    description: "A polished house latte with warm Ethiopian café notes.",
    featured: true
  },
  {
    id: "ethiopian-honey-latte",
    name: "Ethiopian Honey Latte",
    category: "Drinks",
    price: 300,
    description: "Latte sweetened with honey-inspired notes.",
    featured: true
  },
  {
    id: "black-tea",
    name: "Black Tea",
    category: "Drinks",
    price: 120,
    description: "Classic hot black tea.",
  },
  {
    id: "green-tea",
    name: "Green Tea",
    category: "Drinks",
    price: 180,
    description: "Light green tea served hot.",
  },
  {
    id: "ginger-tea",
    name: "Ginger Tea",
    category: "Drinks",
    price: 140,
    description: "Warming ginger tea.",
  },
  {
    id: "mint-tea",
    name: "Mint Tea",
    category: "Drinks",
    price: 140,
    description: "Fresh mint tea with a clean aroma.",
  },
  {
    id: "lemon-tea",
    name: "Lemon Tea",
    category: "Drinks",
    price: 140,
    description: "Hot tea brightened with lemon.",
  },
  {
    id: "chai-latte",
    name: "Chai Latte",
    category: "Drinks",
    price: 220,
    description: "Spiced tea latte with steamed milk.",
  },
  {
    id: "hot-chocolate",
    name: "Hot Chocolate",
    category: "Drinks",
    price: 260,
    description: "Rich hot chocolate served warm.",
  },
  {
    id: "golden-milk",
    name: "Golden Milk",
    category: "Drinks",
    price: 250,
    description: "Creamy turmeric-style warm drink.",
  },
  {
    id: "croissant",
    name: "Butter Croissant",
    category: "Extras",
    price: 120,
    description: "Flaky pastry with a buttery finish.",
  },
  {
    id: "chocolate-croissant",
    name: "Chocolate Croissant",
    category: "Extras",
    price: 160,
    description: "Flaky pastry with chocolate filling.",
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    category: "Extras",
    price: 180,
    description: "Soft cinnamon pastry with a sweet glaze.",
  },
  {
    id: "muffin",
    name: "Muffin",
    category: "Extras",
    price: 140,
    description: "Fresh bakery muffin.",
  },
  {
    id: "banana-bread",
    name: "Banana Bread",
    category: "Extras",
    price: 180,
    description: "Moist banana bread slice.",
  },
  {
    id: "danish-pastry",
    name: "Danish Pastry",
    category: "Extras",
    price: 180,
    description: "Light laminated pastry with a delicate finish.",
  },
  {
    id: "chocolate-cake",
    name: "Chocolate Cake Slice",
    category: "Extras",
    price: 220,
    description: "Chocolate cake slice for dessert.",
  },
  {
    id: "cheesecake",
    name: "Cheesecake Slice",
    category: "Extras",
    price: 260,
    description: "Creamy cheesecake slice for a sweet close.",
  },
  {
    id: "lotus-cheesecake",
    name: "Lotus Cheesecake",
    category: "Extras",
    price: 320,
    description: "Signature cheesecake with caramel biscuit flavor.",
    featured: true
  },
  {
    id: "tiramisu",
    name: "Tiramisu",
    category: "Extras",
    price: 280,
    description: "Coffee-kissed dessert with a soft creamy layer.",
    popular: true
  }
];

export const menuItems: MenuItem[] = rawMenuItems.map((item) => ({
  ...item,
  image: `/menu/${item.id}.png`
}));

export const galleryImages = [
  "/menu/english-breakfast.png",
  "/menu/beef-burger.png",
  "/menu/bole-signature-latte.png",
  "/menu/cheesecake.png",
  "/menu/chicken-caesar.png",
  "/menu/tiramisu.png",
  "/menu/tropical-smoothie.png",
  "/menu/chocolate-croissant.png"
];
