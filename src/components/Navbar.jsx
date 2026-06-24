import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { theme, toggleTheme } = useTheme();
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/listings?search=${searchTerm}`);
    };

    return (
        <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
            <div className="glass-panel rounded-full px-6 py-3 w-full max-w-6xl flex items-center justify-between transition-all duration-300">

                {/* Logo */}
                <Link to="/listings" className="flex items-center gap-2 group">
                    <div className="bg-rose-500 rounded-full p-2 text-white transform group-hover:rotate-12 transition-transform">
                        <i className="fa-regular fa-compass text-xl"></i>
                    </div>
                    <span className={`text-xl font-bold hidden md:block tracking-tight ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        WanderLust
                    </span>
                </Link>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
                    <div className={`flex items-center w-full px-4 py-2 rounded-full border transition-all duration-300 ${theme === 'dark' ? 'bg-white/10 border-white/10 focus-within:bg-white/20' : 'bg-gray-100 border-gray-200 focus-within:bg-white focus-within:shadow-md'}`}>
                        <input
                            type="text"
                            placeholder="Search destinations..."
                            className="flex-grow bg-transparent outline-none text-sm px-2 placeholder-gray-400"
                            style={{ color: theme === 'dark' ? 'white' : 'black' }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit" className="bg-rose-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-rose-600 transition hover:scale-105">
                            <i className="fa-solid fa-magnifying-glass text-xs"></i>
                        </button>
                    </div>
                </form>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-yellow-400' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'}`}
                    >
                        <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
                    </button>

                    <div className="h-6 w-px bg-gray-300/50 mx-1"></div>

                    {user ? (
                        <div className="flex items-center gap-3">
                            <Link to="/listings/new" className={`text-sm font-semibold hidden lg:block hover:opacity-70 transition ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>
                                Airbnb your home
                            </Link>
                            <Link to="/bookings" className={`text-sm font-semibold hidden lg:block hover:opacity-70 transition ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>
                                Trips
                            </Link>

                            <div className="dropdown group relative">
                                <button className={`flex items-center gap-2 border rounded-full px-3 py-1.5 transition-all hover:shadow-md ${theme === 'dark' ? 'border-white/20 hover:bg-white/10' : 'border-gray-300 hover:bg-white'}`}>
                                    <i className="fa-solid fa-bars text-sm"></i>
                                    <div className="bg-gray-500 rounded-full w-7 h-7 flex items-center justify-center text-white text-xs">
                                        {user.username.charAt(0).toUpperCase()}
                                    </div>
                                </button>
                                {/* Dropdown Menu */}
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden hidden group-hover:block animate-fade-in origin-top-right">
                                    <div className="py-1">
                                        <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700">
                                            Hi, {user.username}
                                        </div>
                                        <button onClick={logout} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5 text-rose-500 font-semibold">
                                            Log out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/login" className={`px-4 py-2 rounded-full text-sm font-semibold transition ${theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-gray-700 hover:bg-gray-100'}`}>
                                Log into
                            </Link>
                            <Link to="/signup" className="px-4 py-2 rounded-full text-sm font-semibold bg-rose-500 text-white hover:bg-rose-600 hover:shadow-lg hover:shadow-rose-500/30 transition transform hover:-translate-y-0.5">
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
