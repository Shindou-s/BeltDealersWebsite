import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Truck, Award, RotateCcw, Headphones } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-leather-beige to-leather-tan">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1554568218-0f1715e72254?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-leather-dark mb-6">
            Premium
            <span className="text-leather-brown block">Leather Belts</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Discover our collection of handcrafted leather belts. From casual to formal, find the perfect belt for every occasion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="bg-leather-brown hover:bg-leather-dark text-white px-8 py-4 h-auto text-lg">
              <Link href="/products">Shop Collection</Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              className="border-2 border-leather-brown text-leather-brown hover:bg-leather-brown hover:text-white px-8 py-4 h-auto text-lg"
            >
              <Link href="/products">View Catalog</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Features Bar */}
      <div className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Truck className="w-8 h-8 text-leather-brown mb-2" />
              <span className="font-semibold text-gray-800">Free Shipping</span>
              <span className="text-sm text-gray-600">On orders over $75</span>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-8 h-8 text-leather-brown mb-2" />
              <span className="font-semibold text-gray-800">Premium Quality</span>
              <span className="text-sm text-gray-600">Genuine leather only</span>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw className="w-8 h-8 text-leather-brown mb-2" />
              <span className="font-semibold text-gray-800">Easy Returns</span>
              <span className="text-sm text-gray-600">30-day guarantee</span>
            </div>
            <div className="flex flex-col items-center">
              <Headphones className="w-8 h-8 text-leather-brown mb-2" />
              <span className="font-semibold text-gray-800">Expert Support</span>
              <span className="text-sm text-gray-600">24/7 customer service</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
