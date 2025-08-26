import React from 'react'

export default function About(){
  return (
    <section id="sobre" className="py-20 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl font-bold">Sobre a clínica</h2>
          <p className="mt-4 text-slate-600">
            Unimos acolhimento, biossegurança e tecnologia para oferecer tratamentos precisos e confortáveis.
            Nossa equipe é formada por especialistas em diferentes áreas para um cuidado integral.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <li className="card p-4">• Raio-X digital</li>
            <li className="card p-4">• Sala infantil</li>
            <li className="card p-4">• Sedação consciente</li>
            <li className="card p-4">• Acessibilidade</li>
          </ul>
        </div>
        <div className="order-1 md:order-2">
          <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-brand-50 to-white border border-slate-100 shadow-soft"/>
        </div>
      </div>
    </section>
  )
}
