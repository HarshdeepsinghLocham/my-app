'use client'

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'


function Loginpage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        })
        if (result?.error) {
            console.error(result.error);
        } else {
            console.log("Login successfuly")
            router.push("/")
        }
    }
    return (
        <div className='login-page flex flex-col items-center justify-center min-h-screen bg-gray-800'>
            <h1 className='text-3xl font-bold mb-4'>Login</h1>

            <form onSubmit={handleSubmit} className='w-96 bg-gray-700 p-6 rounded shadow-md space-y-4'>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className='w-full p-2 border border-gray-300 rounded'
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className='w-full p-2 border border-gray-300 rounded'
                />
                <button type="submit" className='bg-blue-700 text-white p-2 rounded w-full text-center hover:bg-blue-800 transition-all-ease-in-out-300'>Login</button>
            </form>
            <p>Don't have an account? <a className='text-blue-500 hover:underline' href="/register">Register</a></p>
        </div>
    )

}

export default Loginpage