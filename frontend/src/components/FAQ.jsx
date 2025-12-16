import React, { useState } from 'react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      pergunta: "Quanto tempo leva para ver resultados?",
      resposta: "Os primeiros resultados começam a aparecer em 15-30 dias, com crescimento significativo a partir do 2º mês. O tempo varia conforme o plano escolhido e engajamento do artista.",
      categoria: "Resultados"
    },
    {
      pergunta: "Preciso ter muitos seguidores para começar?",
      resposta: "Não! Trabalhamos com artistas desde o início da carreira. Nossa estratégia é justamente construir sua base de fãs do zero ou ampliar uma base existente.",
      categoria: "Início"
    },
    {
      pergunta: "Como funciona o pagamento?",
      resposta: "Trabalhamos com planos mensais personalizados. Aceitamos PIX, cartão de crédito (parcelado) e boleto. O investimento varia conforme a estratégia escolhida.",
      categoria: "Pagamento"
    },
    {
      pergunta: "Vocês trabalham com quais plataformas?",
      resposta: "Atuamos em todas as principais: Spotify, Deezer, YouTube, Instagram, TikTok, Apple Music e Amazon Music. Criamos estratégias integradas para maximizar sua presença digital.",
      categoria: "Plataformas"
    },
    {
      pergunta: "Oferecem garantia de resultados?",
      resposta: "Sim! Garantimos aumento significativo em suas métricas principais (streams, seguidores, engajamento) dentro do período contratado, seguindo nosso plano estratégico.",
      categoria: "Garantia"
    },
    {
      pergunta: "Preciso morar em alguma cidade específica?",
      resposta: "Não! Trabalhamos 100% online com artistas de todo Brasil e também do exterior. Todas as reuniões e acompanhamentos são feitos por videochamada.",
      categoria: "Localização"
    },
    {
      pergunta: "Como é o acompanhamento?",
      resposta: "Oferecemos relatórios semanais, reuniões quinzenais e suporte diário via WhatsApp. Você terá acesso direto à nossa equipe para tirar dúvidas e ajustar estratégias.",
      categoria: "Suporte"
    },
    {
      pergunta: "Trabalham com todos os gêneros musicais?",
      resposta: "Sim! Atendemos todos os gêneros: pop, rap, sertanejo, funk, rock, eletrônica, MPB e outros. Cada gênero requer estratégias específicas que nós dominamos.",
      categoria: "Gêneros"
    }
  ]

  const categorias = ["Todos", "Resultados", "Início", "Pagamento", "Plataformas", "Garantia", "Localização", "Suporte", "Gêneros"]
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos")

  const faqsFiltradas = categoriaAtiva === "Todos" 
    ? faqs 
    : faqs.filter(faq => faq.categoria === categoriaAtiva)

  const abrirWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Tenho uma dúvida sobre os serviços da Digital Hack Music', '_blank')
  }

  return (
    <section id="faq" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900/50 to-black/50">
      <div className="mx-auto max-w-4xl lg:max-w-5xl xl:max-w-6xl">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Perguntas <span className="gradient-text">Frequentes</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto px-2">
            Tire suas dúvidas sobre como aceleramos carreiras musicais
          </p>
        </div>

        {/* Filtro por Categoria */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 px-1">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              onClick={() => setCategoriaAtiva(categoria)}
              className={`px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 text-sm sm:text-base ${categoriaAtiva === categoria 
                ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              {categoria}
            </button>
          ))}
        </div>

        {/* Lista de FAQs */}
        <div className="space-y-3 sm:space-y-4 mb-10 sm:mb-12">
          {faqsFiltradas.map((faq, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl sm:rounded-2xl overflow-hidden border border-gray-700/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex justify-between items-center hover:bg-gray-800/30 transition-colors duration-300"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <div className="flex items-start flex-1 min-w-0">
                  <span className="inline-block w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-purple-600 to-blue-500 rounded-full flex items-center justify-center mr-3 sm:mr-4 mt-0.5 sm:mt-1 flex-shrink-0">
                    <i className="bx bx-question-mark text-white text-xs sm:text-sm"></i>
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-semibold text-white break-words pr-2">
                    {faq.pergunta}
                  </span>
                </div>
                <i className={`bx bx-chevron-down text-xl sm:text-2xl text-purple-400 transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`}></i>
              </button>
              
              {openIndex === index && (
                <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2 border-t border-gray-700/50">
                  <div className="flex">
                    <div className="w-5 sm:w-6 flex-shrink-0"></div>
                    <div className="ml-3 sm:ml-4 flex-1 min-w-0">
                      <div className="inline-block bg-gradient-to-r from-purple-900/30 to-blue-900/30 text-purple-300 text-xs sm:text-sm font-medium px-2 sm:px-3 py-1 rounded-full mb-2 sm:mb-3">
                        {faq.categoria}
                      </div>
                      <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed break-words">
                        {faq.resposta}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA após FAQ */}
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-purple-500/20 text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 bg-gradient-to-r from-green-600 to-emerald-500 rounded-full flex items-center justify-center">
            <i className="bx bx-conversation text-2xl sm:text-3xl text-white"></i>
          </div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
            Ainda tem dúvidas?
          </h3>
          <p className="text-gray-300 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2">
            Fale diretamente com nossa equipe no WhatsApp. Respondemos em minutos!
          </p>
          <button
            onClick={abrirWhatsApp}
            className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-green-900/30 inline-flex items-center justify-center"
            style={{ 
              WebkitTapHighlightColor: 'transparent',
              minHeight: '48px'
            }}
          >
            <i className="bx bxl-whatsapp text-xl sm:text-2xl mr-2 sm:mr-3"></i>
            <span className="whitespace-nowrap">Tirar Dúvidas no WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default FAQ