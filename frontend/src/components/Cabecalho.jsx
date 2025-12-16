import React, { useState, useEffect } from 'react'
import logo from '../assets/musica.png' // ← Importação da logo

const Cabecalho = () => {
  const [menuAberto, setMenuAberto] = useState(false)
  const [scrollTop, setScrollTop] = useState(0)
  const [ativo, setAtivo] = useState('')

  // Detectar scroll e seção ativa
  useEffect(() => {
    const handleScroll = () => {
      setScrollTop(window.scrollY)
      
      // Determinar seção ativa - AGORA COM "AGENDAMENTO"
      const sections = ['hero', 'sobre', 'planos', 'faq', 'agendamento']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      
      if (current) setAtivo(current)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Verificar inicialmente
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Fechar menu ao redimensionar ou clicar fora
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuAberto(false)
      }
    }

    const handleClickOutside = (e) => {
      if (menuAberto && !e.target.closest('header') && !e.target.closest('.menu-toggle')) {
        setMenuAberto(false)
      }
    }

    window.addEventListener('resize', handleResize)
    document.addEventListener('click', handleClickOutside)
    
    return () => {
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('click', handleClickOutside)
    }
  }, [menuAberto])

  const abrirWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os serviços da Digital Hack Music', '_blank')
  }

  // Classes dinâmicas baseadas no scroll
  const headerClass = scrollTop > 50 
    ? "fixed top-0 left-0 right-0 z-50 bg-black/98 backdrop-blur-xl border-b border-purple-900/40 shadow-2xl shadow-black/50 transform-gpu"
    : "fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-lg border-b border-purple-900/30 transform-gpu"

  // Itens do menu - AGORA COM "AGENDAMENTO" EM VEZ DE "CONTATO"
  const menuItems = [
    { id: 'sobre', label: 'Sobre', icon: 'bx-info-circle' },
    { id: 'planos', label: 'Planos', icon: 'bx-rocket' },
    { id: 'faq', label: 'FAQ', icon: 'bx-help-circle' },
    { id: 'agendamento', label: 'Agendamento', icon: 'bx-calendar-check' }
  ]

  const scrollParaSecao = (id) => {
    const element = document.getElementById(id)
    if (element) {
      const headerHeight = 80
      const elementPosition = element.offsetTop - headerHeight
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
    setMenuAberto(false)
  }

  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo sem quadrado ao redor */}
          <div className="flex items-center space-x-2 sm:space-x-3 group cursor-pointer" onClick={() => scrollParaSecao('hero')}>
            <div className="relative">
              {/* Container da logo sem fundo, bordas ou sombras */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 transition-all duration-300 group-hover:scale-110">
                {/* Logo com tamanho aumentado e sem container */}
                <img 
                  src={logo} 
                  alt="Digital Hack Music Logo" 
                  className="w-full h-full object-contain" 
                />
              </div>
              {/* Ponto de notificação */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse border border-white"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Digital Hack Music
              </span>
              <span className="text-xs text-gray-400 hidden sm:block">Acelere sua carreira</span>
            </div>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollParaSecao(item.id)}
                className={`relative px-4 py-2.5 rounded-xl text-sm lg:text-base font-medium transition-all duration-300 group ${
                  ativo === item.id 
                    ? 'text-white bg-gradient-to-r from-purple-900/40 to-blue-900/40' 
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <i className={`bx ${item.icon} ${ativo === item.id ? 'text-purple-400' : 'text-gray-400 group-hover:text-purple-300'}`}></i>
                  <span>{item.label}</span>
                </div>
                {/* Indicador ativo */}
                {ativo === item.id && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                )}
              </button>
            ))}
            
            {/* Separador */}
            <div className="w-px h-6 bg-gray-700 mx-2"></div>
            
            {/* CTA WhatsApp - SEM BADGE VERMELHA */}
            <button
              onClick={abrirWhatsApp}
              className="relative bg-gradient-to-r from-green-600 to-emerald-500 text-white px-5 py-2.5 rounded-xl font-semibold hover:shadow-2xl hover:shadow-green-900/30 transition-all duration-300 hover:scale-105 active:scale-95 group overflow-hidden ml-2"
            >
              {/* Efeito de brilho */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              
              <div className="relative flex items-center space-x-2">
                <i className="bx bxl-whatsapp text-lg"></i>
                <span>Falar Agora</span>
                <i className="bx bx-chevron-right text-sm opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300"></i>
              </div>
              
              {/* BADGE VERMELHA REMOVIDA */}
            </button>
          </nav>

          {/* Botão Mobile Menu */}
          <button
            className="menu-toggle md:hidden relative w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-purple-500/50 transition-all duration-300 group"
            onClick={(e) => {
              e.stopPropagation()
              setMenuAberto(!menuAberto)
            }}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
          >
            <div className="relative w-6 h-6">
              <span className={`absolute h-0.5 w-6 bg-current transform transition-all duration-300 ${
                menuAberto ? 'rotate-45 top-3' : 'top-1'
              }`}></span>
              <span className={`absolute h-0.5 w-6 bg-current transform transition-all duration-300 ${
                menuAberto ? 'opacity-0' : 'top-3 opacity-100'
              }`}></span>
              <span className={`absolute h-0.5 w-6 bg-current transform transition-all duration-300 ${
                menuAberto ? '-rotate-45 top-3' : 'top-5'
              }`}></span>
            </div>
            
            {/* Indicador de menu aberto */}
            <div className={`absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full border-2 border-black transition-all duration-300 ${
              menuAberto ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
            }`}></div>
          </button>
        </div>

        {/* Menu Mobile Avançado */}
        <div className={`md:hidden transition-all duration-500 ease-out overflow-hidden ${
          menuAberto 
            ? 'max-h-[500px] opacity-100 translate-y-0' 
            : 'max-h-0 opacity-0 -translate-y-4'
        }`}>
          <div className="pt-4 pb-6 border-t border-gray-800/50 mt-2">
            <div className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollParaSecao(item.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl text-lg font-medium transition-all duration-300 ${
                    ativo === item.id
                      ? 'bg-gradient-to-r from-purple-900/30 to-blue-900/30 text-white border border-purple-500/30'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      ativo === item.id
                        ? 'bg-gradient-to-r from-purple-600 to-blue-500'
                        : 'bg-gray-800 group-hover:bg-purple-900/30'
                    }`}>
                      <i className={`bx ${item.icon} text-xl ${ativo === item.id ? 'text-white' : 'text-gray-400'}`}></i>
                    </div>
                    <span>{item.label}</span>
                  </div>
                  <i className="bx bx-chevron-right text-xl text-gray-500"></i>
                </button>
              ))}
              
              {/* WhatsApp Mobile - MANTIDO IGUAL */}
              <button
                onClick={() => {
                  abrirWhatsApp()
                  setMenuAberto(false)
                }}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white p-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-green-900/30 transition-all duration-300 transform active:scale-95 flex items-center justify-center space-x-3 mt-4"
              >
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <i className="bx bxl-whatsapp text-2xl"></i>
                </div>
                <span>Falar no WhatsApp</span>
                <i className="bx bx-chevron-right text-xl"></i>
              </button>
              
              {/* Informações de contato atualizadas */}
              <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-800 mt-4">
                <div className="text-sm text-gray-400 space-y-2">
                  <div className="flex items-center">
                    <i className="bx bx-time mr-3"></i>
                    <span>Segunda a Sexta • 9h às 18h</span>
                  </div>
                  <div className="flex items-center">
                    <i className="bx bx-check-circle mr-3"></i>
                    <span>Resposta em até 5 minutos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Cabecalho