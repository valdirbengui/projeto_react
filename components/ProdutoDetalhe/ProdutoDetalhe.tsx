
import { Product } from '@/models/interfaces'

type Props = {
    produto: Product
}

export default function ProdutoDetalhe({ produto }: Props) {
    return (
        <article className="flex flex-col gap-4 border rounded-lg p-5 bg-white">

            <h1 className="text-2xl font-bold">
                {produto.title}
            </h1>

            <img
                src={`https://deisishop.pw.deisi.ulusofona.pt${produto.image}`}
                alt={produto.title}
                className="w-full h-64 object-contain"
            />

            <p>{produto.description}</p>

            <p className="font-bold">{produto.price} €</p>

            <p>Categoria: {produto.category}</p>

            <div>
                <h2 className="font-bold">Avaliação</h2>
                <p>Classificação: {produto.rating.rate}</p>
                <p>Número de avaliações: {produto.rating.count}</p>
            </div>

        </article>
    )
}
