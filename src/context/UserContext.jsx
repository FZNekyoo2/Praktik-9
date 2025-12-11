// File: src/context/UserContext.jsx
import React, { createContext, useState, useContext } from 'react';

// Membuat User Context
const UserContext = createContext();

// Custom Hook untuk menggunakan User Context
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

// User Provider Component
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // Login function
    const login = async (email, password) => {
        setIsLoading(true);
        // Simulasi API
        await new Promise(resolve => setTimeout(resolve, 1000));

        setUser({
            name: 'John Doe',
            email: 'johndoe@mail.com',
            avatar: '👤',
            token: 'yufr446A'
        });

        setIsLoading(false);
    };

    // Logout function
    const logout = () => {
        setUser(null);
    };

    // Update profile
    const updateProfile = (updatedData) => {
        setUser(prev => ({ ...prev, ...updatedData }));
    };

    const value = {
        user,
        login,
        logout,
        updateProfile,
        isLoading,
        isAuthenticated: !!user
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};

export default UserContext;
