"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Préparation de votre expérience")

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 800)
          return 100
        }
        return prev + 2
      })
    }, 50)

    // Update loading text based on progress
    const textInterval = setInterval(() => {
      if (progress < 30) {
        setLoadingText("Préparation de votre expérience")
      } else if (progress < 60) {
        setLoadingText("Chargement des collections")
      } else if (progress < 90) {
        setLoadingText("Finalisation")
      } else {
        setLoadingText("Bienvenue chez Haddar Bijoux")
      }
    }, 1000)

    return () => {
      clearInterval(interval)
      clearInterval(textInterval)
    }
  }, [progress, onComplete])

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
      <div className="text-center space-y-8">
        {/* Logo with luxury animation */}
        <div className="relative">
          <div className="animate-pulse glow-accent">
            <Image
              src="/images/haddar-bijoux-logo.png"
              alt="Haddar Bijoux"
              width={120}
              height={120}
              className="mx-auto hover-scale-sm transition-transform duration-1000"
            />
          </div>
          {/* Subtle rotating ring around logo */}
          <div
            className="absolute inset-0 border-2 border-accent/20 rounded-full animate-spin"
            style={{ animationDuration: "3s" }}
          />
        </div>

        {/* Brand name with stagger animation */}
        <div className="space-y-2">
          <h1 className="font-serif text-2xl font-bold text-foreground animate-fade-in">Haddar Bijoux</h1>
          <p className="text-sm text-muted-foreground animate-fade-in-delayed">Création des accessoires en argent</p>
        </div>

        {/* Enhanced progress bar */}
        <div className="w-64 mx-auto space-y-3">
          <div className="h-1 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-accent/80 transition-all duration-300 ease-out glow-accent"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground transition-all duration-500">{loadingText}</span>
            <span className="text-accent font-medium">{progress}%</span>
          </div>
        </div>

        {/* Luxury loading dots */}
        <div className="flex justify-center space-x-1">
          <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  )
}
