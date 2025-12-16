"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface ColorOption {
  name: string
  value: string
  image: string
}

interface Product {
  id: string
  name: string
  nameShort: string
  description: string
  colors: ColorOption[]
  price: string
  features: string[]
}

const products: Product[] = [
  {
    id: "ric",
    name: "Appareil Auditif RIC",
    nameShort: "RIC",
    description: "Notre appareil auditif haut de gamme avec technologie 3D, antibruit avancé et protection antieau.",
    colors: [
      {
        name: "Argent",
        value: "silver",
        image: "/images/silver.png",
      },
      {
        name: "Noir",
        value: "black",
        image: "/images/black.png",
      },
      {
        name: "Gris",
        value: "gray",
        image: "/images/gray.png",
      },
      {
        name: "Bronze",
        value: "bronze",
        image: "/images/bronze.png",
      },
      {
        name: "Marron",
        value: "brown",
        image: "/images/brown.png",
      },
      {
        name: "Bleu Clair",
        value: "light-blue",
        image: "/images/0-6.png",
      },
    ],
    price: "$2,499",
    features: [
      "Technologie 3D avancée",
      "Filtrage antibruit intelligent",
      "Protection antieau certifiée",
      "Batterie longue durée",
      "Confort optimal toute la journée",
      "Fabrication américaine exclusive",
    ],
  },
  {
    id: "bte",
    name: "Appareil Auditif BTE",
    nameShort: "BTE",
    description:
      "Appareil auditif contour d'oreille avec puissance amplifiée et confort maximal pour tous les niveaux de perte auditive.",
    colors: [
      {
        name: "Blanc",
        value: "white",
        image: "/images/whitebte.png",
      },
      {
        name: "Gris",
        value: "gray",
        image: "/images/greybte.png",
      },
      {
        name: "Noir",
        value: "black",
        image: "/images/blackbte.png",
      },
      {
        name: "Bronze",
        value: "bronze",
        image: "/images/bronzebte.png",
      },
      {
        name: "Marron",
        value: "brown",
        image: "/images/brownbte.png",
      },
    ],
    price: "$1,999",
    features: [
      "Puissance amplifiée supérieure",
      "Technologie 3D avancée",
      "Filtrage antibruit intelligent",
      "Protection antieau certifiée",
      "Batterie longue durée",
      "Fabrication américaine exclusive",
    ],
  },
  {
    id: "iic",
    name: "Appareil Auditif IIC",
    nameShort: "IIC",
    description:
      "Invisible dans le canal auditif. Design ultra-discret avec performance exceptionnelle et confort maximal.",
    colors: [
      {
        name: "Marron Foncé",
        value: "dark-brown",
        image: "/images/iic-dark-brown.png",
      },
      {
        name: "Marron Clair",
        value: "light-brown",
        image: "/images/iic-lightbrown.png",
      },
      {
        name: "Noir",
        value: "black",
        image: "/images/iic-black.png",
      },
      {
        name: "Soumo",
        value: "soumo",
        image: "/images/iic-soumo.png",
      },
    ],
    price: "$2,799",
    features: [
      "Design complètement invisible",
      "Technologie 3D avancée",
      "Filtrage antibruit premium",
      "Protection antieau et antibruit",
      "Confort extrême 24/7",
      "Fabrication américaine exclusive",
    ],
  },
  {
    id: "cic",
    name: "Appareil Auditif CIC",
    nameShort: "CIC",
    description: "Complètement dans le canal. Ultra-discret avec performance et stabilité exceptionnelles.",
    colors: [
      {
        name: "Teinte Clair",
        value: "light-skin",
        image: "/images/cic-lightskin.png",
      },
      {
        name: "Noir",
        value: "black",
        image: "/images/cic-black.png",
      },
      {
        name: "Soumo",
        value: "soumo",
        image: "/images/cic-soumo.png",
      },
      {
        name: "Marron",
        value: "brown",
        image: "/images/cic-brown.png",
      },
      {
        name: "Teinte Marron",
        value: "brown-skin",
        image: "/images/cic-brownskin.png",
      },
    ],
    price: "$2,299",
    features: [
      "Discrétion maximale",
      "Technologie 3D avancée",
      "Filtrage antibruit intelligent",
      "Protection antieau certifiée",
      "Stabilité et confort supérieurs",
      "Fabrication américaine exclusive",
    ],
  },
  {
    id: "itc",
    name: "Appareil Auditif ITC",
    nameShort: "ITC",
    description: "Dans le canal auditif. Équilibre idéal entre discrétion, puissance et facilité d'utilisation.",
    colors: [
      {
        name: "Noir",
        value: "black",
        image: "/images/itc-black.png",
      },
    ],
    price: "$1,799",
    features: [
      "Très discret",
      "Technologie 3D avancée",
      "Filtrage antibruit intelligent",
      "Très bon rapport puissance/discrétion",
      "Protection antieau certifiée",
      "Fabrication américaine exclusive",
    ],
  },
]

export default function ProductCarousel() {
  const [currentProductIndex, setCurrentProductIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState<ColorOption>(products[0].colors[0])
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const currentProduct = products[currentProductIndex]

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.changedTouches[0].clientX)
    handleSwipe()
  }

  const handleSwipe = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      nextProduct()
    }
    if (isRightSwipe) {
      prevProduct()
    }
  }

  const nextProduct = () => {
    setCurrentProductIndex((prev) => (prev + 1) % products.length)
    setSelectedColor(products[(currentProductIndex + 1) % products.length].colors[0])
  }

  const prevProduct = () => {
    setCurrentProductIndex((prev) => (prev - 1 + products.length) % products.length)
    setSelectedColor(products[(currentProductIndex - 1 + products.length) % products.length].colors[0])
  }

  const handleColorChange = (color: ColorOption) => {
    setSelectedColor(color)
  }

  return (
    <section id="produits" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">Produits Phares</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
            Appareils Auditifs <span className="text-primary font-medium">Premium</span>
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Glissez pour explorer nos 5 modèles exclusifs. Chacun disponible en plusieurs couleurs sophistiquées.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          ref={carouselRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative bg-gradient-to-br from-card/50 to-card/30 rounded-3xl border border-border p-8 md:p-12 overflow-hidden"
        >
          <div className="flex flex-col gap-12">
            {/* Product Image with Navigation */}
            <div className="flex flex-col items-center justify-center relative">
              <div className="relative w-full h-96 md:h-full min-h-96 flex items-center justify-center group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-3xl" />
                <img
                  src={selectedColor.image || "/placeholder.svg"}
                  alt={`${currentProduct.name} ${selectedColor.name}`}
                  className="relative w-full h-full object-contain drop-shadow-2xl transition-all duration-500 ease-out"
                />
              </div>

              {/* Swipe Navigation Arrows */}
              <div className="flex gap-4 mt-8 justify-center">
                <button
                  onClick={prevProduct}
                  className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 transition-all duration-300 hover:scale-110"
                  aria-label="Produit précédent"
                >
                  <ChevronLeft className="text-primary" size={24} />
                </button>
                <div className="flex items-center gap-2">
                  {products.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === currentProductIndex ? "w-8 bg-primary" : "w-2 bg-primary/30"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextProduct}
                  className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 transition-all duration-300 hover:scale-110"
                  aria-label="Produit suivant"
                >
                  <ChevronRight className="text-primary" size={24} />
                </button>
              </div>

              <div className="w-full mt-8 space-y-4">
                <div>
                  <h5 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
                    Choisissez votre couleur
                  </h5>
                  <p className="text-muted-foreground font-light mb-4">
                    Couleur sélectionnée: <span className="text-foreground font-medium">{selectedColor.name}</span>
                  </p>
                </div>

                {/* Color Buttons */}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {currentProduct.colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => handleColorChange(color)}
                      className={`group relative p-4 rounded-xl transition-all duration-300 border-2 ${
                        selectedColor.value === color.value
                          ? "border-primary bg-primary/10 shadow-lg"
                          : "border-border hover:border-primary/50 bg-card hover:bg-card/80"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <div
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            selectedColor.value === color.value
                              ? "border-primary shadow-md"
                              : "border-border group-hover:border-primary/50"
                          }`}
                          style={{
                            backgroundColor: {
                              silver: "#c0c0c0",
                              black: "#1a1a1a",
                              gray: "#808080",
                              bronze: "#cd7f32",
                              brown: "#8b4513",
                              "light-blue": "#add8e6",
                              white: "#f5f5f5",
                              "dark-brown": "#8b4513",
                              "light-brown": "#deb887",
                              soumo: "#8a2be2",
                              "light-skin": "#f5deb3",
                              "brown-skin": "#a52a2a",
                            }[color.value],
                          }}
                        />
                        <span className="text-xs font-medium text-center">{color.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Details Section */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">
                    {currentProduct.nameShort}
                  </h3>
                  <h4 className="text-3xl md:text-4xl font-light mb-4">{currentProduct.name}</h4>
                  <p className="text-muted-foreground font-light">{currentProduct.description}</p>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 pt-6 border-t border-border">
                <h4 className="font-semibold text-lg">Caractéristiques</h4>
                <ul className="space-y-3">
                  {currentProduct.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-muted-foreground font-light">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  variant="outline"
                  className="text-base h-12 px-8 border-2 border-primary text-primary hover:bg-primary/5 bg-transparent font-medium transition-all flex-1"
                >
                  Plus d'Infos
                </Button>
              </div>

              {/* Price */}
              <div className="pt-6 border-t border-border">
                <p className="text-4xl font-light">{currentProduct.price}</p>
              </div>
            </div>
          </div>

          {/* Swipe Hint */}
          <div className="text-center mt-8 text-sm text-muted-foreground font-light">
            <p>💡 Glissez à gauche ou à droite pour explorer les autres modèles</p>
          </div>
        </div>
      </div>
    </section>
  )
}
