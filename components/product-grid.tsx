"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Heart, Eye } from "lucide-react"

interface Product {
  id: number
  name: string
  category: string
  material: string
  price: number
  image: string
  isNew: boolean
  description: string
}

interface ProductGridProps {
  products: Product[]
  viewMode: "grid" | "list"
}

export function ProductGrid({ products, viewMode }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground text-lg">Aucun produit trouvé avec ces critères.</p>
        <p className="text-sm text-muted-foreground mt-2">Essayez de modifier vos filtres.</p>
      </div>
    )
  }

  if (viewMode === "list") {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row">
              <div className="relative md:w-48 h-48 md:h-auto">
                <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                {product.isNew && (
                  <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground">Nouveau</Badge>
                )}
              </div>
              <CardContent className="flex-1 p-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">{product.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {product.material}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
                    <p className="text-2xl font-bold text-accent">{product.price} TND</p>
                  </div>
                  <div className="flex flex-col gap-2 md:items-end">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Link href={`/product/${product.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-1" />
                          Voir
                        </Button>
                      </Link>
                    </div>
                    <Button className="w-full md:w-auto">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Ajouter au panier
                    </Button>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Card
          key={product.id}
          className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="relative overflow-hidden">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              width={400}
              height={400}
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {product.isNew && <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">Nouveau</Badge>}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button size="sm" variant="secondary" className="rounded-full p-2">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="flex gap-2">
                <Link href={`/product/${product.id}`}>
                  <Button variant="secondary">
                    <Eye className="h-4 w-4 mr-2" />
                    Voir
                  </Button>
                </Link>
                <Button className="bg-white text-foreground hover:bg-white/90">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Panier
                </Button>
              </div>
            </div>
          </div>
          <CardContent className="p-6">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-lg leading-tight">{product.name}</h3>
                <Badge variant="outline" className="text-xs">
                  {product.material}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-accent">{product.price} TND</span>
                <Button size="sm">Ajouter au panier</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
