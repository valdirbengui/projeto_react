
'use client'

import { useState, useEffect } from 'react'

type Props = {
    title: string
}

export default function ContadorPersonalizado({ title }: Props) {
    const [likes, setLikes] = useState(0)

    useEffect(() => {
        const valor = localStorage.getItem(title)

        if (valor !== null) {
            setLikes(Number(valor))
        }
    }, [title])

    function adicionarLike() {
        const novosLikes = likes + 1

        setLikes(novosLikes)
        localStorage.setItem(title, novosLikes.toString())
    }

    return (
        <button
            onClick={adicionarLike}
            className="bg-pink-500 text-white px-3 py-1 rounded"
        >
            ❤️ {likes}
        </button>
    )
}
