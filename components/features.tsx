import { Award, Zap, Wrench, Truck } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "L'excellence des voitures américaines",
    description: "Véhicules importés des États-Unis, puissants, confortables et parfaits pour Abidjan. Classe et performance, sans le prix du luxe.",
  },
  {
    icon: Zap,
    title: "Réservation en ligne simple et rapide",
    description: "Fini les appels et les attentes. Réservez en moins de 2 minutes. Votre voiture est prête avant même que vous ne sortiez.",
  },
  {
    icon: Wrench,
    title: "Des voitures économiques et bien entretenues",
    description: "Modèles à très faible consommation et durables, inspectés avant chaque location pour garantir sécurité et fiabilité.",
  },
  {
    icon: Truck,
    title: "Livraison rapide partout à Abidjan en 30 minutes",
    description: "Aéroport, Cocody, Marcory, Yopougon — on vous livre là où vous êtes. Plus besoin de traverser la ville.",
  },
]

export function Features() {
  return (
    <section className="bg-secondary py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Pourquoi choisir Attractiv'Cars ?</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Le confort américain au service de la mobilité ivoirienne. Conduisez mieux, dépensez moins, voyagez plus librement.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-primary/10 text-primary mb-3 sm:mb-4">
                <feature.icon className="h-6 w-6 sm:h-8 sm:w-8" />
              </div>
              <h3 className="font-semibold text-lg sm:text-xl mb-2">{feature.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
