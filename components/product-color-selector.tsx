"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface ColorOption {
  name: string
  value: string
  image: string
}

const colors: ColorOption[] = [
  {
    name: "Argent",
    value: "silver",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/silver-w9TvfPOQeIYQ83JDh4Z1vxibSzlJFk.png",
  },
  {
    name: "Noir",
    value: "black",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/black-vqro86GPipxPLg0V655d1gbjrXMiJd.png",
  },
  {
    name: "Gris",
    value: "gray",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gray-7uLtCqxUbCK6tJtFCyYimF8kZays9K.png",
  },
  {
    name: "Bronze",
    value: "bronze",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bronze-Q9zkRRQ8uFh7hMz5iFeaxh88UFCbcM.png",
  },
  {
    name: "Marron",
    value: "brown",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/brown-7rQ9A2jsLfJyXEZP1ewQdmP6TpXOEM.png",
  },
  {
    name: "Bleu Clair",
    value: "light-blue",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/0_6-TjV22sJbaSEffZYWmu5sP8WoUI3tVa.png",
  },
]

export default function ProductColorSelector() {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(colors[0])

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">Produit Phare</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-balance">
            Appareil Auditif <span className="text-primary font-medium">Premium</span>
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Découvrez notre appareil auditif haut de gamme avec technologie 3D, antibruit avancé et protection antieau.
            Disponible en 6 couleurs exclusives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full h-96 md:h-full min-h-96 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-3xl" />
              <img
                src={selectedColor.image || "/placeholder.svg"}
                alt={`Appareil auditif ${selectedColor.name}`}
                className="relative w-full h-full object-contain drop-shadow-2xl transition-all duration-500 ease-out"
              />
            </div>
          </div>

          {/* Color Selection & Details */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
                  Choisissez votre couleur
                </h3>
                <p className="text-muted-foreground font-light mb-6">
                  Couleur sélectionnée: <span className="text-foreground font-medium">{selectedColor.name}</span>
                </p>
              </div>

              {/* Color Buttons */}
              <div className="grid grid-cols-3 gap-3">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color)}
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
                          }[color.value],
                        }}
                      />
                      <span className="text-xs font-medium text-center">{color.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4 pt-6 border-t border-border">
              <h4 className="font-semibold text-lg">Caractéristiques</h4>
              <ul className="space-y-3">
                {[
                  "Technologie 3D avancée",
                  "Filtrage antibruit intelligent",
                  "Protection antieau certifiée",
                  "Batterie longue durée",
                  "Confort optimal toute la journée",
                  "Fabrication américaine exclusive",
                ].map((feature, idx) => (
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
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12 px-8 font-medium shadow-lg hover:shadow-xl transition-all flex-1">
                Ajouter au Panier
              </Button>
              <Button
                variant="outline"
                className="text-base h-12 px-8 border-2 border-primary text-primary hover:bg-primary/5 bg-transparent font-medium transition-all flex-1"
              >
                Plus d'Infos
              </Button>
            </div>

            {/* Price */}
            <div className="pt-6 border-t border-border">
              <p className="text-muted-foreground font-light mb-2">À partir de</p>
              <p className="text-4xl font-light">
                <span className="text-primary font-medium">$2,499</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
