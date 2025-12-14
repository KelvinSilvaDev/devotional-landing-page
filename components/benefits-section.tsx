import { Check } from "lucide-react"

const benefits = [
  {
    title: "Base Bíblica Sólida",
    description: "Conteúdo teológico confiável para novos convertidos",
  },
  {
    title: "Sequência Progressiva",
    description: "Cada dia construído sobre o anterior para crescimento contínuo",
  },
  {
    title: "Flexibilidade Total",
    description: "Faça no seu horário, retome de onde parou",
  },
  {
    title: "Comunidade de Apoio",
    description: "Conecte-se com outros novos convertidos na jornada",
  },
  {
    title: "Recursos Offline",
    description: "Baixe áudios e textos para usar sem internet",
  },
  {
    title: "Acompanhamento Pastoral",
    description: "Materiais revisados por líderes experientes",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Construído Para Seu Crescimento
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Não é apenas mais um devocional. É uma jornada estruturada pensada especialmente para quem está começando
              sua caminhada com Cristo.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
            <img
              src="/person-reading-bible-peaceful-morning-light-spirit.jpg"
              alt="Crescimento espiritual"
              className="relative rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
