"use client"

import { useState } from "react"
import { Menu, X, ChevronRight, Phone, MapPin, Mail, Sparkles, Shield, Droplet, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProductCarousel from "@/components/product-carousel"
import AIProductCarousel from "@/components/ai-product-carousel"
import Link from "next/link"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md border-b border-border z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <img src="/audioson-logo.png" alt="Audioson Logo" className="h-12 w-auto" />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#produits" className="text-sm font-medium hover:text-primary transition-colors duration-300">
                Produits
              </a>
              <a href="#services" className="text-sm font-medium hover:text-primary transition-colors duration-300">
                Services
              </a>
              <a href="#apropos" className="text-sm font-medium hover:text-primary transition-colors duration-300">
                À Propos
              </a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors duration-300">
                Contact
              </a>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-lg hover:shadow-xl transition-all">
                Prendre RDV
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3 animate-in fade-in-up">
              <a href="#produits" className="block text-sm font-medium hover:text-primary transition">
                Produits
              </a>
              <a href="#services" className="block text-sm font-medium hover:text-primary transition">
                Services
              </a>
              <a href="#apropos" className="block text-sm font-medium hover:text-primary transition">
                À Propos
              </a>
              <a href="#contact" className="block text-sm font-medium hover:text-primary transition">
                Contact
              </a>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium">
                Prendre RDV
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section with Background */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/luxury-hearing-aid-device-premium-3d-technology.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60" />
        </div>

        <div
          className="absolute inset-0 z-0 opacity-5"
          style={{
            backgroundImage: "url('/audioson-logo.png')",
            backgroundSize: "600px 600px",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 fade-in-up">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
                  <Sparkles size={16} className="text-primary" />
                  <p className="text-primary text-xs font-semibold tracking-widest uppercase">
                    Technologie Auditive Haut de Gamme
                  </p>
                </div>
                <h1 className="text-6xl md:text-7xl font-light tracking-tight text-balance leading-tight">
                  Redécouvrez le <span className="text-primary font-medium">Monde du Son</span>
                </h1>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg font-light">
                Audioson propose des appareils auditifs exclusifs fabriqués en Amérique avec la technologie 3D la plus
                avancée. Antibruit, antieau, et conçus pour votre confort absolu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-8 font-medium shadow-lg hover:shadow-xl transition-all">
                  Découvrir nos Produits
                </Button>
                <Button
                  variant="outline"
                  className="text-base h-12 px-8 border-2 border-primary text-primary hover:bg-primary/5 bg-transparent font-medium transition-all"
                >
                  En Savoir Plus
                </Button>
              </div>
            </div>
            <div className="relative h-96 md:h-full min-h-96 fade-in-down">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-3xl" />
              <img
                src="/luxury-hearing-aid-device-premium-3d-technology.jpg"
                alt="Appareil auditif Audioson haut de gamme"
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rotating AI Products Carousel */}
      <AIProductCarousel />

      {/* Comfort Features Section */}
      <section className="py-16 bg-background border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-light tracking-tight">
              <span className="text-primary font-medium">Confortable</span> et fiable
            </h3>
            <p className="text-foreground/70 mt-2">
              Les aides auditives Genesis AI sont méticuleusement conçues pour offrir un son, un confort et une
              durabilité accrus.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Design discret et ergonomique",
                description: "Se loge derrière l'oreille de façon à peine visible.",
              },
              {
                title: "Autonomie démultipliée",
                description: "Rechargez-la pendant la nuit et comptez sur elle sans crainte toute la journée.",
              },
              {
                title: "Étanchéité et fiabilité",
                description: "Conçu pour résister à la sueur, à la saleté, à la poussière et aux endroits humides.",
              },
              {
                title: "Connectivité universelle",
                description: "Optimisée avec l'application intuitive My Starkey pour plus de contrôle.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-lg bg-primary/5 border border-primary/10 hover:border-primary/30 transition-colors"
              >
                <h4 className="font-medium text-foreground mb-2">{feature.title}</h4>
                <p className="text-sm text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section with Background */}
      <section id="produits" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <div
          className="absolute inset-0 z-0 opacity-3"
          style={{
            backgroundImage: "url('/audioson-logo.png')",
            backgroundSize: "800px 800px",
            backgroundPosition: "bottom right",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Shield size={16} className="text-primary" />
              <p className="text-primary text-xs font-semibold tracking-widest uppercase">Nos Avantages</p>
            </div>
            <h2 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
              Qualité <span className="text-primary font-medium">Exceptionnelle</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Technologie 3D",
                description:
                  "Fabriqués avec la technologie 3D la plus avancée pour un ajustement parfait et un confort maximal.",
                icon: Zap,
                color: "from-primary/20 to-primary/5",
                href: "/technologie-3d",
              },
              {
                title: "Antibruit Avancé",
                description:
                  "Filtrage intelligent du bruit ambiant pour une expérience auditive cristalline et naturelle.",
                icon: Shield,
                color: "from-primary/20 to-primary/5",
                href: "/antibruit-avance",
              },
              {
                title: "Antieau Certifié",
                description: "Protection complète contre l'humidité et l'eau pour une durabilité exceptionnelle.",
                icon: Droplet,
                color: "from-primary/20 to-primary/5",
                href: "/antieau",
              },
              {
                title: "Fabrication Américaine",
                description:
                  "Produits exclusifs fabriqués aux États-Unis avec les standards de qualité les plus élevés.",
                icon: Sparkles,
                color: "from-primary/20 to-primary/5",
                href: "/fabrication-americaine",
              },
              {
                title: "Service Premium",
                description: "Réparation et maintenance professionnelle pour garantir la longévité de vos appareils.",
                icon: Shield,
                color: "from-primary/20 to-primary/5",
                href: "/service-premium",
              },
              {
                title: "Exclusivité",
                description: "Accès à des modèles exclusifs non disponibles ailleurs sur le marché.",
                icon: Sparkles,
                color: "from-primary/20 to-primary/5",
                href: "/exclusivite",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <Link key={idx} href={feature.href}>
                  <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl card-hover overflow-hidden cursor-pointer">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
                    />
                    <div className="relative z-10 space-y-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="text-primary" size={24} />
                      </div>
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed font-light">{feature.description}</p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <ProductCarousel />

      {/* Services Section with Background Images */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-primary/5 to-background" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Sparkles size={16} className="text-primary" />
              <p className="text-primary text-xs font-semibold tracking-widest uppercase">Nos Services</p>
            </div>
            <h2 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
              Vente, Réparation & <span className="text-primary font-medium">Maintenance</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Vente d'Appareils",
                description: "Découvrez notre collection exclusive d'appareils auditifs haut de gamme.",
                image: "/hearing-aid-device-sale-premium.jpg",
              },
              {
                title: "Réparation Professionnelle",
                description: "Service de réparation expert pour tous les modèles Audioson et autres marques.",
                image: "/hearing-aid-repair-service-technician.jpg",
              },
              {
                title: "Maintenance & Support",
                description: "Maintenance régulière et support technique pour optimiser vos appareils.",
                image: "/hearing-aid-maintenance-support-service.jpg",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="group overflow-hidden rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl card-hover"
              >
                <div className="relative h-56 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl font-semibold">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light">{service.description}</p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium group/link"
                  >
                    En savoir plus{" "}
                    <ChevronRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section with Background */}
      <section id="apropos" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-primary/5 via-background to-secondary/5" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-96 md:h-full min-h-96 fade-in-up">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-3xl" />
              <img
                src="/audioson-company-team-hearing-aid-experts.jpg"
                alt="Équipe Audioson"
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl"
              />
            </div>
            <div className="space-y-8 fade-in-down">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
                  <Sparkles size={16} className="text-primary" />
                  <p className="text-primary text-xs font-semibold tracking-widest uppercase">À Propos d'Audioson</p>
                </div>
                <h2 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
                  Excellence & <span className="text-primary font-medium">Innovation</span>
                </h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                Audioson est le leader en appareils auditifs haut de gamme. Avec notre expertise en technologie 3D et
                notre engagement envers la qualité, nous transformons l'expérience auditive de nos clients.
              </p>
              <ul className="space-y-4">
                {[
                  "Produits exclusifs fabriqués en Amérique",
                  "Technologie 3D révolutionnaire",
                  "Service client premium 24/7",
                  "Garantie de satisfaction complète",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-muted-foreground font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Premium Background */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
              Prêt à Redécouvrir le <span className="text-primary font-medium">Son?</span>
            </h2>
            <p className="text-xl text-muted-foreground font-light">
              Contactez-nous aujourd'hui pour une consultation gratuite avec nos experts.
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-10 font-medium shadow-lg hover:shadow-xl transition-all">
            Prendre un Rendez-vous
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Phone size={16} className="text-primary" />
              <p className="text-primary text-xs font-semibold tracking-widest uppercase">Nous Contacter</p>
            </div>
            <h2 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
              Restons en <span className="text-primary font-medium">Contact</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              {
                icon: Phone,
                title: "Téléphone",
                content: "+212 5 2289 1966 / +212 6 1980 7497",
                link: "tel:+212522891966",
              },
              {
                icon: Mail,
                title: "Email",
                content: "audiosonmaroc@gmail.com",
                link: "mailto:audiosonmaroc@gmail.com",
              },
              {
                icon: MapPin,
                title: "Adresse",
                content: "N°130 Bd Haj Fateh Oulfa, Casablanca, Maroc",
                link: "https://maps.app.goo.gl/sRvfKgXDGy5UtZ6X9",
              },
            ].map((contact, idx) => {
              const Icon = contact.icon
              return (
                <a
                  key={idx}
                  href={contact.link}
                  target={contact.link.startsWith("http") ? "_blank" : undefined}
                  rel={contact.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group p-8 text-center space-y-4 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl card-hover cursor-pointer"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                    <Icon className="text-primary" size={28} />
                  </div>
                  <h3 className="font-semibold text-lg">{contact.title}</h3>
                  <p className="text-muted-foreground font-light hover:text-primary transition-colors">
                    {contact.content}
                  </p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img src="/audioson-logo.png" alt="Audioson Logo" className="h-10 w-auto" />
              </div>
              <p className="text-sm opacity-80 font-light">Appareils auditifs haut de gamme fabriqués en Amérique.</p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Produits</h4>
              <ul className="space-y-2 text-sm opacity-75 font-light">
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Appareils Auditifs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Accessoires
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Piles & Batteries
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Services</h4>
              <ul className="space-y-2 text-sm opacity-75 font-light">
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Réparation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Maintenance
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Légal</h4>
              <ul className="space-y-2 text-sm opacity-75 font-light">
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Confidentialité
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Mentions Légales
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-secondary-foreground/20 pt-8 text-center text-sm opacity-75 font-light">
            <p>&copy; 2025 Audioson. Tous droits réservés. Appareils auditifs exclusifs fabriqués en Amérique.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
