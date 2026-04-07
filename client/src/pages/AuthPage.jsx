import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../lib/api';
import { saveAuth, isAuthenticated } from '../lib/auth';

export default function AuthPage() {
    const navigate = useNavigate();
    const [mode, setMode] = useState('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isAuthenticated()) {
            navigate('/');
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
            const payload = mode === 'register' ? { name, email, password } : { email, password };
            const { data } = await api.post(endpoint, payload);
            saveAuth(data.token, data.user);
            navigate('/');
        } catch (err) {
            setError(err?.response?.data?.message || 'Đăng nhập/đăng ký thất bại');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8"
            >
                <h1 className="text-3xl font-black text-center mb-2">
                    {mode === 'login' ? 'Đăng nhập' : 'Đăng ký'}
                </h1>
                <p className="text-slate-400 text-center mb-6">Quản lý phòng chơi bằng tài khoản của bạn</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {mode === 'register' && (
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Họ tên"
                            required
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3"
                        />
                    )}
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3"
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Mật khẩu (>= 6 ký tự)"
                        required
                        minLength={6}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3"
                    />

                    {error && <p className="text-red-400 text-sm font-semibold">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 font-black py-3 rounded-xl disabled:opacity-60"
                    >
                        {loading ? 'Đang xử lý...' : mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
                    </button>
                </form>

                <button
                    onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                    className="w-full mt-4 text-sm text-slate-300 hover:text-white"
                >
                    {mode === 'login'
                        ? 'Chưa có tài khoản? Chuyển sang đăng ký'
                        : 'Đã có tài khoản? Quay lại đăng nhập'}
                </button>
            </motion.div>
        </div>
    );
}
