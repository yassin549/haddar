import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Conditions d'Utilisation</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Termes et conditions d'utilisation de notre site
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Utilisation du Site</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  En utilisant le site Haddar Bijoux, vous acceptez de respecter ces conditions d'utilisation. Le site
                  est destiné à la présentation et à la vente de bijoux artisanaux en argent 925 et or 18k.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Commandes et Paiements</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  Toutes les commandes sont soumises à acceptation. Les prix sont indiqués en dinars tunisiens (TND) et
                  incluent la TVA. Les frais de livraison sont calculés selon la destination et le poids de la commande.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Livraison</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  Nous livrons partout en Tunisie. Les délais de livraison sont de 2 à 5 jours ouvrables selon la
                  destination. La livraison est gratuite pour les commandes supérieures à 300 TND.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Propriété Intellectuelle</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  Tous les contenus du site (textes, images, logos, designs) sont la propriété de Haddar Bijoux et sont
                  protégés par les lois sur la propriété intellectuelle.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
