"use client"

import { ArrowLeft, Crown, Sparkles, Lock, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Exclusivite() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md border-b border-border z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <ArrowLeft size={24} />
              <span className="font-semibold text-primary">Retour</span>
            </Link>
            <img src="/audioson-logo.png" alt="Audioson" className="h-12 w-auto" />
            <div className="w-24" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/placeholder.svg?height=600&width=1200')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/70" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Crown size={16} className="text-primary" />
              <span className="text-primary text-xs font-semibold uppercase">Collection Exclusive</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-light tracking-tight text-balance">
              Exclusivité <span className="text-primary font-medium">Premium</span>
            </h1>
            <p className="text-xl text-muted-foreground font-light max-w-2xl">
              Accédez à des modèles d'appareils auditifs exclusifs non disponibles sur le marché grand public.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto space-y-24">
          {/* Section 1 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight">
                Collection <span className="text-primary font-medium">Limitée</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Audioson propose une collection exclusive de modèles haut de gamme avec des finitions premium et des
                caractéristiques avancées. Chaque modèle est soigneusement sélectionné et fabriqué en quantité limitée.
              </p>
              <ul className="space-y-4">
                {[
                  "Modèles exclusifs non disponibles ailleurs",
                  "Production limitée et numérotée",
                  "Finitions premium personnalisables",
                  "Design signature Audioson",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-96 order-1 md:order-2">
              <img
                src="/placeholder.svg?height=500&width=500"
                alt="Collection exclusive"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-96">
              <img
                src="/placeholder.svg?height=500&width=500"
                alt="Avantages exclusifs"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight">
                Avantages <span className="text-primary font-medium">Exclusifs</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                En tant que client Audioson exclusif, vous bénéficiez de privilèges spéciaux. Accès prioritaire aux
                nouveaux modèles, prix préférentiels, et service VIP dédié.
              </p>
              <ul className="space-y-4">
                {[
                  "Accès prioritaire aux lancements",
                  "Tarifs exclusifs et réductions spéciales",
                  "Service client VIP dédié",
                  "Invitations à des événements spéciaux",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-2 gap-8 pt-12">
            {[
              {
                icon: Crown,
                title: "Statut Premium",
                desc: "Rejoignez l'élite des utilisateurs d'appareils auditifs haut de gamme.",
              },
              {
                icon: Sparkles,
                title: "Distinction",
                desc: "Modèles exclusifs qui vous démarquent du marché de masse.",
              },
              {
                icon: Lock,
                title: "Accès Privé",
                desc: "Collection exclusive réservée aux clients Audioson VIP.",
              },
              {
                icon: Star,
                title: "Excellence Garantie",
                desc: "Qualité exceptionnelle avec contrôle strict des standards.",
              },
            ].map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all space-y-4"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 via-primary/5 to-background">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-5xl md:text-6xl font-light tracking-tight">
            Rejoignez l'<span className="text-primary font-medium">Élite Audioson</span>
          </h2>
          <p className="text-xl text-muted-foreground font-light">
            Accédez à notre collection exclusive et profitez de privilèges premium.
          </p>
          <Link href="/#contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-10 font-medium shadow-lg hover:shadow-xl">
              Devenir Membre VIP
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
