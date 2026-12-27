
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate } from 'react-router-dom';

import Button from '../components/common/Button';
import Input from '../components/common/Input';

import { useAuthStore } from '../store/authStore';
import { useToastStore } from '../store/toastStore';

function Login() {
    const token = useAuthStore((state) => state.token);
    const login = useAuthStore((state) => state.login);

    const showToast = useToastStore((state) => state.showToast);

    // Local state: only this page needs these.
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [loginError, setLoginError] = useState('');
    const [loading, setLoading] = useState(false);

    // Already logged in? Go straight to the dashboard.
    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();

        // Check the fields first.
        let valid = true;

        if (!email.includes('@')) {
            setEmailError('Please enter a valid email address.');
            valid = false;
        } else {
            setEmailError('');
        }

        if (password.length < 6) {
            setPasswordError('Password must be at least 6 characters.');
            valid = false;
        } else {
            setPasswordError('');
        }

        if (!valid) {
            return;
        }

        // Try to log in.
        setLoginError('');
        setLoading(true);

        try {
            const success = await login(email, password);

            if (success) {
                showToast('Login successful. Welcome back!', 'success');
            } else {
                setLoginError('Wrong email or password.');
                showToast('Login failed.', 'error');
            }
        } catch {
            setLoginError('Something went wrong. Please try again.');
            showToast('Login failed.', 'error');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="login">
            <form onSubmit={handleSubmit} noValidate className="card">
                <h1>Welcome to TASKFLOW</h1>

                <p>Log in to manage your tasks.</p>

                <p>Demo account: demo@taskflow.com / Demo1234</p>

                <Input
                    id="email"
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={emailError}
                />

                <Input
                    id="password"
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={passwordError}
                />

                <label>
                    <input
                        type="checkbox"
                        checked={showPassword}
                        onChange={() => setShowPassword(!showPassword)}
                    />
                    Show password
                </label>

                {loginError && (
                    <p className="error" role="alert">
                        {loginError}
                    </p>
                )}

                <Button
                    type="submit"
                    text={loading ? 'Logging in...' : 'Log in'}
                    disabled={loading}
                />
            </form>
        </main>
    );
}

export default Login;
