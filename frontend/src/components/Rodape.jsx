import React from 'react'
import logo from '../assets/logo.png' // ← Importação da logo

const Rodape = () => {
  const abrirWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá Digital Hack Music! Gostaria de mais informações.', '_blank')
  }

  const anoAtual = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-gray-800 py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-10 md:mb-12">
          {/* Logo e Slogan - AGORA COM LOGO */}
          <div className="xs:col-span-2 md:col-span-1">
            <div className="flex items-center mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mr-3 flex-shrink-0">
                {/* Logo no lugar do ícone de música */}
                <img 
                  src={logo} 
                  alt="Digital Hack Music Logo" 
                  className="w-full h-full object-contain" 
                />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold gradient-text">Digital Hack Music</div>
                <div className="text-xs sm:text-sm text-gray-400">Acelere sua carreira</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm sm:text-base">
              Especialistas em marketing digital para artistas musicais. 
              Transformamos talento em sucesso.
            </p>
          </div>

          {/* Links Rápidos - ATUALIZADO PARA AGENDAMENTO */}
          <div>
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Links Rápidos</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="#sobre" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm sm:text-base">
                  Sobre a Empresa
                </a>
              </li>
              <li>
                <a href="#planos" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm sm:text-base">
                  Nossos Planos
                </a>
              </li>
              <li>
                <a href="#agendamento" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm sm:text-base">
                  Agendamento
                </a>
              </li>
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Serviços</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li className="text-gray-400 text-sm sm:text-base">
                <i className="bx bx-check text-purple-500 mr-2"></i>
                Tráfego Pago
              </li>
              <li className="text-gray-400 text-sm sm:text-base">
                <i className="bx bx-check text-purple-500 mr-2"></i>
                Marketing Digital
              </li>
              <li className="text-gray-400 text-sm sm:text-base">
                <i className="bx bx-check text-purple-500 mr-2"></i>
                Gestão de Carreira
              </li>
              <li className="text-gray-400 text-sm sm:text-base">
                <i className="bx bx-check text-purple-500 mr-2"></i>
                Branding Artístico
              </li>
            </ul>
          </div>

          {/* WhatsApp CTA */}
          <div className="xs:col-span-2 md:col-span-1">
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Vamos Conversar?</h4>
            <button
              onClick={abrirWhatsApp}
              className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold hover:scale-105 active:scale-95 transition-all duration-300 w-full mb-3 sm:mb-4 flex items-center justify-center"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <i className="bx bxl-whatsapp text-lg sm:text-xl mr-2"></i>
              <span className="whitespace-nowrap">WhatsApp Direto</span>
            </button>
            <p className="text-gray-400 text-xs sm:text-sm text-center">
              Atendimento rápido e personalizado
            </p>
          </div>
        </div>

        {/* Copyright e Redes Sociais */}
        <div className="pt-6 sm:pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-400 text-sm text-center md:text-left order-2 md:order-1">
            © {anoAtual} Digital Hack Music. Todos os direitos reservados.
          </div>
          
          <div className="flex space-x-3 sm:space-x-4 order-1 md:order-2">
            <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors duration-300 hover:scale-110 active:scale-95" style={{ WebkitTapHighlightColor: 'transparent' }}>
              <i className="bx bxl-instagram text-lg sm:text-xl"></i>
            </a>
            <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 hover:scale-110 active:scale-95" style={{ WebkitTapHighlightColor: 'transparent' }}>
              <i className="bx bxl-facebook text-lg sm:text-xl"></i>
            </a>
            <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors duration-300 hover:scale-110 active:scale-95" style={{ WebkitTapHighlightColor: 'transparent' }}>
              <i className="bx bxl-twitter text-lg sm:text-xl"></i>
            </a>
            <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors duration-300 hover:scale-110 active:scale-95" style={{ WebkitTapHighlightColor: 'transparent' }}>
              <i className="bx bxl-youtube text-lg sm:text-xl"></i>
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 sm:mt-8 text-center text-gray-500 text-xs sm:text-sm px-2">
          <p>
            *Resultados podem variar de acordo com cada caso. Entre em contato para uma análise personalizada.
          </p>
          <p className="mt-1 sm:mt-2">
            <i className="bx bx-shield-alt mr-1"></i>
            Empresa especializada em marketing digital para artistas musicais.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Rodape