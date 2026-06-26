import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock Authentication for demonstration
  function login(username, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const cleanName = username.replace(/\s+/g, '');
        const expectedPassword = `${cleanName}@employee`;
        
        if (password === expectedPassword) {
          const user = {
            uid: username.toLowerCase().replace(/\s+/g, '-'),
            displayName: username,
            role: 'employee',
            employeeId: 'EMP' + Math.floor(Math.random() * 1000).toString().padStart(3, '0')
          };
          setCurrentUser(user);
          localStorage.setItem('employeeUser', JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem('employeeUser');
  }

  useEffect(() => {
    const user = localStorage.getItem('employeeUser');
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
