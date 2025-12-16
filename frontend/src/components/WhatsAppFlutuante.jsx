import React, { useState } from 'react'

const WhatsAppFlutuante = () => {
  const [isOpen, setIsOpen] = useState(false)

  const abrirWhatsApp = (mensagem) => {
    const texto = mensagem || 'Olá! Gostaria de acelerar minha carreira musical com a Digital Hack Music'
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(texto)}`, '_blank')
    setIsOpen(false)
  }

  return (
    <>
      {/* Botão Principal Flutuante */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
        {/* Botão WhatsApp Principal */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 sm:p-4 md:p-5 rounded-full shadow-xl sm:shadow-2xl shadow-green-900/50 hover:shadow-green-900/70 transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce"
          aria-label="Abrir opções do WhatsApp"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <i className="bx bxl-whatsapp text-2xl sm:text-3xl md:text-4xl"></i>
        </button>

        {/* Menu de Opções (aparece quando aberto) */}
        {isOpen && (
          <div className="absolute bottom-16 sm:bottom-20 right-0 mb-3 sm:mb-4">
            <div className="bg-gray-900/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl sm:shadow-2xl border border-gray-700 min-w-[180px] sm:min-w-[200px] md:min-w-[220px]">
              <h3 className="text-white font-bold mb-2 sm:mb-3 text-center text-sm sm:text-base md:text-lg">Fale Conosco</h3>
              
              <div className="space-y-2 sm:space-y-3">
                <button
                  onClick={() => abrirWhatsApp('Olá! Quero falar sobre acelerar minha carreira musical')}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:opacity-90 active:scale-95 transition-all duration-300 flex items-center justify-center text-xs sm:text-sm md:text-base"
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                  <i className="bx bx-conversation mr-1 sm:mr-2"></i>
                  Falar Agora
                </button>
                
                <button
                  onClick={() => abrirWhatsApp('Olá! Gostaria de solicitar um orçamento')}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:opacity-90 active:scale-95 transition-all duration-300 flex items-center justify-center text-xs sm:text-sm md:text-base"
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                  <i className="bx bx-dollar-circle mr-1 sm:mr-2"></i>
                  Orçamento
                </button>
                
                <button
                  onClick={() => abrirWhatsApp('Olá! Tenho dúvidas sobre os serviços')}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:opacity-90 active:scale-95 transition-all duration-300 flex items-center justify-center text-xs sm:text-sm md:text-base"
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                  <i className="bx bx-help-circle mr-1 sm:mr-2"></i>
                  Dúvidas
                </button>
              </div>
            </div>
            
            {/* Seta para baixo */}
            <div className="absolute -bottom-1.5 sm:-bottom-2 right-3 sm:right-6 w-0 h-0 border-l-6 sm:border-l-8 border-r-6 sm:border-r-8 border-t-6 sm:border-t-8 border-l-transparent border-r-transparent border-t-gray-900"></div>
          </div>
        )}
      </div>

      {/* Overlay para fechar ao clicar fora (mobile) */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  )
}

export default WhatsAppFlutuante