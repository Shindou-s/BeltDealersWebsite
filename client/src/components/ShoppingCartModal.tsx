import { useQuery } from "@tanstack/react-query";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@shared/schema";

interface ShoppingCartModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ShoppingCartModal({ open, onOpenChange }: ShoppingCartModalProps) {
  const { cartItems, updateQuantity, removeItem, clearCart, getCartTotal } = useCart();
  
  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const getProductById = (id: number) => products.find(p => p.id === id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (cartItems.length === 0) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-96">
          <SheetHeader>
            <SheetTitle className="text-xl font-bold text-leather-dark">Shopping Cart</SheetTitle>
            <SheetDescription>
              Your cart is currently empty. Browse our collection to add items.
            </SheetDescription>
          </SheetHeader>
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6M20 13v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6m16 0V9a2 2 0 00-2-2H6a2 2 0 00-2-2v4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
            <p className="text-gray-500 mb-4">Add some items to get started!</p>
            <Button 
              onClick={() => onOpenChange(false)}
              className="bg-leather-brown hover:bg-leather-dark"
            >
              Continue Shopping
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-96 flex flex-col h-full">
        <SheetHeader className="pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-bold text-leather-dark">Shopping Cart</SheetTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <SheetDescription>
            Review and manage items in your shopping cart. Proceed to checkout when ready.
          </SheetDescription>
        </SheetHeader>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto pr-2">
          <div className="space-y-4">
            {cartItems.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;

              const itemTotal = parseFloat(product.price) * item.quantity;

              return (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-800 truncate">{product.name}</h3>
                    <p className="text-sm text-gray-600">Size: {item.size}</p>
                    <p className="text-sm text-gray-600">Color: {item.color}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-leather-brown">{formatPrice(itemTotal)}</span>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 p-2"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart Footer */}
        <div className="border-t pt-4 mt-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-bold text-gray-800">Total:</span>
            <span className="text-2xl font-bold text-leather-brown">
              {formatPrice(getCartTotal())}
            </span>
          </div>
          
          <div className="space-y-3">
            <Button 
              className="w-full bg-leather-brown text-white hover:bg-leather-dark py-3 h-auto text-lg"
              onClick={() => {
                // Handle checkout
                onOpenChange(false);
              }}
            >
              Proceed to Checkout
            </Button>
            <Button 
              variant="outline" 
              className="w-full border-leather-brown text-leather-brown hover:bg-leather-brown hover:text-white py-3 h-auto"
              onClick={() => onOpenChange(false)}
            >
              Continue Shopping
            </Button>
            <Separator />
            <Button 
              variant="ghost" 
              className="w-full text-gray-500 hover:text-gray-700"
              onClick={clearCart}
            >
              Clear Cart
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
