import React, { useState } from 'react'

const AgendamentoAnalise = () => {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [tipoCarreira, setTipoCarreira] = useState('artista')
  const [enviado, setEnviado] = useState(false)
  const [carregando, setCarregando] = useState(false)

  const abrirWhatsApp = () => {
    const mensagem = `Olá Digital Hack Music! Gostaria de agendar minha análise de carreira.
    
Nome: ${nome}
WhatsApp: ${whatsapp}
Tipo: ${tipoCarreira === 'artista' ? 'Artista/Produtor' : 'Banda/Grupo'}

Vamos conversar?`
    
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`, '_blank')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!nome || !whatsapp) {
      alert('Por favor, preencha seu nome e WhatsApp')
      return
    }
    
    setCarregando(true)
    
    // Simulação de envio
    setTimeout(() => {
      setEnviado(true)
      setCarregando(false)
      
      // Abrir WhatsApp após 1 segundo
      setTimeout(() => {
        abrirWhatsApp()
      }, 1000)
    }, 1500)
  }

  return (
    <section id="agendamento" className="py-20 px-4 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Efeitos de fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-purple-900/30">
              <i className="bx bx-calendar-check text-3xl text-white"></i>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Agendamento de Análise
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-4">
            Agende sua análise de carreira gratuita
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Preencha o formulário abaixo e nossa equipe entrará em contato para agendar uma análise completa da sua trajetória musical
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Formulário */}
          <div className="bg-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <i className="bx bx-edit-alt mr-3 text-purple-400"></i>
              Preencha seus dados
            </h3>
            
            {enviado ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="bx bx-check text-3xl text-white"></i>
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">Agendamento Confirmado!</h4>
                <p className="text-gray-300 mb-6">
                  Em instantes você será direcionado para o WhatsApp para finalizar o agendamento.
                </p>
                <div className="animate-pulse text-gray-400">
                  <i className="bx bx-loader-circle bx-spin text-2xl"></i>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">
                      <i className="bx bx-user mr-2"></i>
                      Seu Nome Completo
                    </label>
                    <input
                      type="text"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                      placeholder="Digite seu nome"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">
                      <i className="bx bx-envelope mr-2"></i>
                      E-mail (Opcional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">
                      <i className="bx bxl-whatsapp mr-2 text-green-400"></i>
                      WhatsApp (com DDD)
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                      placeholder="(11) 99999-9999"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">
                      <i className="bx bx-music mr-2"></i>
                      Tipo de Carreira
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setTipoCarreira('artista')}
                        className={`px-4 py-3 rounded-xl text-center transition-all ${tipoCarreira === 'artista' 
                          ? 'bg-gradient-to-r from-purple-600/30 to-blue-500/30 border-2 border-purple-500 text-white' 
                          : 'bg-gray-800/50 border border-gray-700 text-gray-400 hover:border-purple-500/50'}`}
                      >
                        <i className="bx bx-user text-xl mb-2"></i>
                        <div className="font-semibold">Artista Solo</div>
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => setTipoCarreira('banda')}
                        className={`px-4 py-3 rounded-xl text-center transition-all ${tipoCarreira === 'banda' 
                          ? 'bg-gradient-to-r from-purple-600/30 to-blue-500/30 border-2 border-purple-500 text-white' 
                          : 'bg-gray-800/50 border border-gray-700 text-gray-400 hover:border-purple-500/50'}`}
                      >
                        <i className="bx bx-group text-xl mb-2"></i>
                        <div className="font-semibold">Banda/Grupo</div>
                      </button>
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={carregando}
                    className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all ${carregando 
                      ? 'bg-gradient-to-r from-purple-700 to-blue-600 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-purple-600 to-blue-500 hover:shadow-2xl hover:shadow-purple-900/30 hover:scale-[1.02] active:scale-95'}`}
                  >
                    {carregando ? (
                      <div className="flex items-center justify-center">
                        <i className="bx bx-loader-circle bx-spin text-xl mr-3"></i>
                        Processando...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <i className="bx bxl-whatsapp text-2xl mr-3"></i>
                        AGENDAR ANÁLISE GRATUITA
                      </div>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Benefícios */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30">
              <h3 className="text-2xl font-bold text-white mb-6">
                <i className="bx bx-star mr-3"></i>
                O que você recebe na análise
              </h3>
              
              <div className="space-y-4">
                {[
                  { icon: 'bx-analyse', text: 'Diagnóstico completo da sua carreira', color: 'text-purple-400' },
                  { icon: 'bx-target-lock', text: 'Plano de ação personalizado', color: 'text-blue-400' },
                  { icon: 'bx-trending-up', text: 'Estratégias de crescimento', color: 'text-green-400' },
                  { icon: 'bx-chart', text: 'Análise de mercado e concorrência', color: 'text-pink-400' },
                  { icon: 'bx-time-five', text: '30-40 minutos de conversa', color: 'text-yellow-400' },
                  { icon: 'bx-dollar-circle', text: '100% gratuito e sem compromisso', color: 'text-emerald-400' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 ${item.color}`}>
                      <i className={`bx ${item.icon} text-lg`}></i>
                    </div>
                    <span className="text-gray-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Botão WhatsApp direto */}
            <div className="text-center">
              <button
                onClick={abrirWhatsApp}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-green-900/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
              >
                <div className="flex items-center justify-center space-x-3">
                  <i className="bx bxl-whatsapp text-2xl"></i>
                  <span>FALAR DIRETAMENTE NO WHATSAPP</span>
                  <i className="bx bx-chevron-right text-xl opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all"></i>
                </div>
                <p className="text-sm text-green-100/80 mt-2">
                  Respondemos em até 5 minutos
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Informações */}
        <div className="mt-12 pt-8 border-t border-gray-800/50">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: 'bx-time', title: 'Agendamento Flexível', desc: 'Escolha o melhor horário' },
              { icon: 'bx-check-shield', title: 'Sem Compromisso', desc: 'Análise 100% gratuita' },
              { icon: 'bx-headphone', title: 'Especialistas', desc: 'Equipe com experiência' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 bg-gradient-to-r from-purple-600/20 to-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className={`bx ${item.icon} text-2xl text-purple-400`}></i>
                </div>
                <div className="text-white font-bold">{item.title}</div>
                <div className="text-gray-400 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AgendamentoAnalise