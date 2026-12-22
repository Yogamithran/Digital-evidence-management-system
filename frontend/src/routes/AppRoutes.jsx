import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout.jsx';
import Login from '../pages/Login.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import Cases from '../pages/Cases.jsx';
import Evidence from '../pages/Evidence.jsx';
import ChainOfCustody from '../pages/ChainOfCustody.jsx';
import Investigators from '../pages/Investigators.jsx';
import Reports from '../pages/Reports.jsx';
import Settings from '../pages/Settings.jsx';

export default function AppRoutes({ user, onSignIn, onSignOut, onProfileUpdate }) {
  const location = useLocation();
  const privatePage = (element) => user
    ? <AppLayout user={user} onSignOut={onSignOut}>{element}</AppLayout>
    : <Navigate to="/login" replace state={{ from: location.pathname }} />;

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login onSignIn={onSignIn} />} />
      <Route path="/" element={privatePage(<Dashboard user={user || 'Mithran'} />)} />
      <Route path="/cases" element={privatePage(<Cases />)} />
      <Route path="/evidence" element={privatePage(<Evidence />)} />
      <Route path="/custody" element={privatePage(<ChainOfCustody />)} />
      <Route path="/investigators" element={privatePage(<Investigators />)} />
      <Route path="/reports" element={privatePage(<Reports />)} />
      <Route path="/settings" element={privatePage(<Settings user={user || 'Investigator'} onProfileUpdate={onProfileUpdate} />)} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
