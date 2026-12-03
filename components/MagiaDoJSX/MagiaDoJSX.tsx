import React from 'react'

export default function MagiaDoJSX() {
    const magia= <strong>HTML dentro de JavaScript</strong>
    const tecnologia="reack e Next.js"
  return (
    <div >
        <p>Este é o meu componente MagiaDoJSX</p>
        <p>Um componente é uma funçâo que retorna JSX {magia}</p>
        <p>Os componentes são usados em {tecnologia}</p>
      
    </div>
  )
}
