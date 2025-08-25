"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { ProductFilters } from "@/components/product-filters"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Grid, List } from "lucide-react"

const allProducts = [
  {
    id: 1,
    name: "Collier Calligraphie Arabe",
    category: "colliers",
    material: "Argent 925",
    price: 180,
    image: "/images/pendant-necklace-2.jpg",
    isNew: true,
    description: "Magnifique collier en argent 925 avec pendentif calligraphie arabe traditionnelle",
  },
  {
    id: 2,
    name: "Bracelet Gravé Traditionnel",
    category: "bracelets",
    material: "Argent 925",
    price: 120,
    image: "/images/silver-bracelet.jpg",
    isNew: false,
    description: "Bracelet élégant en argent 925 avec gravures arabes authentiques",
  },
  {
    id: 3,
    name: "Collier Prénom Personnalisé",
    category: "colliers",
    material: "18k",
    price: 320,
    image: "/images/gold-name-necklace.jpg",
    isNew: true,
    description: "Collier personnalisé en or 18k avec prénom en calligraphie arabe",
  },
  {
    id: 4,
    name: "Set Bracelets Empilables",
    category: "bracelets",
    material: "18k",
    price: 450,
    image: "/images/gold-bracelets-stack.jpg",
    isNew: false,
    description: "Ensemble de trois bracelets empilables en or 18k avec motifs traditionnels",
  },
  {
    id: 5,
    name: "Coffret Cadeau Romantique",
    category: "coffrets",
    material: "18k",
    price: 680,
    image: "/images/heart-gift-box.jpg",
    isNew: false,
    description: "Coffret cadeau avec bagues en or 18k, parfait pour les occasions spéciales",
  },
  {
    id: 6,
    name: "Bagues Diamant Élégantes",
    category: "bagues",
    material: "18k",
    price: 890,
    image: "/images/diamond-rings-box.jpg",
    isNew: true,
    description: "Paire de bagues en or 18k serties de diamants, dans un écrin luxueux",
  },
  {
    id: 7,
    name: "Pendentif Manuscrit Sacré",
    category: "colliers",
    material: "Argent 925",
    price: 200,
    image: "/images/pendant-necklace-1.jpg",
    isNew: false,
    description: "Pendentif en forme de manuscrit avec texte sacré gravé en argent 925",
  },
]

export default function CollectionsPage() {
  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("popularity")

  const handleFilterChange = (filters: any) => {
    let filtered = allProducts

    if (filters.category && filters.category !== "all") {
      filtered = filtered.filter((product) => product.category === filters.category)
    }

    if (filters.material && filters.material !== "all") {
      filtered = filtered.filter((product) => product.material === filters.material)
    }

    if (filters.priceRange) {
      filtered = filtered.filter((product) => {
        if (filters.priceRange === "0-200") return product.price <= 200
        if (filters.priceRange === "200-400") return product.price > 200 && product.price <= 400
        if (filters.priceRange === "400+") return product.price > 400
        return true
      })
    }

    if (filters.isNew) {
      filtered = filtered.filter((product) => product.isNew)
    }

    // Apply sorting
    if (sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    setFilteredProducts(filtered)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Nos Collections</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explorez notre gamme complète de bijoux artisanaux en argent 925 et or 18k
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <ProductFilters onFilterChange={handleFilterChange} />
            </aside>

            {/* Products Section */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <p className="text-muted-foreground">
                  {filteredProducts.length} produit{filteredProducts.length !== 1 ? "s" : ""} trouvé
                  {filteredProducts.length !== 1 ? "s" : ""}
                </p>

                <div className="flex items-center gap-4">
                  {/* Sort */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Trier par" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popularity">Popularité</SelectItem>
                      <SelectItem value="price-asc">Prix croissant</SelectItem>
                      <SelectItem value="price-desc">Prix décroissant</SelectItem>
                      <SelectItem value="name">Nom A-Z</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* View Mode */}
                  <div className="flex border rounded-lg">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className="rounded-r-none"
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className="rounded-l-none"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <ProductGrid products={filteredProducts} viewMode={viewMode} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
