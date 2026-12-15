
'use client'

import { useState, useEffect } from 'react'
import useSWR from 'swr'
import { Product } from '@/models/interfaces'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'

const url = 'https://deisishop.pw.deisi.ulusofona.pt/products'

async function fetcher(url: string) {
    const resposta = await fetch(url)

    if (!resposta.ok) {
        throw new Error('Erro ao carregar produtos')
    }

    return resposta.json()
}

export default function Produtos() {
    const [search, setSearch] = useState('')
    const [ordenacao, setOrdenacao] = useState('nome-asc')
    const [filteredData, setFilteredData] = useState<Product[]>([])
    const [cart, setCart] = useState<Product[]>([])
    const [cartCarregado, setCartCarregado] = useState(false)

    const [student, setStudent] = useState(false)
    const [coupon, setCoupon] = useState('')
    const [resultado, setResultado] = useState<unknown>(null)
    const [erroCompra, setErroCompra] = useState('')
    const [comprando, setComprando] = useState(false)

    const { data, error, isLoading } = useSWR<Product[]>(url, fetcher)

    // Carregar carrinho
    useEffect(() => {
        const dados = localStorage.getItem('cart')

        if (dados !== null) {
            setCart(JSON.parse(dados))
        }

        setCartCarregado(true)
    }, [])

    // Guardar carrinho
    useEffect(() => {
        if (cartCarregado) {
            localStorage.setItem('cart', JSON.stringify(cart))
        }
    }, [cart, cartCarregado])

    // Pesquisar e ordenar
    useEffect(() => {
        if (data) {
            let produtos = data.filter((produto) =>
                produto.title.toLowerCase().includes(search.toLowerCase())
            )

            if (ordenacao === 'nome-asc') {
                produtos.sort((a, b) => a.title.localeCompare(b.title))
            }

            if (ordenacao === 'nome-desc') {
                produtos.sort((a, b) => b.title.localeCompare(a.title))
            }

            if (ordenacao === 'preco-asc') {
                produtos.sort((a, b) => a.price - b.price)
            }

            if (ordenacao === 'preco-desc') {
                produtos.sort((a, b) => b.price - a.price)
            }

            setFilteredData(produtos)
        }
    }, [search, data, ordenacao])

    // Adicionar ao carrinho
    function adicionarCarrinho(produto: Product) {
        setCart((cartAtual) => {
            if (cartAtual.some((item) => item.id === produto.id)) {
                return cartAtual
            }

            return [...cartAtual, produto]
        })
    }

    // Remover do carrinho
    function removerCarrinho(id: number) {
        setCart((cartAtual) =>
            cartAtual.filter((produto) => produto.id !== id)
        )
    }

    // Comprar produtos
    async function comprar() {
        if (cart.length === 0) {
            return
        }

        setComprando(true)
        setErroCompra('')
        setResultado(null)

        try {
            const resposta = await fetch('/api/deisishop/buy', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    products: cart.map((produto) => produto.id),
                    name: '',
                    student: student,
                    coupon: coupon
                })
            })

            if (!resposta.ok) {
                throw new Error(resposta.statusText)
            }

            const dados = await resposta.json()

            setResultado(dados)
            setCart([])
            setCoupon('')
            setStudent(false)

        } catch (error) {
            setErroCompra('Erro ao realizar a compra')
            console.log(error)
        } finally {
            setComprando(false)
        }
    }

    // Calcular total
    const total = cart.reduce(
        (soma, produto) => soma + produto.price,
        0
    )

    if (isLoading) {
        return <p>A carregar produtos...</p>
    }

    if (error) {
        return <p>Erro: {error.message}</p>
    }

    return (
        <div className="flex flex-col gap-5">

            <h1 className="text-2xl font-bold">Produtos</h1>

            <input
                type="text"
                placeholder="Pesquisar produto..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded p-2"
            />

            <select
                value={ordenacao}
                onChange={(e) => setOrdenacao(e.target.value)}
                className="border rounded p-2"
            >
                <option value="nome-asc">Nome (A-Z)</option>
                <option value="nome-desc">Nome (Z-A)</option>
                <option value="preco-asc">Preço crescente</option>
                <option value="preco-desc">Preço decrescente</option>
            </select>

            <h2 className="text-xl font-bold">Lista de produtos</h2>

            <div className="grid grid-cols-2 gap-4">
                {filteredData.map((produto) => (
                    <ProdutoCard
                        key={produto.id}
                        produto={produto}
                        onAdd={adicionarCarrinho}
                    />
                ))}
            </div>

            {filteredData.length === 0 && (
                <p>Nenhum produto encontrado.</p>
            )}

            <hr />

            <h2 className="text-2xl font-bold">Carrinho</h2>

            {cart.length === 0 && (
                <p>O carrinho está vazio.</p>
            )}

            <div className="grid grid-cols-2 gap-4">
                {cart.map((produto) => (
                    <ProdutoCard
                        key={produto.id}
                        produto={produto}
                        onRemove={removerCarrinho}
                    />
                ))}
            </div>

            <div className="border rounded-lg p-4 flex flex-col gap-4">

                <h2 className="text-xl font-bold">
                    Total: {total.toFixed(2)} €
                </h2>

                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={student}
                        onChange={(e) => setStudent(e.target.checked)}
                    />
                    Sou estudante DEISI
                </label>

                <input
                    type="text"
                    placeholder="Cupão de desconto"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    className="border rounded p-2"
                />

                <button
                    type="button"
                    onClick={comprar}
                    disabled={cart.length === 0 || comprando}
                    className="bg-green-600 text-white p-2 rounded disabled:bg-gray-400"
                >
                    {comprando ? 'A comprar...' : 'Comprar'}
                </button>

                {erroCompra && (
                    <p className="text-red-500">{erroCompra}</p>
                )}

                {resultado !== null && (
                    <div className="border rounded p-3">
                        <h3 className="font-bold">Resultado da compra</h3>

                        <pre className="whitespace-pre-wrap">
                            {JSON.stringify(resultado, null, 2)}
                        </pre>
                    </div>
                )}

            </div>

        </div>
    )
}
