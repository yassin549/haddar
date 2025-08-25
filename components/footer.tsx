import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Image
                src="/images/haddar-bijoux-logo.png"
                alt="Haddar Bijoux"
                width={40}
                height={40}
                className="brightness-0 invert"
              />
              <div>
                <h3 className="font-serif text-xl font-bold">Haddar Bijoux</h3>
                <p className="text-sm text-primary-foreground/80">Création des accessoires en argent</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Artisan bijoutier tunisien spécialisé dans la création de bijoux en argent 925 et or 18k. Chaque pièce est
              unique et reflète notre savoir-faire traditionnel.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Navigation</h4>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="text-sm hover:text-accent transition-colors">
                Accueil
              </Link>
              <Link href="/collections" className="text-sm hover:text-accent transition-colors">
                Collections
              </Link>
              <Link href="/populaire" className="text-sm hover:text-accent transition-colors">
                Populaire
              </Link>
              <Link href="/contact" className="text-sm hover:text-accent transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-1 text-accent" />
                <div className="text-sm">
                  <p>Tunis, Tunisie</p>
                  <p className="text-primary-foreground/80">Adresse complète disponible sur demande</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-accent" />
                <a href="tel:+216XXXXXXXX" className="text-sm hover:text-accent transition-colors">
                  +216 XX XXX XXX
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-accent" />
                <a href="mailto:contact@haddarbijoux.tn" className="text-sm hover:text-accent transition-colors">
                  contact@haddarbijoux.tn
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-4 w-4 mt-1 text-accent" />
                <div className="text-sm">
                  <p>Lun - Ven: 09h00 - 18h00</p>
                  <p className="text-primary-foreground/80">Heure locale Tunis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery & Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Informations</h4>
            <div className="space-y-3">
              <div className="bg-accent/10 rounded-lg p-3">
                <p className="text-sm font-medium text-accent">✨ Livraison partout en Tunisie</p>
                <p className="text-xs text-primary-foreground/80 mt-1">Frais de livraison calculés au checkout</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Matériaux:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-primary-foreground/10 px-2 py-1 rounded">Argent 925</span>
                  <span className="text-xs bg-primary-foreground/10 px-2 py-1 rounded">Or 18k</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-primary-foreground/80">© 2025 Tous droits réservés — Haddar Bijoux</p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Politique de confidentialité
              </Link>
              <Link href="/terms" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Conditions d'utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
