
// Context for users or admins data. 

import React, { createContext, useState, useContext } from 'react';
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [permiso, setPermiso] = useState(null);


  const login = (username,permiso) => {
    //Faketoken
    const token = `fake-token-${username}`;
    localStorage.setItem('authToken', token); 
    setUser(username);
    setPermiso(permiso);
  };
  
  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
  };

  const valor =  { 
    user, 
    login, 
    logout,
    estaLogueado : !!user,
    permiso};


  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider> );
}

export const useAuthContext = () => useContext(AuthContext);