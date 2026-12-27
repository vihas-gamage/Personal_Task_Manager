import { Link, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import CreateTask from './pages/CreateTask';
import Dashboard from './pages/Dashboard';
import EditTask from './pages/EditTask';
import Login from './pages/Login';
import Placeholder from './pages/Placeholder';
import TaskDetails from './pages/TaskDetails';
import Tasks from './pages/Tasks';

function App() {
    return (
        <Routes>
            {/* Public page: anyone can see it */}
            <Route path="/login" element={<Login />} />

            {/* Everything inside needs a login */}
            <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/tasks/new" element={<CreateTask />} />
                    <Route path="/tasks/:id" element={<TaskDetails />} />
                    <Route path="/tasks/:id/edit" element={<EditTask />} />
                    <Route path="/settings" element={<Placeholder title="Settings" />} />
                    <Route
                        path="*"
                        element={
                            <div>
                                <h1>Page not found</h1>
                                <Link to="/dashboard">Back to dashboard</Link>
                            </div>
                        }
                    />
                </Route>
            </Route>
        </Routes>
    );
}

export default App;