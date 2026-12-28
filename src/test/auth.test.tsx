import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import ProtectedRoute from '../routes/ProtectedRoute';
import { useAuthStore } from '../store/authStore';

beforeEach(() => {
    useAuthStore.getState().logout(); // start every test logged out
});

describe('login and logout', () => {
    it('logs in with the demo account', async () => {
        const success = await useAuthStore.getState().login('demo@taskflow.com', 'Demo1234');
        expect(success).toBe(true);
        expect(useAuthStore.getState().token).not.toBe('');
        expect(useAuthStore.getState().user?.name).toBe('Demo User');
    });

    it('rejects a wrong password', async () => {
        const success = await useAuthStore.getState().login('demo@taskflow.com', 'wrong-password');
        expect(success).toBe(false);
        expect(useAuthStore.getState().token).toBe('');
    });

    it('logout clears the token and the user', async () => {
        await useAuthStore.getState().login('demo@taskflow.com', 'Demo1234');
        useAuthStore.getState().logout();
        expect(useAuthStore.getState().token).toBe('');
        expect(useAuthStore.getState().user).toBeNull();
    });
});

// Shows the app at a chosen address, with a protected page and a login page.
function renderAt(path: string) {
    render(
        <MemoryRouter initialEntries={[path]}>
            <Routes>
                <Route path="/login" element={<p>Login page</p>} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<p>Secret dashboard</p>} />
                </Route>
            </Routes>
        </MemoryRouter>
    );
}

describe('ProtectedRoute', () => {
    it('redirects to the login page when there is no token', () => {
        renderAt('/dashboard');
        expect(screen.getByText('Login page')).toBeInTheDocument();
        expect(screen.queryByText('Secret dashboard')).not.toBeInTheDocument();
    });

    it('shows the page when the user is logged in', () => {
        useAuthStore.setState({ token: 'abc', user: { name: 'Test', email: 'test@test.com' } });
        renderAt('/dashboard');
        expect(screen.getByText('Secret dashboard')).toBeInTheDocument();
    });
});