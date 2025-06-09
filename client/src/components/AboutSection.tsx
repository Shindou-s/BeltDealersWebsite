import { Award, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section className="py-16 bg-leather-beige">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-leather-dark mb-6">Crafted with Passion</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              For over three decades, we've been dedicated to creating the finest leather belts. Each piece is carefully crafted using traditional techniques combined with modern innovation, ensuring both durability and style.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Our commitment to quality means using only premium full-grain leather sourced from the world's finest tanneries. Every belt tells a story of craftsmanship and attention to detail.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center">
                <div className="bg-leather-brown text-white p-3 rounded-full mr-4">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-leather-dark">Premium Quality</h3>
                  <p className="text-gray-600 text-sm">Only the finest materials</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-leather-brown text-white p-3 rounded-full mr-4">
                  <Hammer className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-leather-dark">Expert Craftsmanship</h3>
                  <p className="text-gray-600 text-sm">30+ years of experience</p>
                </div>
              </div>
            </div>

            <Button className="bg-leather-brown text-white hover:bg-leather-dark px-8 py-4 h-auto text-lg">
              Learn Our Story
            </Button>
          </div>
          
          <div className="relative">
            <img 
              src="https://pixabay.com/get/g5edd4e715591644353569b3334f6a4f1e0a29a52f37fcae294c9621f5052641ee93f7b10cc6f7762d9d635f563c72ce5cdc9166ce7882bfec85368eaaa14bcef_1280.jpg" 
              alt="Leather craftsman at work" 
              className="rounded-xl shadow-lg w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
