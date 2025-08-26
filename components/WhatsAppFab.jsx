import React from 'react'

export default function WhatsAppFab({ phone = '+5585999999999' }){
  const href = `https://wa.me/${phone.replace(/\D/g,'')}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 rounded-full shadow-soft p-4 bg-green-500 text-white"
      aria-label="Fale no WhatsApp"
    >
      💬
    </a>
  )
}
