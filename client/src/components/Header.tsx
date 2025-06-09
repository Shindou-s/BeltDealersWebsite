import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, Menu, X, Phone, Mail, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { ShoppingCartModal } from "./ShoppingCartModal";

export function Header() {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { getCartItemCount } = useCart();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const categories = [
    { href: "/category/men", label: "Men's Belts" },
    { href: "/category/women", label: "Women's Belts" },
    { href: "/category/designer", label: "Designer Belts" },
    { href: "/category/casual", label: "Casual Belts" },
    { href: "/category/formal", label: "Formal Belts" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md">
        {/* Top Bar */}
        <div className="hidden md:block border-b border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-2 text-sm text-gray-600">
              <div className="flex space-x-4">
                <span className="flex items-center">
                  <Phone className="w-4 h-4 mr-1" />
                  +1 (555) 123-4567
                </span>
                <span className="flex items-center">
                  <Mail className="w-4 h-4 mr-1" />
                  info@beltdealers.com
                </span>
              </div>
              <div className="flex space-x-4">
                <Link href="#" className="hover:text-leather-brown transition-colors">
                  Track Order
                </Link>
                <Link href="#" className="hover:text-leather-brown transition-colors">
                  Size Guide
                </Link>
                <Link href="#" className="hover:text-leather-brown transition-colors">
                  Help
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-leather-brown">
                <Crown className="w-8 h-8 inline mr-2" />
                BeltDealers
              </Link>

              {/* Desktop Menu */}
              <ul className="hidden lg:flex space-x-8">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`text-gray-700 hover:text-leather-brown font-medium transition-colors ${
                        location === item.href ? "text-leather-brown" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="relative group">
                  <span className="text-gray-700 hover:text-leather-brown font-medium transition-colors cursor-pointer">
                    Categories
                  </span>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {categories.map((category) => (
                      <Link
                        key={category.href}
                        href={category.href}
                        className="block px-4 py-2 text-gray-700 hover:bg-leather-beige hover:text-leather-brown"
                      >
                        {category.label}
                      </Link>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search */}
              <form onSubmit={handleSearch} className="hidden md:flex items-center">
                <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
                  <Input
                    type="text"
                    placeholder="Search belts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm w-40 focus-visible:ring-0"
                  />
                  <Button type="submit" variant="ghost" size="sm" className="p-0 h-auto">
                    <Search className="w-4 h-4 text-gray-500" />
                  </Button>
                </div>
              </form>

              {/* Cart */}
              <Button
                variant="ghost"
                size="sm"
                className="relative p-2"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="w-6 h-6" />
                {getCartItemCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-leather-brown text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getCartItemCount()}
                  </span>
                )}
              </Button>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="lg:hidden p-2">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="py-4">
                    <nav className="space-y-4">
                      {navItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block py-2 text-gray-700 hover:text-leather-brown"
                        >
                          {item.label}
                        </Link>
                      ))}
                      <div className="pt-4 border-t">
                        <h3 className="font-semibold text-gray-800 mb-2">Categories</h3>
                        {categories.map((category) => (
                          <Link
                            key={category.href}
                            href={category.href}
                            className="block py-1 text-gray-600 hover:text-leather-brown"
                          >
                            {category.label}
                          </Link>
                        ))}
                      </div>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </header>

      <ShoppingCartModal open={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  );
}
