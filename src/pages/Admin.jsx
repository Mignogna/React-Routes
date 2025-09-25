import React from 'react'
import { useNavigate } from 'react-router'

export function Admin() {
    const navigate = useNavigate();
    function handleLogout () {
        localStorage.removeItem("isAdmin");
        navigate("/login")
    }
  return (
    <div className='admin-page body'>
        <h1>Página Protegida - Administrador</h1>
        <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

