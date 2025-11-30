import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '../services/authService';

const Login = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const user = AuthService.login(username, password);
        if (user) {
            navigate('/dashboard');
        } else {
            setError('Kullanıcı adı veya şifre hatalı!');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-primary">
            <div className="w-full max-w-md p-8 space-y-8 bg-secondary rounded-xl shadow-2xl border border-gray-800">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-accent">BorsaBot</h2>
                    <p className="mt-2 text-gray-400">Gelişmiş BIST Algoritmik İşlem Platformu</p>
                </div>

                {error && (
                    <div className="bg-danger bg-opacity-20 border border-danger text-danger px-4 py-3 rounded">
                        {error}
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="username" className="sr-only">Kullanıcı Adı</label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                required
                                className="input-field"
                                placeholder="Kullanıcı Adı"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Şifre</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="input-field"
                                placeholder="Şifre"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="w-full btn btn-primary flex justify-center"
                        >
                            Giriş Yap
                        </button>
                    </div>
                </form>

                <div className="text-center text-sm text-gray-500">
                    <p>&copy; 2025 BorsaBot v1.0</p>
                    <p className="mt-1 text-xs">Developed by S.Serkan BAYAR</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
