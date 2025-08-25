"use client"

import type React from "react"

import { useState } from "react"
import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CreditCard, Truck, Shield, Phone, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function CheckoutPage() {
  const { state } = useCart()
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    governorate: "",
    notes: "",
    paymentMethod: "card",
    sameAsShipping: true,
  })

  const deliveryFee = state.total > 300 ? 0 : 15
  const finalTotal = state.total + deliveryFee

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Demo only - show success message
    alert("Commande simulée avec succès ! (Interface de démonstration)")
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20 container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Votre panier est vide</h1>
          <p className="text-muted-foreground mb-6">Ajoutez des produits pour procéder au paiement</p>
          <Link href="/collections">
            <Button>Découvrir nos collections</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <div className="bg-muted/30 py-8">
          <div className="container mx-auto px-4">
            <h1 className="font-serif text-3xl font-bold text-center">Finaliser votre commande</h1>
            <p className="text-center text-muted-foreground mt-2">Interface de démonstration - Non fonctionnelle</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Phone className="h-5 w-5" />
                      Informations de contact
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">Prénom *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          placeholder="Prénom"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Nom *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          placeholder="Nom"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Téléphone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="+216 XX XXX XXX"
                        required
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Adresse de livraison
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="address">Adresse *</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        placeholder="Rue, numéro, appartement..."
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">Ville *</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          placeholder="Tunis"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="postalCode">Code postal</Label>
                        <Input
                          id="postalCode"
                          value={formData.postalCode}
                          onChange={(e) => handleInputChange("postalCode", e.target.value)}
                          placeholder="1000"
                        />
                      </div>
                      <div>
                        <Label htmlFor="governorate">Gouvernorat *</Label>
                        <Select
                          value={formData.governorate}
                          onValueChange={(value) => handleInputChange("governorate", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="tunis">Tunis</SelectItem>
                            <SelectItem value="ariana">Ariana</SelectItem>
                            <SelectItem value="ben-arous">Ben Arous</SelectItem>
                            <SelectItem value="manouba">Manouba</SelectItem>
                            <SelectItem value="nabeul">Nabeul</SelectItem>
                            <SelectItem value="zaghouan">Zaghouan</SelectItem>
                            <SelectItem value="bizerte">Bizerte</SelectItem>
                            <SelectItem value="beja">Béja</SelectItem>
                            <SelectItem value="jendouba">Jendouba</SelectItem>
                            <SelectItem value="kef">Le Kef</SelectItem>
                            <SelectItem value="siliana">Siliana</SelectItem>
                            <SelectItem value="kairouan">Kairouan</SelectItem>
                            <SelectItem value="kasserine">Kasserine</SelectItem>
                            <SelectItem value="sidi-bouzid">Sidi Bouzid</SelectItem>
                            <SelectItem value="sousse">Sousse</SelectItem>
                            <SelectItem value="monastir">Monastir</SelectItem>
                            <SelectItem value="mahdia">Mahdia</SelectItem>
                            <SelectItem value="sfax">Sfax</SelectItem>
                            <SelectItem value="gafsa">Gafsa</SelectItem>
                            <SelectItem value="tozeur">Tozeur</SelectItem>
                            <SelectItem value="kebili">Kébili</SelectItem>
                            <SelectItem value="gabes">Gabès</SelectItem>
                            <SelectItem value="medenine">Médenine</SelectItem>
                            <SelectItem value="tataouine">Tataouine</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="notes">Notes de livraison (optionnel)</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange("notes", e.target.value)}
                        placeholder="Instructions spéciales pour la livraison..."
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Mode de paiement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup
                      value={formData.paymentMethod}
                      onValueChange={(value) => handleInputChange("paymentMethod", value)}
                    >
                      <div className="flex items-center space-x-2 p-4 border rounded-lg">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex-1">
                          <div className="flex items-center justify-between">
                            <span>Carte bancaire</span>
                            <div className="flex gap-2">
                              <Badge variant="outline">Visa</Badge>
                              <Badge variant="outline">Mastercard</Badge>
                            </div>
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 border rounded-lg">
                        <RadioGroupItem value="cash" id="cash" />
                        <Label htmlFor="cash" className="flex-1">
                          <div className="flex items-center justify-between">
                            <span>Paiement à la livraison</span>
                            <Badge variant="outline">Espèces</Badge>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>

                    {formData.paymentMethod === "card" && (
                      <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-3">
                          <Shield className="h-4 w-4 inline mr-1" />
                          Paiement sécurisé (Interface de démonstration)
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="cardNumber">Numéro de carte</Label>
                            <Input id="cardNumber" placeholder="1234 5678 9012 3456" disabled />
                          </div>
                          <div>
                            <Label htmlFor="cardName">Nom sur la carte</Label>
                            <Input id="cardName" placeholder="Nom Prénom" disabled />
                          </div>
                          <div>
                            <Label htmlFor="cardExpiry">Expiration</Label>
                            <Input id="cardExpiry" placeholder="MM/AA" disabled />
                          </div>
                          <div>
                            <Label htmlFor="cardCvc">CVC</Label>
                            <Input id="cardCvc" placeholder="123" disabled />
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Récapitulatif de commande</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Items */}
                    <div className="space-y-3">
                      {state.items.map((item) => (
                        <div key={item.id} className="flex gap-3">
                          <div className="relative w-12 h-12 rounded bg-muted overflow-hidden">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{item.name}</p>
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-muted-foreground">
                                {item.material} × {item.quantity}
                              </span>
                              <span className="text-sm font-semibold">{item.price * item.quantity} TND</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Delivery Info */}
                    <div className="bg-muted/50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Truck className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium">Livraison en Tunisie</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Délai: 2-5 jours ouvrables</p>
                    </div>

                    {/* Totals */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Sous-total</span>
                        <span>{state.total} TND</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Livraison</span>
                        <span>{deliveryFee === 0 ? "Gratuite" : `${deliveryFee} TND`}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span className="text-accent">{finalTotal} TND</span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button type="submit" className="w-full" size="lg">
                      Confirmer la commande
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Interface de démonstration - Aucun paiement réel ne sera effectué
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}
