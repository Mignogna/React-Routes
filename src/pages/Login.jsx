import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { InputField } from '../components/InputField';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";

const schema = yup.object({
  email: yup.string().required("O email é obrigatório").email("Email inválido"),
  password: yup.string().required("A senha é obrigatória").min(6, "Mínimo de 6 caracteres").max(12, "Máximo de 12 caracteres")
})

export function Login() {
  const [message, setMessage] = useState();
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message);
    }
  }, [location])
  const { handleSubmit, register, formState: { errors }, reset } = useForm({
    defaultValues: { email: "", password: "" }, resolver: yupResolver(schema)
  })
  const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((user) => user.email === data.email && user.password === data.password);

    if (user) {
      setMessage("");
      alert("Login realizado com sucesso");
      if (data.email.includes("admin")) {
        localStorage.setItem("isAdmin", "true")
        navigate("/admin");
      } else {
        navigate("/home");
      }
    } else {
      navigate("/register", {
        state: { message: "Crie uma conta para continuar" }
      });
    }
    reset();
  }

  return (
    <div className='login-page body'>
      <form className='body' onSubmit={handleSubmit(onSubmit)}>
        <h1>Painel do usuário</h1>
        <InputField
          label="Email"
          id="email"
          type="email"
          name="email"
          autocomplete="email"
          register={register}
          error={errors.email} />
        <InputField
          label="Senha"
          id="password"
          type="password"
          name="password"
          autocomplete="password"
          register={register}
          error={errors.password} />
        {message && <p className='newAccount'>{message}</p>}
        <button type='submit'>Login</button>
        <p>Não tem conta? <Link to="/register">Registre-se</Link></p>
      </form>
    </div>
  )
}

