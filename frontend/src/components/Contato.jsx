import React from 'react'

const Contato = () => {
  const abrirWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá Digital Hack Music! Gostaria de conversar sobre minha carreira musical.', '_blank')
  }

  return (
    <section id="contato" className="py-20 px-4 bg-black/50">
      <div className="container mx-auto max-w-3xl text-center">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Vamos Conversar?</span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-10">
            Clique no botão abaixo e converse diretamente com nossa equipe no WhatsApp
          </p>
        </div>

        {/* Botão Principal - IDÊNTICO AOS OUTROS BOTÕES DO SITE */}
        <div className="mb-12">
          <button
            onClick={abrirWhatsApp}
            className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-10 py-6 rounded-full text-2xl font-bold hover-lift transition-all duration-300 shadow-2xl shadow-green-900/50 flex items-center justify-center mx-auto animate-pulse"
          >
            <i className="bx bxl-whatsapp text-3xl mr-4"></i>
            FALAR NO WHATSAPP AGORA
          </button>
        </div>

        {/* Informações - ESTILO SIMPLES */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="bx bx-time text-xl text-green-400"></i>
              </div>
              <div className="text-white font-semibold">Atendimento rápido</div>
              <div className="text-gray-400 text-sm">Resposta em minutos</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="bx bx-file text-xl text-blue-400"></i>
              </div>
              <div className="text-white font-semibold">Orçamento personalizado</div>
              <div className="text-gray-400 text-sm">Proposta sob medida</div>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="bx bx-check-circle text-xl text-purple-400"></i>
              </div>
              <div className="text-white font-semibold">Sem compromisso</div>
              <div className="text-gray-400 text-sm">Conversa gratuita</div>
            </div>
          </div>
          
          <p className="text-gray-400 text-sm">
            <i className="bx bx-info-circle mr-2"></i>
            Clique no botão verde acima para iniciar uma conversa direta no WhatsApp
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contato