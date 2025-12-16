import React from 'react'

const Planos = () => {
  // Função para abrir WhatsApp com plano específico
  const abrirWhatsApp = (plano) => {
    const mensagem = `Olá! Tenho interesse no ${plano} da Digital Hack Music. Poderia me enviar mais informações?`
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`, '_blank')
  }

  return (
    <section id="planos" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-black/50">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Planos <span className="gradient-text">Estratégicos</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto px-2">
            Escolha o plano ideal para impulsionar sua carreira. 
            <span className="text-purple-400 font-semibold"> Sem preços fixos - orçamento personalizado!</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* Plano 1: Tráfego Essencial */}
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border-2 border-blue-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <i className="bx bx-rocket text-xl sm:text-2xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold">Tráfego Essencial</h3>
                  <div className="text-blue-400 font-semibold text-sm sm:text-base">Plano Mais Acessível</div>
                </div>
              </div>
              
              <div className="mb-6 sm:mb-8">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 gradient-text">Personalizado</div>
                <div className="text-gray-400 text-sm sm:text-base">Investimento sob medida para seu projeto</div>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 md:mb-10">
                <li className="flex items-start">
                  <i className="bx bx-check text-green-500 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Suporte estratégico parcial</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-green-500 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Gestão de campanhas básicas</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-green-500 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Relatórios mensais de performance</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-green-500 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Otimização para streaming</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-green-500 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Ideal para artistas iniciantes</span>
                </li>
              </ul>

              <button
                onClick={() => abrirWhatsApp('Plano Tráfego Essencial')}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl text-base sm:text-lg font-bold hover:scale-105 active:scale-95 transition-all duration-300"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <i className="bx bxl-whatsapp mr-1 sm:mr-2"></i>
                Solicitar Orçamento Personalizado
              </button>
            </div>
          </div>

          {/* Plano 2: Pró Tráfego */}
          <div className="bg-gradient-to-b from-purple-900/20 to-gray-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border-2 border-purple-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full -mr-20 -mt-20"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gradient-to-r from-purple-600 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <i className="bx bx-crown text-xl sm:text-2xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold">Pró Tráfego</h3>
                  <div className="text-purple-400 font-semibold text-sm sm:text-base">Plano Premium</div>
                </div>
              </div>
              
              <div className="mb-6 sm:mb-8">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 gradient-text">Premium</div>
                <div className="text-gray-400 text-sm sm:text-base">Investimento premium com resultados excepcionais</div>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 md:mb-10">
                <li className="flex items-start">
                  <i className="bx bx-check text-purple-400 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base font-semibold">100% da equipe focada no artista</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-purple-400 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Suporte total e dedicado 24/7</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-purple-400 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Estratégias avançadas de crescimento</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-purple-400 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Gestão de carreira completa</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-purple-400 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Parcerias e network exclusivo</span>
                </li>
                <li className="flex items-start">
                  <i className="bx bx-check text-purple-400 text-lg sm:text-xl mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base">Relatórios semanais detalhados</span>
                </li>
              </ul>

              <button
                onClick={() => abrirWhatsApp('Plano Pró Tráfego')}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl text-base sm:text-lg font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-purple-900/30"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <i className="bx bxl-whatsapp mr-1 sm:mr-2"></i>
                Falar com Consultor Premium
              </button>
            </div>
          </div>
        </div>

        {/* Nota Importante */}
        <div className="mt-8 sm:mt-10 md:mt-12 text-center px-2">
          <div className="inline-flex items-center bg-gray-800/50 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 border border-gray-700 max-w-2xl">
            <i className="bx bx-info-circle text-blue-400 text-lg sm:text-xl mr-2 sm:mr-3 flex-shrink-0"></i>
            <span className="text-gray-300 text-sm sm:text-base">
              <span className="font-semibold">Importante:</span> Todos os planos são personalizados. 
              Entre em contato para receber uma proposta sob medida.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Planos