
import { Link, Navigate, Route, Routes } from 'react-router-dom';

import AppLayout from './components/layout/AppLayout';
import Toast from './components/common/Toast';
import ProtectedRoute from './routes/ProtectedRoute';

import Categories from './pages/Categories';
import Completed from './pages/Completed';
import CreateTask from './pages/CreateTask';
import Dashboard from './pages/Dashboard';
import EditTask from './pages/EditTask';
import Login from './pages/Login';
import MyDay from './pages/MyDay';
import Settings from './pages/Settings';
import TaskDetails from './pages/TaskDetails';
import Tasks from './pages/Tasks';
import Upcoming from './pages/Upcoming';

function App() {
    return (
        <>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                    <Route element={<AppLayout />}>
                        <Route
                            path="/"
                            element={<Navigate to="/dashboard" replace />}
                        />

                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/tasks" element={<Tasks />} />
                        <Route path="/tasks/new" element={<CreateTask />} />
                        <Route path="/tasks/:id" element={<TaskDetails />} />
                        <Route path="/tasks/:id/edit" element={<EditTask />} />
                        <Route path="/my-day" element={<MyDay />} />
                        <Route path="/upcoming" element={<Upcoming />} />
                        <Route path="/categories" element={<Categories />} />
                        <Route path="/completed" element={<Completed />} />
                        <Route path="/settings" element={<Settings />} />

                        <Route
                            path="*"
                            element={
                                <div>
                                    <h1>Page not found</h1>
                                    <Link to="/dashboard">
                                        Back to dashboard
                                    </Link>
                                </div>
                            }
                        />
                    </Route>
                </Route>
            </Routes>

            {/* Outside the routes, so toasts show on every page, including login */}
            <Toast />
        </>
    );
}

export default App;
