"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PopularProducts } from "@/components/popular-products"

export default function PopulairePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Créations Populaires</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez nos bijoux les plus appréciés par nos clients
            </p>
          </div>
        </section>

        <PopularProducts />
      </main>

      <Footer />
    </div>
  )
}
