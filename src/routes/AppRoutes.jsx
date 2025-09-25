import React from 'react'
import { Routes, Route } from 'react-router'
import { Home } from '../pages/Home'
import { About } from '../pages/About'
import { Contacts } from '../pages/Contacts'
import { Products } from '../pages/Products'
import { NotFound } from '../pages/NotFound'
import { Details } from '../pages/Details'
import { Layout } from '../pages/Layout'
import { InfoProducts } from '../pages/InfoProducts'

export function AppRoutes() {
    return (
        <>
            <Routes>
                <Route path='/' element={<Layout />} >
                    <Route path='/' index element={<Home />} />
                    <Route path='/About' element={<About />} />
                    <Route path='/Contacts' element={<Contacts />} />
                    <Route path='/Products' element={<Products />} />
                    <Route path='/products/:id' element={<Details />} />
                    <Route path='/products/:id/info' element={<InfoProducts />} />
                </Route>
                <Route path='/*' element={<NotFound />} />
            </Routes>
        </>
    )
}

/* Para projetos maiores é preferível fazer useRouters que está no arquivo JsRoutes.jsx */

