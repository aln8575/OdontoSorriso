import React from 'react'

const items = [
  { name: 'Mariana', text: 'Melhor experiência no dentista! Atendimento humano e resultado incrível.' },
  { name: 'Rafael', text: 'Clareamento perfeito e sem sensibilidade. Recomendo muito.' },
  { name: 'Patrícia', text: 'Equipe acolhedora e muito profissional. Voltarei sempre!' },
]

export default function Testimonials(){
  return (
    <section id="depoimentos" className="py-20 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Depoimentos</h2>
          <p className="mt-3 text-slate-600">Quem já sorriu com a gente.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <blockquote key={i} className="card p-6">
              <p className="text-slate-700">“{it.text}”</p>
              <footer className="mt-4 text-sm text-slate-500">— {it.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
