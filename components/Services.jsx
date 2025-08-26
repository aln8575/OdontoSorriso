import React from 'react'

const items = [
  { title: 'Limpeza & Profilaxia', desc: 'Prevenção, remoção de tártaro e polimento para manter a saúde bucal em dia.' },
  { title: 'Clareamento Dental', desc: 'Tratamentos seguros para um sorriso mais branco e natural.' },
  { title: 'Implantes', desc: 'Reposição de dentes perdidos com tecnologia e alta precisão.' },
  { title: 'Ortodontia', desc: 'Aparelhos convencionais e alinhadores para correção do sorriso.' },
  { title: 'Lentes de Contato', desc: 'Estética avançada para transformar forma e cor dos dentes.' },
  { title: 'Endodontia', desc: 'Tratamento de canal com conforto e rapidez.' },
]

export default function Services(){
  return (
    <section id="servicos" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Serviços</h2>
          <p className="mt-3 text-slate-600">Do preventivo à estética, um portfólio completo para você.</p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <article key={i} className="card p-6">
              <div className="w-12 h-12 rounded-xl bg-brand-100 grid place-items-center mb-4">
                <span aria-hidden>🦷</span>
              </div>
              <h3 className="font-semibold text-lg">{it.title}</h3>
              <p className="text-slate-600 mt-2">{it.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
