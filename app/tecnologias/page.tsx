'use client'
import tecnologias from '@/app/data/tecnologias.json';
import ContadorPersonalizado from '@/components/contador/contador'

export default function page() {
  const imagem = tecnologias.tecnologias
  

  return (
    <div>
            {imagem.map((item, index) => (
                <div key={index}>
                    <h2>{item.title}</h2>
                    <img src={item.image} alt={item.title} />
                    <p>{item.description}</p>
                    <p>{item.rating}</p>
                    <ContadorPersonalizado title={item.title} />
                </div>
            ))}
        </div>
  )
}
