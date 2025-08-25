"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ShoppingBag, Heart, Share2, Plus, Minus, Truck, Phone } from "lucide-react"

// Mock product data - in a real app, this would come from an API
const productData: { [key: string]: any } = {
  "1": {
    id: 1,
    name: "Collier Calligraphie Arabe",
    category: "colliers",
    material: "Argent 925",
    price: 180,
    images: ["/images/pendant-necklace-2.jpg", "/images/pendant-necklace-1.jpg"],
    isNew: true,
    description:
      "Magnifique collier en argent 925 avec pendentif calligraphie arabe traditionnelle. Chaque pièce est unique et reflète notre savoir-faire artisanal tunisien.",
    details: {
      sku: "HB-COL-001",
      dimensions: "Pendentif: 3cm x 2cm, Chaîne: 45cm",
      poids: "12g",
      finition: "Poli brillant",
    },
    features: [
      "Argent 925 certifié",
      "Calligraphie arabe authentique",
      "Chaîne ajustable",
      "Livré dans un écrin élégant",
    ],
  },
  "2": {
    id: 2,
    name: "Bracelet Gravé Traditionnel",
    category: "bracelets",
    material: "Argent 925",
    price: 120,
    images: ["/images/silver-bracelet.jpg"],
    isNew: false,
    description:
      "Bracelet élégant en argent 925 avec gravures arabes authentiques. Design intemporel qui s'adapte à toutes les occasions.",
    details: {
      sku: "HB-BRA-002",
      dimensions: "Largeur: 8mm, Circonférence: ajustable 16-20cm",
      poids: "15g",
      finition: "Satiné avec détails polis",
    },
    features: ["Argent 925 massif", "Gravures traditionnelles", "Taille ajustable", "Résistant au ternissement"],
  },
  // Add more products as needed
}

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const product = productData[productId]

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20 container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
          <Link href="/collections">
            <Button>Retour aux collections</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const relatedProducts = [
    {
      id: 3,
      name: "Collier Prénom Personnalisé",
      price: 320,
      image: "/images/gold-name-necklace.jpg",
      material: "18k",
    },
    {
      id: 7,
      name: "Pendentif Manuscrit Sacré",
      price: 200,
      image: "/images/pendant-necklace-1.jpg",
      material: "Argent 925",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Accueil
            </Link>
            <span>/</span>
            <Link href="/collections" className="hover:text-foreground">
              Collections
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                <Image
                  src={product.images[selectedImage] || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                {product.isNew && (
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">Nouveau</Badge>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="flex space-x-2">
                  {product.images.map((image: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index ? "border-accent" : "border-transparent"
                      }`}
                    >
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`${product.name} ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">{product.material}</Badge>
                  <span className="text-sm text-muted-foreground">SKU: {product.details.sku}</span>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">{product.name}</h1>
                <p className="text-3xl font-bold text-accent mb-6">{product.price} TND</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              {/* Features */}
              <div>
                <h3 className="font-semibold mb-3">Caractéristiques</h3>
                <ul className="space-y-2">
                  {product.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="font-medium">Quantité:</span>
                  <div className="flex items-center border rounded-lg">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                    <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button size="lg" className="flex-1">
                    <ShoppingBag className="h-5 w-5 mr-2" />
                    Ajouter au panier — {quantity} article{quantity > 1 ? "s" : ""}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={isWishlisted ? "text-red-500 border-red-500" : ""}
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
                  </Button>
                  <Button variant="outline" size="lg">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Delivery Info */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Truck className="h-5 w-5 text-accent" />
                    <span className="font-medium">Livraison partout en Tunisie</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Frais de livraison calculés au checkout. Livraison sous 2-5 jours ouvrables.
                  </p>
                  <Separator className="my-3" />
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-medium text-sm">Parler directement au fondateur</p>
                      <p className="text-xs text-muted-foreground">Disponible Lun-Ven, 09h00-18h00</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Product Details */}
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-bold mb-6">Détails du produit</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-3">Spécifications</h3>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Matériau:</dt>
                    <dd className="font-medium">{product.material}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Dimensions:</dt>
                    <dd className="font-medium">{product.details.dimensions}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Poids:</dt>
                    <dd className="font-medium">{product.details.poids}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Finition:</dt>
                    <dd className="font-medium">{product.details.finition}</dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Entretien</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Nettoyer avec un chiffon doux et sec</li>
                  <li>• Éviter le contact avec les parfums et produits chimiques</li>
                  <li>• Ranger dans un endroit sec</li>
                  <li>• Polir régulièrement pour maintenir l'éclat</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="font-serif text-2xl font-bold mb-6">Produits similaires</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Card key={relatedProduct.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={relatedProduct.image || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{relatedProduct.name}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-accent">{relatedProduct.price} TND</span>
                        <Badge variant="outline" className="text-xs">
                          {relatedProduct.material}
                        </Badge>
                      </div>
                      <Link href={`/product/${relatedProduct.id}`}>
                        <Button size="sm" className="w-full mt-3">
                          Voir le produit
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
