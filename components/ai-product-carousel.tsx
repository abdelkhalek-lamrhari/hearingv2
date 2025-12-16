"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function AIProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const products = [
    {
      id: "genesis",
      title: "Genesis",
      subtitle: "Un nouveau départ pour améliorer votre audition",
      image: "/Exploded_View_of_High-Tech_Device-removebg-preview.png",
      description:
        "De leur son authentique à leur conception durable, les aides auditives Genesis AI sont tout sauf ordinaires.",
      features: [
        {
          title: "Tellement intelligente qu'elle pense comme vous.",
          description:
            "Les appareils auditifs Genesis AI imitent le cortex cérébral du cerveau humain pour « combler » rapidement et plus précisément les écarts produits lorsque notre système auditif fléchit.",
        },
        {
          title: "Tellement rapide qu'elle s'adapte avant vous.",
          description:
            "Dotées de la technologie auditive avancée de Starkey, elles effectuent plus de 80 millions d'ajustements personnalisés par heure, automatiquement, sans que vous ayez besoin de faire quoi que ce soit.",
        },
        {
          title: "Le résultat ?",
          description: "Une qualité sonore claire, distincte et fidèle à la réalité.",
        },
      ],
      cta: [
        { label: "Télécharger la brochure", primary: true },
        { label: "Comparer les modèles", primary: false },
      ],
      language: "fr",
    },
    {
      id: "edge",
      title: "Edge",
      subtitle: "Votre audition au quotidien",
      image: "/ad02c199-bf7f-4a90-a3af-0562d8a4961b.png",
      description:
        "Du son pur et net à sa durabilité fiable en passant par ses nombreuses fonctionnalités de santé, de bien-être et de commodité, Edge AI vous met aux commandes de chaque jour.",
      features: [
        {
          title: "Soyez confiant dans chaque conversation",
          description:
            "L'écoute est un processus complexe que le cerveau auditif normal gère sans effort, mais qui s'effondre lorsque nous souffrons d'une perte auditive. La technologie avancée d'Edge AI imite le cortex auditif du cerveau pour aider à réparer ce processus défaillant.",
        },
        {
          title: "30% de meilleure identification de la parole*",
          description:
            "Classifie les paysages sonores complexes, améliore la parole et réduit le bruit en temps réel grâce à une IA avancée et puissante en périphérie.",
        },
        {
          title: "Effort d'écoute et fatigue réduits",
          description: "L'optimisation sonore à la demande vous garde aux commandes.",
        },
      ],
      cta: [
        { label: "En savoir plus", primary: true },
        { label: "Comparer les modèles", primary: false },
      ],
      language: "fr",
    },
    {
      id: "omega",
      title: "Omega",
      subtitle: "Entendre sans fin, avancer sans frein",
      image: "/Exploded_View_of_High-Tech_Device-removebg-preview.jpg",
      description:
        "De leur son authentique à leur conception durable, les aides auditives Omega AI ne se contentent pas de se maintenir à niveau. Elles redéfinissent la notion de modernité et de discrétion tout en étant durables et confortables portées au quotidien.",
      features: [
        {
          title: "Une audition fluide et naturelle à 360°",
          description:
            "Omega AI vous permet d'appréhender toutes sortes de situations avec un réel sentiment de connexion et une vraie clarté.",
        },
        {
          title: "Maintenez votre conscience en éveil",
          description:
            "Entendez plus clairement les sons environnementaux importants et le début de chaque prise de parole.",
        },
        {
          title: "Comprenez les paroles dans le bruit",
          description: "Entendez plus clairement les paroles dans le bruit et restez engagé dans vos conversations.",
        },
      ],
      cta: [
        { label: "Découvrir Omega AI", primary: true },
        { label: "Voir les caractéristiques", primary: false },
      ],
      language: "fr",
    },
  ]

  useEffect(() => {
    if (!isAutoPlay) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length)
    }, 8000)

    return () => clearInterval(timer)
  }, [isAutoPlay, products.length])

  const goToSlide = (index) => {
    setCurrentIndex(index)
    setIsAutoPlay(false)
    setTimeout(() => setIsAutoPlay(true), 8000)
  }

  const nextSlide = () => {
    goToSlide((currentIndex + 1) % products.length)
  }

  const prevSlide = () => {
    goToSlide((currentIndex - 1 + products.length) % products.length)
  }

  const product = products[currentIndex]

  return (
    <section className="py-24 bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div
            className="flex justify-center lg:justify-start transition-all duration-500 ease-in-out"
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
          >
            <img
              src={product.image || "/placeholder.svg"}
              alt={`${product.title} AI Hearing Aid`}
              className="w-full max-w-md h-auto drop-shadow-2xl"
            />
          </div>

          {/* Product Content */}
          <div className="space-y-8 transition-all duration-500 ease-in-out">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
                {product.title} <span className="text-primary font-medium">AI</span>
              </h2>
              <p className="text-xl text-muted-foreground">{product.subtitle}</p>
              <p className="text-base leading-relaxed text-foreground/80">{product.description}</p>
            </div>

            {/* Key Features */}
            <div className="space-y-6">
              {product.features.map((feature, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></span>
                    {feature.title}
                  </h3>
                  <p className="text-sm text-foreground/70 pl-5">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              {product.cta.map((btn, idx) => (
                <a
                  key={idx}
                  href="#"
                  className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                    btn.primary
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border border-primary/30 text-primary hover:bg-primary/5"
                  }`}
                >
                  {btn.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-8 mt-12">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
            aria-label="Previous product"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex gap-2">
            {products.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentIndex ? "bg-primary w-8" : "bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Go to product ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-2 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
            aria-label="Next product"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Auto-play Indicator */}
        <div className="text-center mt-6 text-sm text-foreground/50">
          {isAutoPlay && "↻ Auto-rotating every 8 seconds"}
        </div>
      </div>
    </section>
  )
}

export default AIProductCarousel
