'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import PasswordInput from '@/components/PasswordInput'; // from the existing component

export default function ForgotPasswordPage() {
    const [step, setStep] = useState(1); // Step 1: verification, step 2: reset
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [token, setToken] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleVerification = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            const response = await fetch('http://localhost:9090/api/auth/forgot-password', { // Your backend URL
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email }),
            });
            if (!response.ok) {
                throw new Error(await response.text());
            }
            const data = await response.text();
            setMessage(data); // Display token
            setStep(2);
        } catch (err: any) {
            setError(err.message || 'An error occurred');
        }
    };

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            const response = await fetch('http://localhost:9090/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, newPassword }),
            });
            if (!response.ok) {
                throw new Error(await response.text());
            }
            const data = await response.text();
            setMessage(data);
            setTimeout(() => router.push('/login'), 3000); // Redirect to login after success
        } catch (err: any) {
            setError(err.message || 'An error occurred');
        }
    };

    return (
        <div className="max-w-sm mx-auto mt-20 bg-white p-6 rounded shadow">
            <h1 className="text-xl mb-4 font-bold">Password Recovery</h1>
            {step === 1 ? (
                <form onSubmit={handleVerification} className="space-y-4">
                    <input
                        placeholder="username"
                        className="w-full p-2 border rounded"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input
                        placeholder="email"
                        type="email"
                        className="w-full p-2 border rounded"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button className="bg-blue-600 text-white w-full p-2 rounded">Send request</button>
                </form>
            ) : (
                <form onSubmit={handleReset} className="space-y-4">
                    <input
                        placeholder="received token"
                        className="w-full p-2 border rounded"
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                        required
                    />
                    <PasswordInput
                        label="new password"
                        name="newPassword"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <button className="bg-green-600 text-white w-full p-2 rounded">Change password</button>
                </form>
            )}
            {message && <p className="text-green-500 mt-2">{message}</p>}
            {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>
    );
}