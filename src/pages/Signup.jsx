import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Signup = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const { login } = useContext(AuthContext);
    const { addToast } = useToast();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                userName: formData.username,
                emailId: formData.email,
                password: formData.password
            };

            const response = await axios.post('http://localhost:8080/signup', payload, { withCredentials: true });
            login(response.data.user);
            addToast("Account created successfully! Welcome to WanderLust.", "success");
            navigate('/listings');
        } catch (err) {
            console.error(err);
            const errorMessage = err.response?.data?.error || "Signup failed";
            setError(errorMessage);
            addToast(errorMessage, "error");
        }
    };

    return (
        <div className="min-h-[90vh] flex items-center justify-center animate-fade-in py-12">
            <div className="glass-panel p-8 md:p-12 rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden">
                {/* Decorative blob */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -ml-10 -mt-10 pointer-events-none"></div>

                <div className="text-center mb-10 relative z-10">
                    <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-500 text-2xl">
                        <i className="fa-solid fa-user-plus"></i>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Account</h2>
                    <p className="text-gray-500 dark:text-gray-400">Join WanderLust today</p>
                </div>

                {error && (
                    <div className="glass-card bg-red-50/50 border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl mb-6 text-center text-sm font-medium flex items-center justify-center gap-2">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 pl-1">Username</label>
                        <div className="relative group">
                            <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors"></i>
                            <input
                                type="text"
                                name="username"
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-gray-800 dark:text-white placeholder-gray-400"
                                placeholder="Choose a username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 pl-1">Email</label>
                        <div className="relative group">
                            <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors"></i>
                            <input
                                type="email"
                                name="email"
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-gray-800 dark:text-white placeholder-gray-400"
                                placeholder="name@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 pl-1">Password</label>
                        <div className="relative group">
                            <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors"></i>
                            <input
                                type="password"
                                name="password"
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-gray-800 dark:text-white placeholder-gray-400"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-500/30 transform transition hover:-translate-y-1 active:scale-95 mt-4">
                        Sign Up
                    </button>
                </form>

                <div className="text-center mt-8 relative z-10">
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                        Already have an account? <Link to="/login" className="text-rose-600 dark:text-rose-400 font-bold hover:underline">Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
