import { Building2, Globe2, History, Scale } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="o-que-e" className="py-24 relative overflow-hidden">
      {/* Added minimalist background gradient */}
      <div className="absolute inset-0 bg-zinc-900/30 z-0" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">O que é</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Global History Card */}
          <div className="glass-card p-8 rounded-2xl hover:border-primary/30 transition-colors group">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <Globe2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Origem Global</h3>
            <p className="text-zinc-400 leading-relaxed">
              As securitizadoras surgiram nas décadas de 1960 e 1970 nos Estados Unidos. O termo "securitização" refere-se ao processo de converter ativos financeiros, como hipotecas, em títulos negociáveis no mercado de capitais. Esse processo permite às instituições financeiras transferir o risco associado a esses ativos para investidores, enquanto obtêm capital para financiar novos empréstimos. A securitização tornou-se uma prática comum em todo o mundo e desempenhou um papel significativo na expansão do mercado de capitais e no acesso ao crédito.
            </p>
          </div>

          {/* Brazil History Card */}
          <div className="glass-card p-8 rounded-2xl hover:border-primary/30 transition-colors group">
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">No Brasil</h3>
            <p className="text-zinc-400 leading-relaxed">
              As securitizadoras no Brasil surgiram em meados da década de 1990. A Lei nº 9.514, de 1997, estabeleceu as diretrizes para a securitização de créditos imobiliários no país. Esse marco legal permitiu que instituições financeiras e outras empresas securitizassem seus ativos financeiros, transformando-os em títulos lastreados em recebíveis e comercializados no mercado de capitais. A partir desse momento, as securitizadoras passaram a desempenhar um papel importante na diversificação e ampliação das fontes de financiamento no setor imobiliário e em outros setores da economia brasileira. Desde então, o mercado de securitização tem crescido e se desenvolvido no Brasil.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
