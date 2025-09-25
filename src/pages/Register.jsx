import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { InputField } from '../components/InputField'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";

const schema = yup.object({
    name: yup.string().required("O nome é obrigatório").min(3, "Mínimo de 3 caracteres"),
    email: yup.string().required("O email é obrigatório").email("Email inválido"),
    password: yup.string().required("A senha é obrigatória").min(6, "Mínimo de 6 caracteres").max(12, "Máximo de 12 caracteres"),
    confirmPassword: yup.string().required("Confirme sua senha").oneOf([yup.ref("password"), null], "As senhas não conferem!")
})

export function Register() {
    const [message, setMessage] = useState();
    const navigate = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.state?.message) {
            setMessage(location.state.message);
        }
    }, [location])

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
        resolver: yupResolver(schema)
    });

    const onSubmit = (data) => {
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const exists = users.find((user) => user.email === data.email);
        if (exists) {
            setMessage("Usuário já cadastrado")
            return
        }
        users.push({ name: data.name, email: data.email, password: data.password })
        localStorage.setItem("users", JSON.stringify(users));
        navigate("/login")
    }

    return (
        <div className="register-page body">
            <form className='body' onSubmit={handleSubmit(onSubmit)}>
                <h1>Register</h1>
                <InputField
                    label="Nome"
                    id="name"
                    type="text"
                    name="name"
                    autoComplete="username"
                    register={register}
                    error={errors.name}
                />

                <InputField
                    label="Email"
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    register={register}
                    error={errors.email}
                />

                <InputField
                    label="Senha"
                    id="password"
                    type="password"
                    name="password"
                    autoComplete="new-password"
                    register={register}
                    error={errors.password}
                />

                <InputField
                    label="Confirmar Senha"
                    id="confirmPassword"
                    type="password"
                    name="confirmPassword"
                    autoComplete="new-password"
                    register={register}
                    error={errors.confirmPassword}
                />
                {message && <p className='newAccount'>{message}</p>}
                <button type="submit">Registrar</button>
                <p>Já tem conta? <Link to="/login">Login</Link></p>
            </form>
        </div>
    );
}




