import { useCallback, useState } from 'react';
import { getSession, saveSession, clearSession } from './api/notesApi.js';
import Login from './pages/Login.jsx';
import Notes from './pages/Notes.jsx';

export default function App() {
  const [session, setSession] = useState(getSession);

  const handleLogin = useCallback((newSession) => {
    saveSession(newSession);
    setSession(newSession);
  }, []);

  const handleLogout = useCallback(() => {
    clearSession();
    setSession(null);
  }, []);

  if (!session) return <Login onLogin={handleLogin} />;
  return <Notes user={session.user} onLogout={handleLogout} />;
}
