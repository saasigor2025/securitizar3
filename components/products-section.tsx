import { Shield, TrendingUp, FileText } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ProductsSection() {
  return (
    <section id="produtos" className="py-20 bg-zinc-900 relative overflow-hidden">
      {/* Minimalist background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Nossos <span className="text-primary">Produtos</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* CCB's */}
          <Card className="bg-zinc-950 border-zinc-800 hover:border-primary/50 transition-all duration-300 group">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl text-white">CCB's</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-zinc-400 leading-relaxed">
                Este produto tem por finalidade captar recursos no varejo.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                A Securitizadora irá emitir uma CCB que será registrada em uma instituição financeira com o posterior endosso para o investidor.
              </p>
            </CardContent>
          </Card>

          {/* Alavancagem */}
          <Card className="bg-zinc-950 border-zinc-800 hover:border-primary/50 transition-all duration-300 group">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl text-white">Alavancagem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-zinc-400 leading-relaxed">
                Este produto tem como finalidade captar recursos no atacado.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                A disponibilidade é para operações com prazos de 2 anos com pagamento mensal de parcelas e encargos.
              </p>
            </CardContent>
          </Card>

          {/* Garantias */}
          <Card className="bg-zinc-950 border-zinc-800 hover:border-primary/50 transition-all duration-300 group">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl text-white">Garantias</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-zinc-400 leading-relaxed">
                Os produtos CCB e Alavancagem requerem uma conta escrow onde serão depositados títulos. A conta escrow será administrada pela Securitizar juntamente com a instituição financeira.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                O produto CCB requer garantias da ordem de 1:1 sendo admitidos apenas recebiveis performados.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                O produto Alavancagem a proporcionalidade será variável e negociada caso a caso bem como a composição.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
