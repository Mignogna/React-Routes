import React, { useState } from 'react'
import { useNavigate } from 'react-router'

export function Navigation() {
    const rotas = ["/", "/about", "/contacts", "/products"]
    const [actualIndex, setActualIndex] = useState(0)
    const navigate = useNavigate();
    const handleBackwards = () => {
        if (actualIndex > 0) {
            const newIndex = actualIndex - 1;
            setActualIndex(newIndex);
            navigate(rotas[newIndex])
        }
    }
    const handleForward = () => {
        if (actualIndex < rotas.length - 1) {
            const newIndex = actualIndex + 1;
            setActualIndex(newIndex)
            navigate(rotas[newIndex])
        }
    }
    return (
        <>
            <div className="navigate-btns">
                <button onClick={() => navigate("/")} disabled={actualIndex === 0}>Voltar ao início</button>
                <button onClick={handleBackwards} disabled={actualIndex === 0}>Página Anterior</button>
                <button onClick={handleForward} disabled={actualIndex >= rotas.length - 1}>Próxima Página</button>
            </div>
        </>
    )
}
/* <a> usado para navegação fora da página.
<Link> navegar entre páginas do mesmo site
    useNavigate() usado para navegação atevés de botões ou funções  (próxima página/ página anterior)*/
