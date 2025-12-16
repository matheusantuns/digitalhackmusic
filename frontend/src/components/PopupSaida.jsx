import React, { useState, useEffect } from 'react'

const PopupSaida = () => {
  const [showPopup, setShowPopup] = useState(false)
  const [mouseLeaving, setMouseLeaving] = useState(false)
  const [hasClosed, setHasClosed] = useState(false)

  useEffect(() => {
    // Verifica se já fechou o popup antes (localStorage)
    const popupClosed = localStorage.getItem('digitalhack_popup_closed')
    if (popupClosed) {
      const closedTime = parseInt(popupClosed)
      const now = Date.now()
      // Mostra novamente após 24 horas
      if (now - closedTime < 24 * 60 * 60 * 1000) {
        return
      }
    }

    // Detecta quando o mouse está saindo da página
    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 && !hasClosed) {
        setMouseLeaving(true)
        setTimeout(() => {
          if (mouseLeaving && !hasClosed) {
            setShowPopup(true)
          }
        }, 500)
      }
    }

    // Detecta tentativa de fechar a aba/voltar
    const handleBeforeUnload = (e) => {
      if (!hasClosed) {
        e.preventDefault()
        e.returnValue = ''
        setShowPopup(true)
        return ''
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [hasClosed, mouseLeaving])

  const fecharPopup = () => {
    setShowPopup(false)
    setHasClosed(true)
    localStorage.setItem('digitalhack_popup_closed', Date.now().toString())
  }

  const abrirWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=ESTOU INTERESSADO! Vi o popup e quero acelerar minha carreira AGORA!', '_blank')
    fecharPopup()
  }

  if (!showPopup) return null

  return (
    <>
      {/* Overlay escuro */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] animate__animated animate__fadeIn"
        onClick={fecharPopup}
      ></div>

      {/* Popup */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-8 md:p-12">
        <div 
          className="relative w-full max-w-md bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 md:p-12 border-2 border-purple-500/30 shadow-2xl shadow-purple-900/50"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Botão fechar */}
          <button
            onClick={fecharPopup}
            className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl z-10"
            aria-label="Fechar"
          >
            <i className="bx bx-x"></i>
          </button>

          {/* Conteúdo do Popup */}
          <div className="text-center">
            {/* Ícone */}
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-red-600 to-pink-500 rounded-full flex items-center justify-center relative">
              <i className="bx bx-alarm-exclamation text-4xl text-white"></i>
              {/* Efeito pulsante */}
              <div className="absolute inset-0 rounded-full border-4 border-red-500/30 animate-ping"></div>
            </div>

            {/* Título */}
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              <span className="block">ESPERE!</span>
              <span className="gradient-text">Não Saia Ainda</span>
            </h3>

            {/* Mensagem */}
            <div className="space-y-4 mb-8">
              <p className="text-gray-300 text-xl">
                Você está prestes a perder a oportunidade de transformar sua carreira musical.
              </p>
              
              <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-xl p-4 border border-purple-500/20">
                <div className="flex items-center justify-center space-x-4">
                  <i className="bx bx-time text-2xl text-yellow-400"></i>
                  <span className="text-white font-semibold text-xl">
                    Oferta especial por tempo limitado!
                  </span>
                </div>
              </div>

              <ul className="text-left space-y-3 text-gray-300">
                <li className="flex items-start">
                  <i className="bx bx-check text-green-500 text-xl mr-3 mt-1"></i>
                  <span>Análise GRATUITA da sua carreira</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-green-500 text-xl mr-3 mt-1"></i>
                  <span>Estratégia personalizada em 24h</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-green-500 text-xl mr-3 mt-1"></i>
                  <span>Primeiros 10 artistas com condições especiais</span>
                </li>
              </ul>
            </div>

            {/* CTA Principal */}
            <button
              onClick={abrirWhatsApp}
              className="w-full bg-gradient-to-r from-red-600 to-pink-500 text-white py-4 rounded-xl text-2xl font-bold hover-lift transition-all duration-300 shadow-2xl shadow-red-900/50 mb-4 flex items-center justify-center animate-pulse"
            >
              <i className="bx bxl-whatsapp text-3xl mr-3"></i>
              QUERO MINHA VAGA AGORA!
            </button>

            {/* CTA Secundário */}
            <button
              onClick={fecharPopup}
              className="w-full bg-gray-800 hover:bg-gray-700 text-gray-300 py-3 rounded-xl text-lg transition-all duration-300"
            >
              Não, prefiro continuar tentando sozinho
            </button>

            {/* Contador (opcional) */}
            <div className="mt-8 pt-8 border-t border-gray-700">
              <div className="flex items-center justify-center space-x-2 text-gray-400 text-sm">
                <i className="bx bx-group"></i>
                <span>8 artistas já garantiram suas vagas hoje</span>
              </div>
            </div>
          </div>

          {/* Efeito de brilho nas bordas */}
          <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-red-600/20 via-purple-600/20 to-blue-600/20 pointer-events-none"></div>
        </div>
      </div>
    </>
  )
}

export default PopupSaida