import React from 'react'
import { Link } from 'react-router'

export function NotFound() {
  return (
    <div className='notfound-page body'>
       <h1>404 - Not Found</h1>
       <h2>🤔 Parece que esta página não existe!</h2>
       <Link to="/">Voltar para página inicial</Link>
        </div>
  )
}

