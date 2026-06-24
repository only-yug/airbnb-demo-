import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // You might want to check if user is already logged in on mount
    // But since the API doesn't have a "me" endpoint readily visible in my quick scan (it might be req.user),
    // I'll assume we persist via localStorage for now or rely on session cookie.
    // Ideally, we should have a /current_user endpoint.
    // For now, I'll rely on the login response to set state.

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = async () => {
        try {
            await axios.get('http://localhost:8080/logout');
            setUser(null);
            localStorage.removeItem('user');
        } catch (err) {
            console.error("Logout failed", err);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
