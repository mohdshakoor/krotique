// ✿ EDIT THIS FILE FIRST to customise your store: brand, links, currency and products.
export const STORE = {
  name: "Chrokshette",
  byline: "by Rasha",
  announcement: "A little handmade happiness, made just for you ✿",
  currency: "₹",
  instagram: "https://instagram.com/",
  whatsapp: "https://wa.me/910000000000", // Replace with your WhatsApp number
  email: "hello@chrokshette.com",
};

export type Product = {
  id: number;
  name: string;
  category: "Key rings" | "Bag charms" | "Mini gifts";
  price: number;
  tag: string;
  description: string;
  image: string;
  color: string;
};

// Replace each image URL with your own product photo whenever you're ready.
export const PRODUCTS: Product[] = [
  { id: 1, name: "Strawberry Sweetie", category: "Key rings", price: 299, tag: "Bestseller", description: "A tiny berry charm with a whole lot of personality.", image: "https://images.unsplash.com/photo-1604881988758-f76ad2f7b6b5?auto=format&fit=crop&w=900&q=85", color: "pink" },
  { id: 2, name: "Cloud Nine", category: "Key rings", price: 279, tag: "Dreamy pick", description: "A soft little cloud to brighten your everyday.", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85", color: "cream" },
  { id: 3, name: "Daisy Days", category: "Bag charms", price: 349, tag: "New in", description: "A happy daisy charm for your favourite tote.", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85", color: "yellow" },
  { id: 4, name: "Cherry Pop", category: "Key rings", price: 319, tag: "Cute fave", description: "Two little cherries, crocheted with love.", image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85", color: "rose" },
  { id: 5, name: "Petal Pouch Charm", category: "Bag charms", price: 399, tag: "Gift idea", description: "A sweet statement charm for bags and backpacks.", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85", color: "lilac" },
  { id: 6, name: "Tiny Love Bundle", category: "Mini gifts", price: 499, tag: "Little bundle", description: "A thoughtful handmade surprise for someone special.", image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=900&q=85", color: "peach" }
];
