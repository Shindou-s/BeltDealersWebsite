import { Link } from "wouter";
import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
  };

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "#", label: "Size Guide" },
    { href: "#", label: "Care Instructions" },
  ];

  const categories = [
    { href: "/category/men", label: "Men's Belts" },
    { href: "/category/women", label: "Women's Belts" },
    { href: "/category/designer", label: "Designer Belts" },
    { href: "/category/casual", label: "Casual Belts" },
    { href: "/category/formal", label: "Formal Belts" },
    { href: "#", label: "Accessories" },
  ];

  const customerService = [
    { href: "#", label: "Track Your Order" },
    { href: "#", label: "Shipping & Returns" },
    { href: "#", label: "FAQ" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Support Center" },
  ];

  const socialLinks = [
    { icon: "facebook-f", href: "#" },
    { icon: "instagram", href: "#" },
    { icon: "twitter", href: "#" },
    { icon: "linkedin-in", href: "#" },
  ];

  return (
    <footer className="bg-leather-dark text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold text-leather-tan mb-4">
              <Crown className="w-8 h-8 inline mr-2" />
              BeltDealers
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Premium leather belts crafted with passion and precision. Quality that stands the test of time.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="text-gray-300 hover:text-leather-tan transition-colors"
                >
                  <i className={`fab fa-${social.icon} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-leather-tan mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold text-leather-tan mb-4">Categories</h3>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <li key={index}>
                  <Link 
                    href={category.href} 
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold text-leather-tan mb-4">Customer Service</h3>
            <ul className="space-y-2">
              {customerService.map((service, index) => (
                <li key={index}>
                  <Link 
                    href={service.href} 
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-bold text-leather-tan mb-4">Stay Updated</h3>
            <p className="text-gray-300 mb-4">Subscribe to our newsletter for exclusive offers and new arrivals.</p>
            <form onSubmit={handleNewsletterSubmit} className="flex">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-leather-tan rounded-r-none"
              />
              <Button 
                type="submit"
                className="bg-leather-brown hover:bg-leather-tan rounded-l-none"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">© 2024 BeltDealers. All rights reserved. | Designed with passion for quality.</p>
        </div>
      </div>
    </footer>
  );
}
