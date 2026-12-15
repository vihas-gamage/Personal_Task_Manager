import { Link, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Placeholder from './pages/Placeholder';
import Tasks from './pages/Tasks';
import CreateTask from './pages/CreateTask';
import TaskDetails from './pages/TaskDetails';
import EditTask from './pages/EditTask';
function App() {
    return (
        <Routes>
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
        </Routes>
    );
}

export default App;
