import { Shield, Clock, DollarSign, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Fiable et vérifié",
    description: "Chaque hôte est vérifié et chaque voiture est assurée pour votre tranquillité d'esprit",
  },
  {
    icon: Clock,
    title: "Réservation instantanée",
    description: "Trouvez et réservez la voiture parfaite en quelques minutes, avec des heures de retrait flexibles",
  },
  {
    icon: DollarSign,
    title: "Meilleurs prix",
    description: "Économisez jusqu'à 35% par rapport aux entreprises de location de voitures traditionnelles",
  },
  {
    icon: Users,
    title: "Hôtes locaux",
    description: "Connectez-vous avec des hôtes locaux sympathiques qui connaissent le mieux la région",
  },
]

export function Features() {
  return (
    <section className="bg-secondary py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Pourquoi choisir DriveShare ?</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            La marketplace de covoiturage peer-to-peer qui vous met aux commandes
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
