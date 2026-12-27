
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

  // Get logged-in user and logout function
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
      <div className="layout">
        <header className="sidebar">
          <strong>TASKFLOW</strong>

          <span className="menu-btn">
          <Button
              text="Menu"
              onClick={() => setMenuOpen(!menuOpen)}
          />
        </span>

          <nav className={menuOpen ? 'open' : ''}>
            {links.map((link) => (
                <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
            ))}

            <p>{user ? user.name : ''}</p>

            <Button
                text="Logout"
                variant="secondary"
                onClick={logout}
            />
          </nav>
        </header>

        <main>
          <Outlet />
        </main>
      </div>
  );
}

export default AppLayout;
