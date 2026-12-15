
import Link from 'next/link'
import { Product } from '@/models/interfaces'

type Props = {
    produto: Product
    onAdd?: (produto: Product) => void
    onRemove?: (id: number) => void
}

export default function ProdutoCard({ produto, onAdd, onRemove }: Props) {
    return (
        <div className="border rounded-lg p-4 flex flex-col gap-2">

            <img
                src={`https://deisishop.pw.deisi.ulusofona.pt${produto.image}`}
                alt={produto.title}
                className="w-full h-40 object-contain"
            />

            <h2 className="font-bold">{produto.title}</h2>

            <p>{produto.price} €</p>

            <p>{produto.category}</p>

            <Link
                href={`/produtos/${produto.id}`}
                className="bg-blue-500 text-white text-center p-2 rounded"
            >
                + info
            </Link>

            {onAdd && (
                <button
                    type="button"
                    onClick={() => onAdd(produto)}
                    className="bg-green-600 text-white p-2 rounded"
                >
                    Adicionar ao carrinho
                </button>
            )}

            {onRemove && (
                <button
                    type="button"
                    onClick={() => onRemove(produto.id)}
                    className="bg-red-500 text-white p-2 rounded"
                >
                    Remover do carrinho
                </button>
            )}

        </div>
    )
}
