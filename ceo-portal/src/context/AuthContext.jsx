import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  function login(username, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === 'stceo' && password === 'ceo@suryatechnology') {
          const user = {
            uid: username,
            displayName: 'Sushanth N S',
            role: 'ceo'
          };
          setCurrentUser(user);
          localStorage.setItem('ceoUser', JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem('ceoUser');
  }

  useEffect(() => {
    const user = localStorage.getItem('ceoUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
    setLoading(false);
  }, []);

  const value = {
    currentUser,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
