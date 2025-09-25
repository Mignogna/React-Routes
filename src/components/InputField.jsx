import React from 'react'

export function InputField({ label, type, name, autocomplete, error, register }) {
    return (
        <div className='login-inputs'>
            <label htmlFor={name}>{label}</label>
            <input className='input-value'
                type={type}
                id={name}
                autoComplete={autocomplete}
                {...register(name)}
            />
            {error && <p className='error'>{error.message}</p>}
        </div>
    )
}

