"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Heart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"

const popularProducts = [
  {
    id: 1,
    name: "Collier Calligraphie Arabe",
    material: "Argent 925",
    price: 180,
    image: "/images/pendant-necklace-2.jpg",
    isNew: true,
  },
  {
    id: 2,
    name: "Bracelet Gravé Traditionnel",
    material: "Argent 925",
    price: 120,
    image: "/images/silver-bracelet.jpg",
    isNew: false,
  },
  {
    id: 3,
    name: "Collier Prénom Personnalisé",
    material: "18k",
    price: 320,
    image: "/images/gold-name-necklace.jpg",
    isNew: true,
  },
  {
    id: 4,
    name: "Set Bracelets Empilables",
    material: "18k",
    price: 450,
    image: "/images/gold-bracelets-stack.jpg",
    isNew: false,
  },
  {
    id: 5,
    name: "Coffret Cadeau Romantique",
    material: "18k",
    price: 680,
    image: "/images/heart-gift-box.jpg",
    isNew: false,
  },
  {
    id: 6,
    name: "Bagues Diamant Élégantes",
    material: "18k",
    price: 890,
    image: "/images/diamond-rings-box.jpg",
    isNew: true,
  },
]

export function PopularProducts() {
  const { dispatch } = useCart()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".product-card")
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("animate-fade-in-up")
              }, index * 100)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const addToCart = (product: any) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        material: product.material,
        image: product.image,
      },
    })
  }

  return (
    <section ref={sectionRef} className="pt-32 pb-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Nos Créations Populaires</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Découvrez notre sélection de bijoux les plus appréciés, alliant tradition tunisienne et élégance moderne
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {popularProducts.map((product, index) => (
            <Card
              key={product.id}
              className="product-card group overflow-hidden border-0 shadow-lg card-modern bg-card opacity-0"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                {product.isNew && (
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground animate-fade-in glow-accent floating-action">
                    Nouveau
                  </Badge>
                )}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="rounded-full p-2 glass-card floating-action focus-ring-luxury"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6">
                  <Button
                    className="glass-card-strong text-white hover:bg-white/20 floating-action btn-morph focus-ring-luxury transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Voir le produit
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold text-lg text-card-foreground leading-tight group-hover:text-accent transition-colors duration-300">
                      {product.name}
                    </h3>
                    <Badge
                      variant="outline"
                      className="text-xs transition-all duration-300 group-hover:border-accent group-hover:bg-accent/10 floating-action"
                    >
                      {product.material}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-accent glow-accent">{product.price} TND</span>
                    <Button
                      size="sm"
                      className="bg-primary hover:bg-primary/90 floating-action btn-morph focus-ring-luxury"
                      onClick={() => addToCart(product)}
                    >
                      Ajouter au panier
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center animate-fade-in-delayed">
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-3 text-lg glass-card floating-action btn-morph focus-ring-luxury bg-transparent"
          >
            Voir toutes les collections
          </Button>
        </div>
      </div>
    </section>
  )
}
