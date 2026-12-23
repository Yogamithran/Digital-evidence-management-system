import { useState } from 'react';
import AppRoutes from './routes/AppRoutes.jsx';

const STORAGE_KEY = 'dems-user';

function readStoredUser() {
  try {
    const storedUser = localStorage.getItem(STORAGE_KEY);
    return storedUser === 'Alex Morgan' ? 'Mithran' : storedUser;
  } catch {
    return null;
  }
}

function writeStoredUser(name) {
  try {
    if (name) {
      localStorage.setItem(STORAGE_KEY, name);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

function formatDisplayName(email) {
  const localPart = String(email ?? '').trim().split('@')[0] || '';
  const parts = localPart
    .split(/[._-]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
  return parts.join(' ') || 'Investigator';
}

export default function App() {
  const [user, setUser] = useState(readStoredUser);

  const signIn = (email) => {
    const name = formatDisplayName(email);
    writeStoredUser(name);
    setUser(name);
  };

  const signOut = () => {
    writeStoredUser(null);
    setUser(null);
  };

  const updateProfileName = (name) => {
    const updatedName = String(name ?? '').trim() || user || 'Mithran';
    writeStoredUser(updatedName);
    setUser(updatedName);
  };

  return (
    <AppRoutes
      user={user}
      onSignIn={signIn}
      onSignOut={signOut}
      onProfileUpdate={updateProfileName}
    />
  );
}
