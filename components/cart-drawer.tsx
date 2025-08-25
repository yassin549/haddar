"use client"

import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Plus, Minus, X, ShoppingBag, Truck } from "lucide-react"

export function CartDrawer() {
  const { state, dispatch } = useCart()

  const updateQuantity = (id: number, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  }

  const removeItem = (id: number) => {
    dispatch({ type: "REMOVE_ITEM", payload: id })
  }

  const closeCart = () => {
    dispatch({ type: "CLOSE_CART" })
  }

  const deliveryFee = state.total > 300 ? 0 : 15
  const finalTotal = state.total + deliveryFee

  return (
    <Sheet open={state.isOpen} onOpenChange={closeCart}>
      <SheetContent side="right" className="w-full sm:max-w-lg">
        <SheetHeader className="space-y-2.5 pr-6">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Panier ({state.itemCount})
          </SheetTitle>
        </SheetHeader>

        {state.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-fade-in">
            <ShoppingBag className="h-16 w-16 text-muted-foreground" />
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Votre panier est vide</h3>
              <p className="text-muted-foreground">Découvrez nos magnifiques créations</p>
            </div>
            <Button onClick={closeCart} asChild className="hover-scale-sm btn-press focus-ring-luxury">
              <Link href="/collections">Voir les collections</Link>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-6 space-y-4">
              {state.items.map((item, index) => (
                <div
                  key={item.id}
                  className={`flex gap-4 p-4 border rounded-lg hover-shadow-luxury transition-all duration-300 stagger-item`}
                >
                  <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted">
                    <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-sm leading-tight">{item.name}</h4>
                        <Badge variant="outline" className="text-xs mt-1">
                          {item.material}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="h-6 w-6 p-0 hover-scale-sm btn-press focus-ring-luxury"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center border rounded">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="h-8 w-8 p-0 hover-scale-sm btn-press focus-ring-luxury"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="px-2 text-sm font-medium">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 p-0 hover-scale-sm btn-press focus-ring-luxury"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-semibold text-accent">{item.price * item.quantity} TND</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="border-t pt-4 space-y-4 animate-fade-in-up">
              {/* Delivery Info */}
              <div className="bg-muted/50 rounded-lg p-3 hover-scale transition-all duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">Livraison partout en Tunisie</span>
                </div>
                {deliveryFee > 0 ? (
                  <p className="text-xs text-muted-foreground">
                    Livraison gratuite à partir de 300 TND (il vous reste {300 - state.total} TND)
                  </p>
                ) : (
                  <p className="text-xs text-accent font-medium">Livraison gratuite</p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sous-total</span>
                  <span>{state.total} TND</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Livraison</span>
                  <span>{deliveryFee === 0 ? "Gratuite" : `${deliveryFee} TND`}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-accent">{finalTotal} TND</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                className="w-full hover-scale-sm btn-press focus-ring-luxury glow-accent"
                size="lg"
                onClick={closeCart}
                asChild
              >
                <Link href="/checkout">Procéder au paiement</Link>
              </Button>

              <Button
                variant="outline"
                className="w-full bg-transparent hover-scale-sm btn-press focus-ring-luxury"
                onClick={closeCart}
                asChild
              >
                <Link href="/collections">Continuer mes achats</Link>
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
