"use client"

import { ArrowLeft, Zap, Users, Shield, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Technologie3D() {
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
            backgroundImage: "url('/3d-printing-hearing-aid-manufacturing-technology.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/70" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Zap size={16} className="text-primary" />
              <span className="text-primary text-xs font-semibold uppercase">Innovation Technologique</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-light tracking-tight text-balance">
              Technologie <span className="text-primary font-medium">3D</span>
            </h1>
            <p className="text-xl text-muted-foreground font-light max-w-2xl">
              Découvrez comment la fabrication 3D révolutionne les appareils auditifs Audioson avec une précision sans
              égale et un confort incomparable.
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
                Précision <span className="text-primary font-medium">Numérique</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Nos appareils auditifs sont conçus avec une technologie 3D de pointe qui permet une adaptation parfaite
                à la morphologie de chaque utilisateur. Chaque détail est scanné et optimisé numériquement pour garantir
                un confort maximal et une performance acoustique supérieure.
              </p>
              <ul className="space-y-4">
                {[
                  "Scan numérique haute résolution",
                  "Modélisation 3D personnalisée",
                  "Fabrication de précision micronique",
                  "Tests acoustiques en temps réel",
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
                src="/3d-scanner-hearing-aid-design.jpg"
                alt="Scan 3D"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-96">
              <img
                src="/3d-printer-manufacturing-device.jpg"
                alt="Impression 3D"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight">
                Fabrication <span className="text-primary font-medium">Révolutionnaire</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Grâce à l'impression 3D, nous pouvons créer des appareils auditifs complexes en quelques heures, plutôt
                que plusieurs jours. Cette technologie permet également une réduction des matériaux gaspillés et une
                meilleure durabilité environnementale.
              </p>
              <ul className="space-y-4">
                {[
                  "Impression rapide et précise",
                  "Zéro déchet de production",
                  "Matériaux biocompatibles premium",
                  "Contrôle qualité automatisé",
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
                icon: Shield,
                title: "Durabilité Supérieure",
                desc: "Les matériaux 3D offrent une résistance accrue aux chocs et à l'usure.",
              },
              {
                icon: Users,
                title: "Adaptation Personnalisée",
                desc: "Chaque appareil est unique et adapté à votre anatomie spécifique.",
              },
              {
                icon: Zap,
                title: "Performance Acoustique",
                desc: "Une acoustique optimisée grâce à la géométrie numérique précise.",
              },
              {
                icon: Globe,
                title: "Écologie",
                desc: "Production durable avec minimal d'impact environnemental.",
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
            Expérience la <span className="text-primary font-medium">Technologie 3D</span>
          </h2>
          <p className="text-xl text-muted-foreground font-light">
            Découvrez comment la technologie 3D transforme votre expérience auditive.
          </p>
          <Link href="/#contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-10 font-medium shadow-lg hover:shadow-xl">
              Prendre RDV
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
