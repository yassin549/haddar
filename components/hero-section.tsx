"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react"

const heroImages = [
  {
    src: "/images/pendant-necklace-1.jpg",
    alt: "Collier pendentif en argent 925 avec calligraphie arabe",
    title: "Collection Exclusive",
    subtitle: "Bijoux en Argent 925 & Or 18k",
  },
  {
    src: "/images/gold-bracelets-stack.jpg",
    alt: "Bracelets empilés en or avec gravures arabes",
    title: "Artisanat Tunisien",
    subtitle: "Créations uniques et authentiques",
  },
  {
    src: "/images/diamond-rings-box.jpg",
    alt: "Bagues en diamant dans écrin rouge",
    title: "Moments Précieux",
    subtitle: "Pour célébrer l'amour",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  return (
    <section className="relative min-h-[120vh] flex items-center justify-center overflow-hidden pt-24">
      {/* Background Images */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <Image
            src={image.src || "/placeholder.svg"}
            alt={image.alt}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-6">
        <div className={`space-y-8 transition-all duration-1000 ${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="mb-6 animate-fade-in-delayed">
            <div className="inline-flex items-center gap-2 glass-card-strong rounded-full px-6 py-3 floating-action backdrop-blur-md bg-white/10 border border-white/20">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium tracking-wide">Livraison partout en Tunisie</span>
            </div>
          </div>

          <div className="space-y-6">
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight text-reveal drop-shadow-2xl">
              {heroImages[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl font-light max-w-3xl mx-auto leading-relaxed opacity-95 animate-fade-in-delayed drop-shadow-lg">
              {heroImages[currentSlide].subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-4 text-lg font-semibold rounded-full floating-action btn-morph focus-ring-luxury glow-accent shadow-2xl hover:shadow-accent/25 transition-all duration-300 hover:scale-105"
            >
              Découvrir les collections
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white/80 text-white hover:bg-white hover:text-foreground px-10 py-4 text-lg font-semibold rounded-full glass-card floating-action btn-morph focus-ring-luxury bg-white/5 backdrop-blur-sm hover:backdrop-blur-md transition-all duration-300 hover:scale-105"
            >
              Nos créations populaires
            </Button>
          </div>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 glass-card-strong rounded-full p-4 floating-action focus-ring-luxury backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110 mt-12"
        aria-label="Image précédente"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 glass-card-strong rounded-full p-4 floating-action focus-ring-luxury backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110 mt-12"
        aria-label="Image suivante"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-500 focus-ring-luxury floating-action ${
              index === currentSlide
                ? "bg-accent scale-125 glow-accent shadow-lg shadow-accent/50"
                : "bg-white/40 hover:bg-white/70 hover:scale-110"
            }`}
            aria-label={`Aller à l'image ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
