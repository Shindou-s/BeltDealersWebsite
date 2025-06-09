import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Award, Hammer, Users, Globe, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const stats = [
    { number: "30+", label: "Years Experience" },
    { number: "10,000+", label: "Happy Customers" },
    { number: "50+", label: "Belt Designs" },
    { number: "5", label: "Countries Served" },
  ];

  const values = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "We use only the finest full-grain leather sourced from certified tanneries worldwide."
    },
    {
      icon: Hammer,
      title: "Expert Craftsmanship",
      description: "Each belt is handcrafted by skilled artisans with over 30 years of experience."
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Your satisfaction is our priority. We stand behind every product we make."
    },
    {
      icon: Shield,
      title: "Lifetime Warranty",
      description: "We're so confident in our quality that we offer a lifetime warranty on all products."
    },
    {
      icon: Globe,
      title: "Sustainable Practices",
      description: "We're committed to environmentally responsible sourcing and manufacturing."
    },
    {
      icon: Users,
      title: "Family Business",
      description: "A family-owned business passed down through three generations of leather craftsmen."
    }
  ];

  const timeline = [
    {
      year: "1990",
      title: "Company Founded",
      description: "Started as a small family workshop in New York's leather district."
    },
    {
      year: "1998",
      title: "First Retail Store",
      description: "Opened our flagship store and began serving customers directly."
    },
    {
      year: "2005",
      title: "Online Expansion",
      description: "Launched our first website and began shipping nationwide."
    },
    {
      year: "2010",
      title: "International Growth",
      description: "Expanded to serve customers in Canada and Europe."
    },
    {
      year: "2018",
      title: "Sustainability Initiative",
      description: "Launched our eco-friendly leather sourcing program."
    },
    {
      year: "2024",
      title: "Modern Era",
      description: "Continuing to innovate while preserving traditional craftsmanship."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-leather-beige to-leather-tan py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
          }}
        />
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-leather-dark mb-6">
              Our Story
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              For over three decades, we've been crafting premium leather belts with passion, 
              precision, and an unwavering commitment to quality. Every belt tells a story of 
              traditional craftsmanship meeting modern design.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-leather-brown">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-leather-dark mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do, from sourcing materials to delivering the final product.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="bg-leather-brown text-white p-4 rounded-full w-fit mb-4">
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-leather-dark mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-leather-dark mb-6">The BeltDealers Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded in 1990 by master craftsman Roberto Martinez, BeltDealers began as a small 
                  workshop in New York's historic leather district. Roberto's vision was simple yet 
                  ambitious: create the finest leather belts using time-honored techniques passed down 
                  through generations.
                </p>
                <p>
                  What started as a one-man operation has grown into a family business spanning three 
                  generations. Today, Roberto's son Miguel and grandson Carlos continue the tradition, 
                  combining traditional craftsmanship with modern innovation to create belts that are 
                  both timeless and contemporary.
                </p>
                <p>
                  Every belt we create is a testament to our commitment to quality, durability, and 
                  style. We believe that a great belt isn't just an accessory—it's a piece of 
                  craftsmanship that becomes part of your story.
                </p>
              </div>
              <Button className="bg-leather-brown hover:bg-leather-dark mt-8">
                Browse Our Collection
              </Button>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Master craftsman at work" 
                className="rounded-xl shadow-lg w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-leather-beige">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-leather-dark mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our company's history</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((event, index) => (
                <div key={index} className="flex items-center space-x-6">
                  <div className="flex-shrink-0 w-24 text-right">
                    <span className="text-2xl font-bold text-leather-brown">{event.year}</span>
                  </div>
                  <div className="flex-shrink-0 w-4 h-4 bg-leather-brown rounded-full"></div>
                  <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-leather-dark mb-2">{event.title}</h3>
                    <p className="text-gray-600">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-leather-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Find Your Perfect Belt?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience the quality and craftsmanship that has made us a trusted name in leather goods for over 30 years.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-leather-brown hover:bg-leather-tan px-8 py-4 h-auto text-lg">
              Shop Now
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-leather-dark px-8 py-4 h-auto text-lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}