import React from 'react'
import { useParams } from 'react-router'
import produtos from '../assets/data'

export function InfoProducts() {
    const { id } = useParams();
    const produto = produtos.find((item) => item.id === id)
    if (!produto) {
        return <p>Produto não encontrado!</p>
    }
    return (
        <div className='products-page body'>
            <h1>{produto.nome}</h1>
            <h2>{produto.informacoes}</h2>
        </div>
    )
}

