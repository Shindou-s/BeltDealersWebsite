import { products, cartItems, contacts, type Product, type InsertProduct, type CartItem, type InsertCartItem, type Contact, type InsertContact } from "@shared/schema";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  
  // Cart
  getCartItems(): Promise<CartItem[]>;
  addCartItem(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: number, quantity: number): Promise<CartItem | undefined>;
  removeCartItem(id: number): Promise<boolean>;
  clearCart(): Promise<void>;
  
  // Contacts
  createContact(contact: InsertContact): Promise<Contact>;
}

export class MemStorage implements IStorage {
  private products: Map<number, Product>;
  private cartItems: Map<number, CartItem>;
  private contacts: Map<number, Contact>;
  private currentProductId: number;
  private currentCartItemId: number;
  private currentContactId: number;

  constructor() {
    this.products = new Map();
    this.cartItems = new Map();
    this.contacts = new Map();
    this.currentProductId = 1;
    this.currentCartItemId = 1;
    this.currentContactId = 1;
    
    this.initializeProducts();
  }

  private initializeProducts() {
    const sampleProducts: Product[] = [
      {
        id: 1,
        name: "Classic Brown Leather Belt",
        description: "Premium full-grain leather with polished silver buckle. Perfect for professional and casual wear.",
        price: "79.00",
        originalPrice: "99.00",
        category: "men",
        imageUrl: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        rating: "4.8",
        reviewCount: 248,
        isBestSeller: true,
        isNew: false,
        isPremium: false,
        isTrending: false,
        sizes: ["30", "32", "34", "36", "38", "40", "42"],
        colors: ["Brown", "Black"]
      },
      {
        id: 2,
        name: "Elegant Women's Fashion Belt",
        description: "Soft leather with decorative gold-tone buckle. Adds sophistication to any outfit.",
        price: "59.00",
        originalPrice: null,
        category: "women",
        imageUrl: "https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        rating: "4.6",
        reviewCount: 156,
        isBestSeller: false,
        isNew: true,
        isPremium: false,
        isTrending: false,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Tan", "Black", "White"]
      },
      {
        id: 3,
        name: "Designer Luxury Belt",
        description: "Italian crafted leather with signature buckle. The epitome of luxury and style.",
        price: "299.00",
        originalPrice: null,
        category: "designer",
        imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        rating: "4.9",
        reviewCount: 89,
        isBestSeller: false,
        isNew: false,
        isPremium: true,
        isTrending: false,
        sizes: ["30", "32", "34", "36", "38", "40"],
        colors: ["Black", "Brown"]
      },
      {
        id: 4,
        name: "Casual Everyday Belt",
        description: "Comfortable leather for daily wear. Durable construction for long-lasting use.",
        price: "39.00",
        originalPrice: null,
        category: "casual",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        rating: "4.5",
        reviewCount: 312,
        isBestSeller: false,
        isNew: false,
        isPremium: false,
        isTrending: false,
        sizes: ["30", "32", "34", "36", "38", "40", "42"],
        colors: ["Brown", "Black", "Tan"]
      },
      {
        id: 5,
        name: "Professional Black Belt",
        description: "Sleek design perfect for business attire. Premium leather with polished finish.",
        price: "89.00",
        originalPrice: null,
        category: "men",
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        rating: "4.9",
        reviewCount: 195,
        isBestSeller: false,
        isNew: false,
        isPremium: false,
        isTrending: false,
        sizes: ["30", "32", "34", "36", "38", "40", "42"],
        colors: ["Black", "Brown"]
      },
      {
        id: 6,
        name: "Fashion Statement Belt",
        description: "Bold design with decorative elements. Perfect for making a style statement.",
        price: "69.00",
        originalPrice: null,
        category: "women",
        imageUrl: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        rating: "4.4",
        reviewCount: 127,
        isBestSeller: false,
        isNew: false,
        isPremium: false,
        isTrending: true,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Brown", "Black", "Red"]
      },
      {
        id: 7,
        name: "Vintage Style Belt",
        description: "Classic design with aged brass hardware. Timeless appeal for any wardrobe.",
        price: "49.00",
        originalPrice: null,
        category: "casual",
        imageUrl: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
        rating: "4.3",
        reviewCount: 98,
        isBestSeller: false,
        isNew: false,
        isPremium: false,
        isTrending: false,
        sizes: ["30", "32", "34", "36", "38", "40"],
        colors: ["Brown", "Tan", "Black"]
      },
      {
        id: 8,
        name: "Executive Premium Belt",
        description: "Handcrafted excellence for discerning professionals. The finest materials and craftsmanship.",
        price: "399.00",
        originalPrice: null,
        category: "designer",
        imageUrl: "https://pixabay.com/get/gb53e4652c4c8d153f6fc15e5195b3d6d377e34c285d5a92c0e66cbde56d964dce6357a8bb4b68c89909e4d5f4020d1a84abd3d864d391fe1a996c28d20c19546_1280.jpg",
        rating: "5.0",
        reviewCount: 67,
        isBestSeller: false,
        isNew: false,
        isPremium: true,
        isTrending: false,
        sizes: ["30", "32", "34", "36", "38", "40"],
        colors: ["Black", "Brown"]
      }
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
      this.currentProductId = Math.max(this.currentProductId, product.id + 1);
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => product.category === category);
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    );
  }

  async getCartItems(): Promise<CartItem[]> {
    return Array.from(this.cartItems.values());
  }

  async addCartItem(item: InsertCartItem): Promise<CartItem> {
    // Check if item with same product, size, and color already exists
    const existingItem = Array.from(this.cartItems.values()).find(
      cartItem => 
        cartItem.productId === item.productId && 
        cartItem.size === item.size && 
        cartItem.color === item.color
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += item.quantity || 1;
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    } else {
      // Create new cart item
      const id = this.currentCartItemId++;
      const cartItem: CartItem = { ...item, id, quantity: item.quantity || 1 };
      this.cartItems.set(id, cartItem);
      return cartItem;
    }
  }

  async updateCartItem(id: number, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      this.cartItems.set(id, item);
      return item;
    }
    return undefined;
  }

  async removeCartItem(id: number): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(): Promise<void> {
    this.cartItems.clear();
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = this.currentContactId++;
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date().toISOString(),
    };
    this.contacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
