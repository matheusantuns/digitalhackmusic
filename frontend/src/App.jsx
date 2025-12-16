import React from 'react'
import Cabecalho from './components/Cabecalho'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Planos from './components/Planos'
import FAQ from './components/FAQ'
import Contato from './components/AgendamentoAnalise'
import Rodape from './components/Rodape'
import WhatsAppFlutuante from './components/WhatsAppFlutuante'
import PopupSaida from './components/PopupSaida'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Cabecalho />
      <main>
        <Hero />
        <Sobre />
        <Planos />
        <FAQ />
        <Contato />
      </main>
      <Rodape />
      
      {/* Componentes adicionais */}
      <WhatsAppFlutuante />
      <PopupSaida />
    </div>
  )
}

export default App