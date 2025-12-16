"use client"

import { ArrowLeft, Droplet, Shield, Zap, Gauge } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Antieau() {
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
            backgroundImage: "url('/waterproof-technology-water-resistant.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/70" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Droplet size={16} className="text-primary" />
              <span className="text-primary text-xs font-semibold uppercase">Protection Hydrophobe</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-light tracking-tight text-balance">
              Antieau <span className="text-primary font-medium">Certifié</span>
            </h1>
            <p className="text-xl text-muted-foreground font-light max-w-2xl">
              Nos appareils auditifs sont protégés contre l'humidité et l'eau pour une durabilité exceptionnelle, même
              dans les conditions les plus difficiles.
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
                Protection <span className="text-primary font-medium">Totale</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Chaque appareil Audioson est traité avec des revêtements hydrophobes de dernière génération. Cette
                protection empêche l'eau et l'humidité de pénétrer dans les composants électroniques délicats.
              </p>
              <ul className="space-y-4">
                {[
                  "Revêtement hydrophobe multi-couche",
                  "Norme de protection IP68 certifiée",
                  "Résistance à l'immersion jusqu'à 1m",
                  "Protection contre la transpiration",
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
                src="/waterproof-device-water-droplet.jpg"
                alt="Protection antieau"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-96">
              <img
                src="/durable-technology-protection.jpg"
                alt="Durabilité"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight">
                Durabilité <span className="text-primary font-medium">Exceptionnelle</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Grâce à nos matériaux premium et nos traitements de surface avancés, vos appareils auditifs restent en
                parfait état même après des années d'utilisation intensive et d'exposition aux éléments.
              </p>
              <ul className="space-y-4">
                {[
                  "Matériaux résistants à la corrosion",
                  "Joints d'étanchéité renforcés",
                  "Batterie protégée contre l'humidité",
                  "Design ergonomique étanche",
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
                title: "Protection Fiable",
                desc: "Confiance totale dans tous les environnements humides.",
              },
              {
                icon: Droplet,
                title: "Résistant à l'Eau",
                desc: "Utilisable à la plage, à la piscine ou sous la pluie.",
              },
              {
                icon: Gauge,
                title: "Maintenance Réduite",
                desc: "Moins de nettoyage et d'entretien grâce à la protection.",
              },
              {
                icon: Zap,
                title: "Longévité Maximale",
                desc: "Appareils conçus pour durer des années sans problème.",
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
            Appareils <span className="text-primary font-medium">Indestructibles</span>
          </h2>
          <p className="text-xl text-muted-foreground font-light">
            Profitez de l'une des meilleures protections antieau du marché.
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
