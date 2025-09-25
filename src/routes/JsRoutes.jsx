import React from "react";
import { useRoutes } from "react-router";
import { Layout } from "../pages/Layout";
import { Home } from "../pages/Home";
import { About } from "../pages/About";
import { Products } from "../pages/Products";
import { Details } from "../pages/Details";
import { Contacts } from "../pages/Contacts";
import { NotFound } from "../pages/NotFound";
import { InfoProducts } from "../pages/InfoProducts";
import { Register } from "../pages/Register";
import { Login } from "../pages/Login";
import { PrivateRoute } from "./PrivateRoute";
import { Admin } from "../pages/Admin";


export function JsRoutes() {
    const routes = useRoutes([
        {
            path: "/", element: <Layout />, children: [
               
                { path: "home", element: <Home /> },
                { path: "about", element: <About /> },
                { path: "contacts", element: <Contacts /> },
                { path: "products", element: <Products /> },
                { path: "products/:id", element: <Details /> },
                { path: "products/:id/info", element: <InfoProducts /> },
            ]
        },
        {path: "/login", index: true, element: <Login />  },
        {path:"/register" , element: <Register />},
        //Rota privada
        { path: "/admin", element: <PrivateRoute><Admin /></PrivateRoute> },

        { path: "*", element: <NotFound /> },
    ]);
    return routes;
}



