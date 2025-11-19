import { Button } from "@/components/ui/button"
import { Mail, MessageSquare, MessageCircle } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="contato" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Quero mais informações sobre a <span className="text-primary">SECURITIZAR</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Entre em contato com nossa equipe.
            </p>
          </div>

          {/* Removed the form and kept only the contact information, centered and styled */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 min-w-[250px] hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <div className="text-sm text-zinc-400 mb-1">Email</div>
                <a href="mailto:contato@securitizar.com.br" className="text-white font-medium hover:text-primary transition-colors">
                  contato@securitizar.com.br
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 min-w-[250px] hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <div className="text-sm text-zinc-400 mb-1">Atendimento</div>
                <div className="text-white font-medium">
                  Personalizado
                </div>
              </div>
              <Button 
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full gap-2 mt-2"
                asChild
              >
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
