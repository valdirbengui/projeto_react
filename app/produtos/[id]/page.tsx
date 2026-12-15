
'use client'

import { Suspense } from 'react'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import Link from 'next/link'
import { Product } from '@/models/interfaces'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'

async function fetcher(url: string) {
    const resposta = await fetch(url)

    if (!resposta.ok) {
        throw new Error('Erro ao carregar produto')
    }

    return resposta.json()
}

function DetalhesProduto() {
    const params = useParams()
    const id = params.id as string

    const url = `https://deisishop.pw.deisi.ulusofona.pt/products/${id}`

    const { data, error, isLoading } = useSWR<Product>(url, fetcher)

    if (isLoading) {
        return <p>A carregar produto...</p>
    }

    if (error) {
        return <p>Erro: {error.message}</p>
    }

    if (!data) {
        return <p>Produto não encontrado.</p>
    }

    return (
        <div className="flex flex-col gap-5">
            <ProdutoDetalhe produto={data} />

            <Link
                href="/produtos"
                className="bg-blue-500 text-white p-2 rounded text-center"
            >
                Voltar aos produtos
            </Link>
        </div>
    )
}

export default function PaginaProduto() {
    return (
        <Suspense fallback={<p>A carregar página...</p>}>
            <DetalhesProduto />
        </Suspense>
    )
}
