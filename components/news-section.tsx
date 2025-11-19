import { ExternalLink, Newspaper } from 'lucide-react'
import Link from "next/link"

export function NewsSection() {
  return (
    <section id="noticias" className="py-24 relative overflow-hidden">
      {/* Added minimalist background pattern */}
      <div className="absolute inset-0 bg-zinc-900/30 z-0" />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] z-0" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Notícias sobre a Securitizar</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>
          <Newspaper className="h-8 w-8 text-zinc-600 hidden md:block" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link 
            href="https://www.blocknews.com.br/criptoativos/securitizar-fido-bolsa-otc-nf-e-7comm-emitem-fracoes-de-tokens-financeiros-de-valores-baixos-para-pfs/" 
            target="_blank"
            className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(255,153,0,0.3)] flex flex-col"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10 pointer-events-none" />
            
            {/* Removed the image container div as requested */}
            
            <div className="p-8 relative z-20 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">BlockNews</span>
                  <span className="text-xs text-zinc-400">20 de novembro de 2023</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors leading-relaxed">
                  Securitizar, Fido, Bolsa OTC, NF e 7Comm emitem frações de tokens financeiros...
                </h3>
              </div>
              <div className="flex items-center text-sm text-zinc-400 mt-6 group-hover:text-white transition-colors pt-6 border-t border-white/5">
                Ler matéria completa <ExternalLink className="ml-2 h-4 w-4" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
