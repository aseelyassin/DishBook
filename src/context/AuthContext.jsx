import { createContext, useContext, useState } from 'react';
import { api } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [message, setMessage] = useState('');

    async function login(email, password) {
        const data = await api('/auth', 'POST', { email, password });
        setMessage('');
        setSession(data);
    }

    function logout(reason = '') {
        setMessage(reason);
        setSession(null);
    }

    const value = { user: session?.user, token: session?.token, login, logout, message };
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}
