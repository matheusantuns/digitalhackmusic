import React from 'react'
import musicaImg from '../assets/musica.jpg'
import equipeImg from '../assets/equipe.jpg'

const Hero = () => {
  const abrirWhatsApp = (mensagem) => {
    const texto = mensagem || 'Olá! Gostaria de acelerar minha carreira musical com a Digital Hack Music'
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(texto)}`, '_blank')
  }

  return (
    <section className="pt-20 sm:pt-24 md:pt-28 lg:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* APENAS A IMAGEM DE FUNDO ADICIONADA AQUI */}
      <div className="absolute inset-0 z-0">
        <img 
          src={equipeImg} 
          alt="Equipe Digital Hack Music" 
          className="w-full h-full object-cover"
        />
        {/* Overlay escuro para contraste */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Background Elements (mantido igual) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
              <span className="block">Acelere sua</span>
              <span className="gradient-text">Carreira Musical</span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 md:mb-8 font-montserrat leading-tight sm:leading-normal">
              Marketing Digital + Tráfego Pago para 
              <span className="font-bold text-purple-400"> Artistas que Querem Brilhar</span>
            </p>
            
            <p className="text-gray-400 mb-8 md:mb-10 text-base sm:text-lg md:text-xl max-w-2xl mx-auto md:mx-0">
              Transforme sua música em sucesso. Nós criamos estratégias digitais 
              personalizadas para cantores, músicos, DJs e produtores que desejam 
              alcançar novos patamares em suas carreiras.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <button
                onClick={() => abrirWhatsApp('Olá! Quero falar no WhatsApp sobre acelerar minha carreira musical')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl sm:shadow-2xl shadow-purple-900/50 flex items-center justify-center"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <i className="bx bxl-whatsapp text-xl sm:text-2xl mr-2 sm:mr-3"></i>
                <span className="whitespace-nowrap">Falar no WhatsApp Agora</span>
              </button>
              
              <button
                onClick={() => abrirWhatsApp('Olá! Gostaria de solicitar um orçamento para acelerar minha carreira musical')}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-blue-500/50 flex items-center justify-center"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <i className="bx bx-dollar-circle text-xl sm:text-2xl mr-2 sm:mr-3"></i>
                <span className="whitespace-nowrap">Solicitar Orçamento</span>
              </button>
            </div>

            {/* Stats */}
            <div className="mt-12 sm:mt-14 md:mt-16 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text">+100</div>
                <div className="text-gray-400 text-sm sm:text-base">Artistas Acelerados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text">+500M</div>
                <div className="text-gray-400 text-sm sm:text-base">Streams Gerados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text">24/7</div>
                <div className="text-gray-400 text-sm sm:text-base">Suporte Especializado</div>
              </div>
            </div>
          </div>

          {/* Quadrado com Imagem */}
          <div className="group mt-8 md:mt-0">
            <div className="relative w-full h-64 xs:h-72 sm:h-80 md:h-[400px] lg:h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden border-4 border-purple-500/30 shadow-xl sm:shadow-2xl shadow-purple-900/30">
              {/* Imagem com efeito de zoom */}
              <img 
                src={musicaImg} 
                alt="Carreira Musical transformada com Digital Hack Music" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay sutil apenas para realçar cores */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/10 via-transparent to-blue-900/10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero