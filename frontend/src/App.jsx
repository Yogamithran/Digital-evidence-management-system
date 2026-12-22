import { useState } from 'react';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('dems-user');
    return storedUser === 'Alex Morgan' ? 'Mithran' : storedUser;
  });

  const signIn = (email) => {
    const name = email.split('@')[0].split(/[._-]/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
    localStorage.setItem('dems-user', name || 'Investigator');
    setUser(name || 'Investigator');
  };

  const signOut = () => {
    localStorage.removeItem('dems-user');
    setUser(null);
  };

  const updateProfileName = (name) => {
    const updatedName = name.trim() || user || 'Mithran';
    localStorage.setItem('dems-user', updatedName);
    setUser(updatedName);
  };

  return <AppRoutes user={user} onSignIn={signIn} onSignOut={signOut} onProfileUpdate={updateProfileName} />;
}
