import { Shield, Clock, DollarSign, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Trusted & verified",
    description: "Every host is verified and every car is insured for your peace of mind",
  },
  {
    icon: Clock,
    title: "Book instantly",
    description: "Find and book the perfect car in minutes, with flexible pickup times",
  },
  {
    icon: DollarSign,
    title: "Best prices",
    description: "Save up to 35% compared to traditional car rental companies",
  },
  {
    icon: Users,
    title: "Local hosts",
    description: "Connect with friendly local hosts who know the area best",
  },
]

export function Features() {
  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why choose DriveShare?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The peer-to-peer car sharing marketplace that puts you in control
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-xl mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
