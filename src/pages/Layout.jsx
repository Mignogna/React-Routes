import React from 'react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Outlet } from 'react-router'
import { Navigation } from '../components/Navigation'

export function Layout() {
    return (
        <>
            <Header />
            <Navigation />
            <Outlet />
            <Footer />
        </>
    )
}

