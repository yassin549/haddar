"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, ShoppingBag, Menu, X, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/contexts/cart-context"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const { state, dispatch } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl shadow-lg border-b border-white/10 py-2"
          : "bg-background/60 backdrop-blur-lg border-b border-white/5 py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Image
                src="/images/haddar-bijoux-logo.png"
                alt="Haddar Bijoux"
                width={40}
                height={40}
                className="transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-lg"
              />
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-serif text-lg font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                Haddar Bijoux
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-sm font-medium text-foreground hover:text-accent transition-all duration-300 relative group"
            >
              Accueil
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="/collections"
              className="text-sm font-medium text-foreground hover:text-accent transition-all duration-300 relative group"
            >
              Collections
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="/populaire"
              className="text-sm font-medium text-foreground hover:text-accent transition-all duration-300 relative group"
            >
              Populaire
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-foreground hover:text-accent transition-all duration-300 relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="hidden sm:flex hover:bg-accent/10 hover:scale-105 transition-all duration-300"
            >
              <Search className="h-4 w-4" />
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="sm"
              className="relative hover:bg-accent/10 hover:scale-105 transition-all duration-300"
              onClick={() => dispatch({ type: "TOGGLE_CART" })}
            >
              <ShoppingBag className="h-4 w-4" />
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse shadow-lg">
                  {state.itemCount}
                </span>
              )}
            </Button>

            {/* Account */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:flex hover:bg-accent/10 hover:scale-105 transition-all duration-300"
            >
              <User className="h-4 w-4" />
            </Button>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="md:hidden hover:bg-accent/10 hover:scale-105 transition-all duration-300"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] bg-background/95 backdrop-blur-xl border-l border-white/10"
              >
                <div className="flex flex-col space-y-6 mt-6">
                  <Link href="/" className="text-lg font-medium hover:text-accent transition-colors duration-300 py-2">
                    Accueil
                  </Link>
                  <Link
                    href="/collections"
                    className="text-lg font-medium hover:text-accent transition-colors duration-300 py-2"
                  >
                    Collections
                  </Link>
                  <Link
                    href="/populaire"
                    className="text-lg font-medium hover:text-accent transition-colors duration-300 py-2"
                  >
                    Populaire
                  </Link>
                  <Link
                    href="/contact"
                    className="text-lg font-medium hover:text-accent transition-colors duration-300 py-2"
                  >
                    Contact
                  </Link>

                  <div className="pt-6 border-t border-white/10">
                    <div className="flex items-center space-x-2 mb-4">
                      <Search className="h-4 w-4" />
                      <Input placeholder="Rechercher..." className="flex-1 bg-background/50 backdrop-blur-sm" />
                    </div>
                    <Button
                      variant="outline"
                      className="w-full bg-background/50 backdrop-blur-sm hover:bg-accent/10 transition-all duration-300"
                    >
                      <User className="h-4 w-4 mr-2" />
                      Mon Compte
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Search bar (desktop) */}
        {isSearchOpen && (
          <div className="mt-4 hidden sm:block animate-fade-in">
            <div className="relative max-w-md mx-auto">
              <Input
                placeholder="Rechercher des bijoux..."
                className="pr-10 bg-background/50 backdrop-blur-sm border-white/20 focus:border-accent/50 transition-all duration-300"
                autoFocus
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 hover:bg-accent/10 transition-all duration-300"
                onClick={() => setIsSearchOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
