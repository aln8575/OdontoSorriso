import React from 'react'

export default function Hero({ onBook }){
  return (
    <section id="inicio" className="pt-28 bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-brand-700 font-medium mb-2">Clínica Odontológica</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight h1-gradient">
            Seu sorriso no centro do cuidado
          </h1>
          <p className="mt-4 text-slate-600">
            Tecnologia, conforto e atendimento humanizado para transformar sua experiência no dentista.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={onBook} className="rounded-xl bg-brand-600 text-white px-5 py-3 hover:bg-brand-700 shadow-soft">
              Agendar avaliação
            </button>
            <a href="#servicos" className="rounded-xl border border-slate-300 px-5 py-3 hover:border-brand-600">
              Ver serviços
            </a>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-slate-600">
            <div>• Atendimento particular e convênios</div>
            <div>• Emergências odontológicas</div>
            <div>• Estética e Implantes</div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-white to-brand-100 border border-slate-100 shadow-soft"/>
          <div className="absolute -bottom-6 -left-6 bg-white border border-slate-200 rounded-2xl p-4 w-60 shadow-soft">
            <p className="font-semibold">Sorriso em foco</p>
            <p className="text-sm text-slate-600">Cuidamos da sua saúde bucal com precisão.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
