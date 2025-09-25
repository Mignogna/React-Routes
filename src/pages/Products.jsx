import React from 'react'
import { Link, useSearchParams } from 'react-router'
import produtos from '../assets/data.js'
export function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoria = searchParams.get("categoria");
    const preco = searchParams.get("preco")
    const filteredProducts = produtos.filter((produto) => {
        const filteredCategory = categoria ? produto.categoria === categoria : "todos";
        const filteredPrice = preco ? produto.preco <= preco : true;
        return filteredCategory && filteredPrice;
    })
    const filterPerCategory = (categoria) => {
        const params = {};
        if (categoria) params.categoria = categoria;
        if(preco) params.preco = preco;
        setSearchParams(params)
    }
    const filterPerPrice = (preco) => {
        const params = {};
        if (preco) params.preco = preco;
        if (categoria) params.categoria = categoria;
        setSearchParams(params)
    }
    const allProducts = () => {
        setSearchParams()
    }

    return (
        <div className='products-page body'>
            <h1>Produtos</h1>
            <h2>Conheça nossos produtos</h2>
            <h2>Filtro por categoria</h2>
            <div className='filter-btns'>
                <button onClick={() => filterPerCategory("eletrônico")}>Eletrônico</button>
                <button onClick={() => filterPerCategory("vestuário")}>Vestuário</button>
                <button onClick={() => allProducts()}>Todos</button>
            </div>
            <h2>Filtro por preço</h2>
            <div className="filter-btns">
                <button onClick={() => filterPerPrice(4000)}>Até R$4000,00</button>
                <button onClick={() => filterPerPrice(200)}>Até R$200,00</button>
                <button onClick={() => filterPerPrice(150)}>Até R$150,00</button>
                 <button onClick={()=>allProducts()}>Todos</button>
            </div>
            <ul>
                {filteredProducts.map((produto) => (
                    <li key={produto.id}>
                        <Link to={`/products/${produto.id}`}>{produto.nome} - {produto.preco}</Link>
                    </li>
                ))}
            </ul>
            {filteredProducts.length === 0 && <p>Nenhum produto encontrado</p>}
        </div>
    )
}

