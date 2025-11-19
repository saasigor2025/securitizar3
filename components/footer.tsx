import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative w-32 h-8 opacity-50 hover:opacity-100 transition-opacity">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-branco-urYrc6rvYm7k7QrqtbeSmSR0Nt7JI3.png"
              alt="Securitizar Logo"
              fill
              className="object-contain object-left"
            />
          </div>
          
          <div className="text-zinc-500 text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Securitizar. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
