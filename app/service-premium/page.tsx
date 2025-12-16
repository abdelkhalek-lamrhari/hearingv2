"use client"

import { ArrowLeft, Wrench, Clock, Heart, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ServicePremium() {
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
            backgroundImage: "url('/customer-service-support.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/70" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Wrench size={16} className="text-primary" />
              <span className="text-primary text-xs font-semibold uppercase">Excellence du Service</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-light tracking-tight text-balance">
              Service <span className="text-primary font-medium">Premium</span>
            </h1>
            <p className="text-xl text-muted-foreground font-light max-w-2xl">
              Nous vous offrons un support technique de premier ordre pour assurer la longévité de vos appareils
              auditifs.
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
                Réparation & <span className="text-primary font-medium">Maintenance</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Notre équipe de techniciens certifiés offre des services de réparation complets. Qu'il s'agisse d'une
                simple pile de remplacement ou d'une réparation complète, nous sommes là pour vous.
              </p>
              <ul className="space-y-4">
                {[
                  "Techniciens formés et certifiés",
                  "Réparation rapide et efficace",
                  "Pièces de rechange authentiques",
                  "Garantie sur les réparations",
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
                src="/hearing-aid-repair-service.jpg"
                alt="Réparation"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-96">
              <img
                src="/professional-customer-support.jpg"
                alt="Support client"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-light tracking-tight">
                Support <span className="text-primary font-medium">24/7</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Nous sommes disponibles en permanence pour répondre à vos questions et résoudre vos problèmes. Notre
                équipe d'assistance est toujours prête à vous aider par téléphone, email ou en personne.
              </p>
              <ul className="space-y-4">
                {[
                  "Assistance téléphonique 24/7",
                  "Consulations personnalisées",
                  "Support par email et chat",
                  "Suivi après-vente attentif",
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
                icon: Clock,
                title: "Service Rapide",
                desc: "Réparations souvent complétées en 24-48 heures.",
              },
              {
                icon: Wrench,
                title: "Solutions Complètes",
                desc: "De l'ajustement à la réparation majeure.",
              },
              {
                icon: Heart,
                title: "Care Premium",
                desc: "Entretien régulier pour maintenir les performances.",
              },
              {
                icon: Zap,
                title: "Durée de Vie Maximale",
                desc: "Gardez vos appareils en parfait état pendant des années.",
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
            Nous Prenons Soin de <span className="text-primary font-medium">Vos Appareils</span>
          </h2>
          <p className="text-xl text-muted-foreground font-light">Bénéficiez d'un service après-vente exceptionnel.</p>
          <Link href="/#contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-10 font-medium shadow-lg hover:shadow-xl">
              Nous Contacter
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
