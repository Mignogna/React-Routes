import React from 'react'
import { Link } from 'react-router'
export function Header() {
    return (
        <header>
            <nav >
                <a href="https://www.globo.com/" target='_blanc'>Globo</a>
                <Link className="link " to="/">Home</Link>
                <Link className="link" to="/about">About</Link>
                <Link className="link" to="/contacts">Contatos</Link>
                <Link className="link" to="/products">Produtos</Link>
            </nav>
        </header>
    )
}
