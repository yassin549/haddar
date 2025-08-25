import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Politique de Confidentialité
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Votre confidentialité est importante pour nous
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Collecte des Informations</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  Chez Haddar Bijoux, nous collectons uniquement les informations nécessaires pour traiter vos commandes
                  et améliorer votre expérience d'achat. Cela inclut vos informations de contact, adresse de livraison,
                  et préférences de produits.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Utilisation des Données</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  Vos informations personnelles sont utilisées exclusivement pour traiter vos commandes, vous contacter
                  concernant vos achats, et vous informer de nos nouvelles créations si vous avez donné votre
                  consentement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Protection des Données</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  Nous mettons en place des mesures de sécurité appropriées pour protéger vos informations personnelles
                  contre tout accès non autorisé, modification, divulgation ou destruction.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p>
                  Pour toute question concernant cette politique de confidentialité, contactez-nous à{" "}
                  <a href="mailto:privacy@haddarbijoux.tn" className="text-accent hover:underline">
                    privacy@haddarbijoux.tn
                  </a>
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
