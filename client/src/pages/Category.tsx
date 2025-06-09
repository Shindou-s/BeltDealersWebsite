import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@shared/schema";

const categoryInfo = {
  men: {
    title: "Men's Belts",
    description: "Classic and contemporary leather belts designed for the modern gentleman. From casual to formal, find the perfect belt for every occasion.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=400"
  },
  women: {
    title: "Women's Belts",
    description: "Elegant and stylish belts that complement every outfit. Discover our collection of premium leather accessories for women.",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=400"
  },
  designer: {
    title: "Designer Belts",
    description: "Luxury leather belts from renowned fashion houses. Premium craftsmanship meets timeless design.",
    image: "https://pixabay.com/get/g7614c4dff365a5837344e583b09a06d24992e0ef356aef64be05d5062c277ee19e68ee34f9d640d8de3a20759f525dd5ee874ee49ba5297e85799a3629157622_1280.jpg"
  },
  casual: {
    title: "Casual Belts",
    description: "Comfortable and versatile belts perfect for everyday wear. Quality leather accessories for your casual wardrobe.",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=400"
  },
  formal: {
    title: "Formal Belts",
    description: "Professional and sophisticated belts for business and formal occasions. Elevate your formal attire with our premium collection.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=400"
  }
};

export default function Category() {
  const { category } = useParams();
  const { addToCart } = useCart();

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", { category }],
    queryFn: async () => {
      const response = await fetch(`/api/products?category=${category}`);
      if (!response.ok) throw new Error("Failed to fetch products");
      return response.json();
    },
    enabled: !!category,
  });

  const handleAddToCart = (product: Product) => {
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    addToCart(product.id, defaultSize, defaultColor, 1);
  };

  const renderStars = (rating: string) => {
    const stars = [];
    const ratingNum = parseFloat(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          className={`w-4 h-4 ${i <= ratingNum ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
        />
      );
    }
    return stars;
  };

  const getBadge = (product: Product) => {
    if (product.isBestSeller) return { label: "Best Seller", className: "bg-leather-brown" };
    if (product.isNew) return { label: "New", className: "bg-leather-peru" };
    if (product.isPremium) return { label: "Premium", className: "bg-yellow-500" };
    if (product.isTrending) return { label: "Trending", className: "bg-leather-peru" };
    return null;
  };

  if (!category || !categoryInfo[category as keyof typeof categoryInfo]) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Category not found</h1>
          <Link href="/products">
            <Button>Back to Products</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const categoryData = categoryInfo[category as keyof typeof categoryInfo];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Category Hero */}
      <section className="relative">
        <div 
          className="h-64 bg-cover bg-center"
          style={{ backgroundImage: `url('${categoryData.image}')` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <nav className="flex items-center space-x-2 text-sm text-white mb-4">
              <Link href="/" className="hover:text-leather-tan">Home</Link>
              <span>/</span>
              <Link href="/products" className="hover:text-leather-tan">Products</Link>
              <span>/</span>
              <span className="text-leather-tan">{categoryData.title}</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{categoryData.title}</h1>
            <p className="text-xl text-gray-200 max-w-2xl">{categoryData.description}</p>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/products">
            <Button variant="outline" className="flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Products</span>
            </Button>
          </Link>
        </div>

        {/* Results Summary */}
        <div className="mb-8">
          <p className="text-gray-600 text-lg">
            {isLoading ? "Loading..." : `${products.length} products found in ${categoryData.title}`}
          </p>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <Skeleton className="w-full h-64" />
                <div className="p-6">
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-1/2 mb-3" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-10 w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-6a2 2 0 00-2 2v3a2 2 0 002 2h6z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-4">This category doesn't have any products yet.</p>
            <Link href="/products">
              <Button className="bg-leather-brown hover:bg-leather-dark">
                Browse All Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => {
              const badge = getBadge(product);
              return (
                <div key={product.id} className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <div className="relative overflow-hidden">
                    <Link href={`/product/${product.id}`}>
                      <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </Link>
                    {badge && (
                      <Badge className={`absolute top-4 left-4 ${badge.className} text-white`}>
                        {badge.label}
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-2 rounded-full shadow-lg hover:bg-gray-100"
                    >
                      <Heart className="w-4 h-4 text-gray-600" />
                    </Button>
                  </div>
                  <div className="p-6">
                    <Link href={`/product/${product.id}`}>
                      <h3 className="text-lg font-bold text-leather-dark mb-2 hover:text-leather-brown transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex items-center mb-3">
                      <div className="flex">
                        {renderStars(product.rating)}
                      </div>
                      <span className="text-gray-600 text-sm ml-2">({product.reviewCount})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-leather-brown">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>
                        )}
                      </div>
                      <Button 
                        className="bg-leather-brown text-white hover:bg-leather-dark"
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
