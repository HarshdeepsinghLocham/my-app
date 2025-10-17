"use client"
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'

function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const router = useRouter()
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            alert("Password does not match")
            return
        }
        try {
            //react-query is not used here, so we can use fetch directly
            // If you want to use react-query, you can create a custom hook for registration
            // and use it here instead of fetch
            // For example, you can create a useRegister hook that uses useMutation from react-query
            // and call it here with the email and password
            // For now, we will use fetch directly

            const res = await fetch("api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                }),
            })
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || "Registration failed")
            } else {
                console.log(data)
                router.push("/login");
            }

        } catch (error) {
            console.log(error)
        }
    }
    return (

        <div className='register-page flex flex-col items-center justify-center min-h-screen bg-gray-800'>
            <h1 className='text-3xl font-bold mb-4'>Register</h1>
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
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className='w-full p-2 border border-gray-300 rounded'
                />
                <button type="submit" className='bg-blue-700 text-white p-2 rounded w-full text-center hover:bg-blue-800 transition-all-ease-in-out-300'>Register</button>
            </form>
            <p>Already have an account? <a href="/login">Login</a></p>
            <p>Or go back to <a href="/">Home</a></p>
        </div>
    )
}

export default RegisterPage