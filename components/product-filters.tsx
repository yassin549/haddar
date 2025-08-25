"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface ProductFiltersProps {
  onFilterChange: (filters: any) => void
}

export function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [filters, setFilters] = useState({
    category: "all",
    material: "all",
    priceRange: "",
    isNew: false,
  })

  const updateFilters = (newFilters: any) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    onFilterChange(updatedFilters)
  }

  const clearFilters = () => {
    const clearedFilters = {
      category: "all",
      material: "all",
      priceRange: "",
      isNew: false,
    }
    setFilters(clearedFilters)
    onFilterChange(clearedFilters)
  }

  return (
    <div className="space-y-6">
      {/* Clear Filters */}
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">Filtres</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          <X className="h-4 w-4 mr-1" />
          Effacer
        </Button>
      </div>

      {/* Category Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Catégorie</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={filters.category} onValueChange={(value) => updateFilters({ category: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="cat-all" />
              <Label htmlFor="cat-all">Toutes</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="colliers" id="cat-colliers" />
              <Label htmlFor="cat-colliers">Colliers</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="bracelets" id="cat-bracelets" />
              <Label htmlFor="cat-bracelets">Bracelets</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="bagues" id="cat-bagues" />
              <Label htmlFor="cat-bagues">Bagues</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="coffrets" id="cat-coffrets" />
              <Label htmlFor="cat-coffrets">Coffrets</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Material Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Matériau</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={filters.material} onValueChange={(value) => updateFilters({ material: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="mat-all" />
              <Label htmlFor="mat-all">Tous</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Argent 925" id="mat-silver" />
              <Label htmlFor="mat-silver">Argent 925</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="18k" id="mat-gold" />
              <Label htmlFor="mat-gold">Or 18k</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Price Range Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Prix (TND)</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={filters.priceRange} onValueChange={(value) => updateFilters({ priceRange: value })}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="" id="price-all" />
              <Label htmlFor="price-all">Tous les prix</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="0-200" id="price-1" />
              <Label htmlFor="price-1">0 - 200 TND</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="200-400" id="price-2" />
              <Label htmlFor="price-2">200 - 400 TND</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="400+" id="price-3" />
              <Label htmlFor="price-3">400+ TND</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* New Items Filter */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Nouveautés</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="new-items"
              checked={filters.isNew}
              onCheckedChange={(checked) => updateFilters({ isNew: checked })}
            />
            <Label htmlFor="new-items">Nouveaux produits uniquement</Label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
