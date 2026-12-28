import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Button from '../common/Button';
import { useAuthStore } from '../../store/authStore';

const links = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/tasks', label: 'All Tasks' },
    { path: '/my-day', label: 'My Day' },
    { path: '/upcoming', label: 'Upcoming' },
    { path: '/categories', label: 'Categories' },
    { path: '/completed', label: 'Completed' },
    { path: '/settings', label: 'Settings' },
];

function AppLayout() {
    const [menuOpen, setMenuOpen] = useState(false);
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    // Moves keyboard focus to the main content, skipping the menu.
    function skipToMain() {
        const main = document.getElementById('main-content');
        if (main) {
            main.focus();
        }
    }

    return (
        <div className="layout">
            {/* A button, not a link: this app uses # in addresses for routing. */}
            <button type="button" className="skip-link" onClick={skipToMain}>
                Skip to main content
            </button>

            <header className="sidebar">
                <strong>TASKFLOW</strong>
                <span className="menu-btn">
          <Button text="Menu" onClick={() => setMenuOpen(!menuOpen)} expanded={menuOpen} />
        </span>
                <nav aria-label="Main menu" className={menuOpen ? 'open' : ''}>
                    {links.map((link) => (
                        <NavLink key={link.path} to={link.path} onClick={() => setMenuOpen(false)}>
                            {link.label}
                        </NavLink>
                    ))}
                    <p>{user ? user.name : ''}</p>
                    <Button text="Logout" variant="secondary" onClick={logout} />
                </nav>
            </header>

            <main id="main-content" tabIndex={-1}>
                <Outlet />
            </main>
        </div>
    );
}

export default AppLayout;