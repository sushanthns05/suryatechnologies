import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const managerAccounts = {
    'stmanagersd': 'Softwaredevelopmentmanager@suryatechnology',
    'stmanagerpd': 'Productdesignmanager@suryatechnology',
    'stmanagerid': 'Infrastructuredatamanager@suryatechnology',
    'stmanagerls': 'Leadershipsupportmanager@suryatechnology'
  };

  const teamNames = {
    'stmanagersd': 'Software Development',
    'stmanagerpd': 'Product & Design',
    'stmanagerid': 'Infrastructure & Data',
    'stmanagerls': 'Leadership & Support'
  };

  // Mock Authentication for demonstration
  function login(username, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (managerAccounts[username] && managerAccounts[username] === password) {
          const user = {
            uid: username,
            displayName: `Manager - ${teamNames[username]}`,
            role: 'manager',
            team: teamNames[username]
          };
          setCurrentUser(user);
          localStorage.setItem('managerUser', JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem('managerUser');
  }

  useEffect(() => {
    const user = localStorage.getItem('managerUser');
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
