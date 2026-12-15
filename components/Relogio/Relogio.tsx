
'use client'

import { useState, useEffect } from 'react'

export default function Relogio() {
    const [hora, setHora] = useState('')

    useEffect(() => {
        const intervalo = setInterval(() => {
            setHora(new Date().toLocaleTimeString())
        }, 1000)

        setHora(new Date().toLocaleTimeString())

        return () => clearInterval(intervalo)
    }, [])

    return (
        <div>
            <p>Hora atual: {hora}</p>
        </div>
    )
}
