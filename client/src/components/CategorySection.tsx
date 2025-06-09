import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: "men",
    name: "Men's Belts",
    description: "Classic and contemporary styles for the modern gentleman",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    price: "From $49",
    href: "/category/men"
  },
  {
    id: "women",
    name: "Women's Belts",
    description: "Elegant designs that complement every outfit",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    price: "From $39",
    href: "/category/women"
  },
  {
    id: "designer",
    name: "Designer Belts",
    description: "Luxury pieces from renowned fashion houses",
    image: "https://pixabay.com/get/g7614c4dff365a5837344e583b09a06d24992e0ef356aef64be05d5062c277ee19e68ee34f9d640d8de3a20759f525dd5ee874ee49ba5297e85799a3629157622_1280.jpg",
    price: "From $199",
    href: "/category/designer"
  },
  {
    id: "casual",
    name: "Casual Belts",
    description: "Comfortable styles for everyday wear",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    price: "From $29",
    href: "/category/casual"
  }
];

export function CategorySection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-leather-dark mb-4">Shop by Category</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated collection of premium leather belts for every style and occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              href={category.href}
              className="group cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-leather-dark mb-2">{category.name}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-leather-brown font-semibold">{category.price}</span>
                  <ArrowRight className="w-5 h-5 text-leather-brown group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
