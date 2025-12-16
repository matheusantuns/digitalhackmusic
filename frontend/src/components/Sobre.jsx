import React from 'react'

const Sobre = () => {
  // Função para abrir WhatsApp
  const abrirWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Gostaria de entender melhor como a Digital Hack Music pode acelerar minha carreira', '_blank')
  }

  return (
    <section id="sobre" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900/50 to-black/50">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 px-2">
            Como a <span className="gradient-text">Digital Hack Music</span>
            <span className="block sm:inline"> Acelera sua Carreira</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto px-2 sm:px-4">
            Somos especialistas em transformar talento musical em sucesso digital através 
            de estratégias inteligentes e resultados comprovados.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-14 md:mb-16">
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-purple-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6">
              <i className="bx bx-line-chart text-2xl sm:text-3xl text-white"></i>
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">Tráfego Pago Direcionado</h3>
            <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
              Anúncios inteligentes nas principais plataformas para levar sua música 
              exatamente para seu público-alvo. Maximizamos cada investimento.
            </p>
            <div className="flex items-center text-purple-400 text-sm sm:text-base">
              <i className="bx bx-check-circle mr-2"></i>
              <span>Resultados mensuráveis</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-blue-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6">
              <i className="bx bx-bullseye text-2xl sm:text-3xl text-white"></i>
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">Branding Artístico</h3>
            <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
              Desenvolvemos sua identidade visual única e storytelling que conecta 
              emocionalmente com seus fãs. Sua marca, sua história.
            </p>
            <div className="flex items-center text-blue-400 text-sm sm:text-base">
              <i className="bx bx-check-circle mr-2"></i>
              <span>Identidade única</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-pink-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-pink-600 to-rose-500 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6">
              <i className="bx bx-rocket text-2xl sm:text-3xl text-white"></i>
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">Gestão de Carreira</h3>
            <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
              Planejamento estratégico completo: lançamentos, turnês, parcerias e 
              monetização. Crescimento sustentável e planejado.
            </p>
            <div className="flex items-center text-pink-400 text-sm sm:text-base">
              <i className="bx bx-check-circle mr-2"></i>
              <span>Crescimento planejado</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 border border-purple-500/20 text-center">
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 px-2">
            Pronto para Transformar sua Carreira?
          </h3>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto px-2 sm:px-4">
            Não espere mais. Converse com nossos especialistas e descubra como podemos 
            levar sua música para o próximo nível.
          </p>
          <button
            onClick={abrirWhatsApp}
            className="bg-gradient-to-r from-purple-600 to-blue-500 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full text-base sm:text-lg md:text-xl font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl sm:shadow-2xl shadow-purple-900/50 inline-flex items-center justify-center"
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <i className="bx bx-conversation text-xl sm:text-2xl mr-2 sm:mr-3"></i>
            <span className="whitespace-nowrap">Falar com um Especialista Agora</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Sobre