import { ArrowRight, ShieldCheck, TrendingUp, Users } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Plataforma de Captação
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-white">
              Nossa plataforma é especializada em <span className="text-gradient-primary">captar recursos</span> para securitizadoras!
            </h1>
            
            {/* Added mobile-only chart visualization below the main heading as requested */}
            <div className="block lg:hidden w-full max-w-[320px] mx-auto my-8">
              <div className="glass-card rounded-2xl p-6 border-l-4 border-l-primary relative overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-50" />
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="space-y-1">
                      <div className="h-1.5 w-20 bg-zinc-700 rounded" />
                      <div className="h-1.5 w-12 bg-zinc-800 rounded" />
                    </div>
                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-24 bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-lg w-full flex items-end p-3 gap-1.5">
                      <div className="w-1/5 h-[40%] bg-zinc-700 rounded-t" />
                      <div className="w-1/5 h-[60%] bg-zinc-600 rounded-t" />
                      <div className="w-1/5 h-[50%] bg-zinc-700 rounded-t" />
                      <div className="w-1/5 h-[80%] bg-zinc-600 rounded-t" />
                      <div className="w-1/5 h-[100%] bg-primary rounded-t shadow-[0_0_10px_rgba(255,153,0,0.5)]" />
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <div className="text-xs text-zinc-400">Rendimento Acumulado</div>
                      <div className="text-lg font-bold text-white">+127%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
              Através de nosso sistema, oferecemos aos investidores acesso a diversas oportunidades de investimento em securitizações. Eles podem analisar cuidadosamente as informações disponibilizadas pelas securitizadoras e tomar decisões de investimento personalizadas, levando em consideração seus próprios critérios.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-black hover:bg-primary/90 font-bold text-base h-12 px-8 rounded-full shadow-[0_0_20px_-5px_rgba(255,153,0,0.5)]"
                asChild
              >
                <a href="#contato">
                  Começar Agora <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/10 bg-white/5 text-white hover:bg-white/10 h-12 px-8 rounded-full backdrop-blur-sm"
                asChild
              >
                <a href="#o-que-e">
                  Saiba Mais
                </a>
              </Button>
            </div>

            <div className="pt-8 border-t border-white/10">
              <p className="text-zinc-500 mb-4 text-sm">Estamos aqui para facilitar e agilizar o processo de investimento em securitizações, proporcionando uma experiência transparente e eficiente e segura.</p>
              <div className="flex gap-6 text-zinc-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Segurança</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Eficiência</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Transparência</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            {/* Abstract 3D Representation */}
            <div className="relative w-full aspect-square max-w-[600px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl animate-pulse" />
              <div className="relative z-10 glass-card rounded-2xl p-8 border-l-4 border-l-primary transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex justify-between items-start mb-8">
                  <div className="space-y-1">
                    <div className="h-2 w-24 bg-zinc-700 rounded" />
                    <div className="h-2 w-16 bg-zinc-800 rounded" />
                  </div>
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-32 bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-lg w-full flex items-end p-4 gap-2">
                    <div className="w-1/5 h-[40%] bg-zinc-700 rounded-t" />
                    <div className="w-1/5 h-[60%] bg-zinc-600 rounded-t" />
                    <div className="w-1/5 h-[50%] bg-zinc-700 rounded-t" />
                    <div className="w-1/5 h-[80%] bg-zinc-600 rounded-t" />
                    <div className="w-1/5 h-[100%] bg-primary rounded-t shadow-[0_0_15px_rgba(255,153,0,0.5)]" />
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <div className="text-sm text-zinc-400">Rendimento Acumulado</div>
                    <div className="text-xl font-bold text-white">+127%</div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-10 -right-10 glass-card p-4 rounded-xl animate-[float_4s_ease-in-out_infinite] delay-1000">
                <ShieldCheck className="h-8 w-8 text-primary mb-2" />
                <div className="text-xs text-zinc-400">Proteção de Ativos</div>
              </div>
              
              <div className="absolute -bottom-5 -left-5 glass-card p-4 rounded-xl animate-[float_5s_ease-in-out_infinite]">
                <Users className="h-8 w-8 text-primary mb-2" />
                <div className="text-xs text-zinc-400">Investidores Verificados</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
