
'use client'

import { useState } from 'react'

export default function Page() {
    const [texto, setTexto] = useState('')
    const [categoria, setCategoria] = useState('React')
    const [tarefa, setTarefa] = useState('')
    const [tarefas, setTarefas] = useState<string[]>([])
    const [editar, setEditar] = useState<number | null>(null)

    function adicionarTarefa() {
        if (tarefa.trim() !== '') {
            setTarefas([...tarefas, tarefa])
            setTarefa('')
        }
    }

    function editarTarefa(index: number) {
        setEditar(index)
        setTarefa(tarefas[index])
    }

    function guardarTarefa() {
        if (tarefa.trim() !== '' && editar !== null) {
            const novasTarefas = [...tarefas]
            novasTarefas[editar] = tarefa
            setTarefas(novasTarefas)
            setTarefa('')
            setEditar(null)
        }
    }

    function apagarTarefa(index: number) {
        setTarefas(tarefas.filter((item, i) => i !== index))
    }

    return (
        <div className="flex flex-col gap-5">

            <h1 className="text-2xl font-bold">Input</h1>

            <div className="flex flex-col gap-2">
                <h2>Escreve alguma coisa</h2>

                <input
                    className="border rounded p-2"
                    type="text"
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    placeholder="Escreve aqui..."
                />

                <p>{texto}</p>
            </div>

            <div className="flex flex-col gap-2">
                <h2>Escolhe uma tecnologia</h2>

                <select
                    className="border rounded p-2"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                >
                    <option>React</option>
                    <option>JavaScript</option>
                    <option>TypeScript</option>
                    <option>Python</option>
                    <option>Java</option>
                </select>

                <p>Categoria escolhida: {categoria}</p>
            </div>

            <div className="flex flex-col gap-2">
                <h2>Lista de tarefas</h2>

                <div className="flex gap-2">
                    <input
                        className="border rounded p-2 flex-1"
                        type="text"
                        value={tarefa}
                        onChange={(e) => setTarefa(e.target.value)}
                        placeholder="Nova tarefa..."
                    />

                    {editar === null ? (
                        <button
                            className="bg-blue-500 text-white p-2 rounded"
                            onClick={adicionarTarefa}
                        >
                            Adicionar
                        </button>
                    ) : (
                        <button
                            className="bg-green-500 text-white p-2 rounded"
                            onClick={guardarTarefa}
                        >
                            Guardar
                        </button>
                    )}
                </div>

                <ul className="flex flex-col gap-2">
                    {tarefas.map((item, index) => (
                        <li key={index} className="flex justify-between items-center gap-2">
                            <span>{item}</span>

                            <div className="flex gap-2">
                                <button
                                    className="bg-yellow-500 text-white p-1 rounded"
                                    onClick={() => editarTarefa(index)}
                                >
                                    Editar
                                </button>

                                <button
                                    className="bg-red-500 text-white p-1 rounded"
                                    onClick={() => apagarTarefa(index)}
                                >
                                    Apagar
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

        </div>
    )
}
