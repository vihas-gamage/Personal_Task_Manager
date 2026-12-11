import { Link, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Placeholder from './pages/Placeholder';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Placeholder title="Dashboard" />} />
        <Route path="/tasks" element={<Placeholder title="All Tasks" />} />
        <Route path="/settings" element={<Placeholder title="Settings" />} />
        <Route path="*" element={<><h1>Page not found</h1><Link to="/dashboard">Back to dashboard</Link></>} />
      </Route>
    </Routes>
  );
}
