import { Briefcase, Heart, Lightbulb, Award } from 'lucide-react'

export function TeamSection() {
  return (
    <section id="quem-somos" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-5" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Quem somos</h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto mb-8" />
          <p className="text-zinc-400 text-lg">
            Somos movidos pela paixão por servir nossos clientes e pela determinação em superar suas expectativas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="glass-card p-6 rounded-xl border-t-4 border-t-primary">
            <Heart className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Nossa Paixão</h3>
            <p className="text-zinc-400 text-sm">
              Estamos constantemente empenhados em oferecer um atendimento excepcional, um suporte ágil e soluções inovadoras que agreguem valor aos negócios de nossos clientes.
            </p>
          </div>

          <div className="glass-card p-6 rounded-xl border-t-4 border-t-primary">
            <Award className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Nossos Valores</h3>
            <p className="text-zinc-400 text-sm">
              Valorizamos a transparência, a ética e a excelência em tudo o que fazemos. Nossos processos são pautados pela qualidade, pela inovação e pela busca constante pela melhoria contínua.
            </p>
          </div>

          <div className="glass-card p-6 rounded-xl border-t-4 border-t-primary">
            <Lightbulb className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Inovação</h3>
            <p className="text-zinc-400 text-sm">
              Buscamos estar sempre atualizados e acompanhar as tendências do mercado, a fim de oferecer as melhores soluções aos nossos clientes.
            </p>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-shrink-0 bg-primary/10 p-6 rounded-full">
            <Briefcase className="h-12 w-12 text-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Equipe Especializada</h3>
            <p className="text-zinc-400 mb-4">
              Nossa equipe é formada por profissionais altamente qualificados e experientes no setor bancário. Cada membro de nossa equipe traz consigo um amplo conhecimento e uma sólida experiência em diferentes áreas do setor financeiro.
            </p>
            <p className="text-zinc-400">
              Nossos profissionais possuem uma bagagem sólida em instituições bancárias renomadas, onde adquiriram expertise em diversas áreas, como finanças corporativas, gestão de riscos, investimentos e análise de mercado. Eles possuem um profundo entendimento dos desafios e oportunidades enfrentados pelos clientes no contexto financeiro atual.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
