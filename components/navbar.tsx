"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="relative w-48 h-12 transition-opacity hover:opacity-90">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-branco-urYrc6rvYm7k7QrqtbeSmSR0Nt7JI3.png"
            alt="Securitizar Logo"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("hero")} className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
            Início
          </button>
          <button onClick={() => scrollToSection("o-que-e")} className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
            O que é
          </button>
          <button onClick={() => scrollToSection("produtos")} className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
            Produtos
          </button>
          <button onClick={() => scrollToSection("quem-somos")} className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
            Quem somos
          </button>
          <button onClick={() => scrollToSection("noticias")} className="text-sm font-medium text-zinc-300 hover:text-primary transition-colors">
            Notícias
          </button>
          <Button 
            onClick={() => scrollToSection("contato")}
            className="bg-primary text-black hover:bg-primary/90 font-bold rounded-full px-6"
          >
            Fale Conosco
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-zinc-950 border-b border-white/10 p-4 md:hidden flex flex-col gap-4 shadow-2xl">
          <button onClick={() => scrollToSection("hero")} className="text-left py-2 text-zinc-300 hover:text-primary">
            Início
          </button>
          <button onClick={() => scrollToSection("o-que-e")} className="text-left py-2 text-zinc-300 hover:text-primary">
            O que é
          </button>
          <button onClick={() => scrollToSection("produtos")} className="text-left py-2 text-zinc-300 hover:text-primary">
            Produtos
          </button>
          <button onClick={() => scrollToSection("quem-somos")} className="text-left py-2 text-zinc-300 hover:text-primary">
            Quem somos
          </button>
          <button onClick={() => scrollToSection("noticias")} className="text-left py-2 text-zinc-300 hover:text-primary">
            Notícias
          </button>
          <Button 
            onClick={() => scrollToSection("contato")}
            className="bg-primary text-black hover:bg-primary/90 w-full font-bold"
          >
            Fale Conosco
          </Button>
        </div>
      )}
    </header>
  )
}
