import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Button from '../common/Button';

// The sidebar menu and the page area. Every page is shown inside <Outlet />.
const links = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/tasks', label: 'All Tasks' },
  { path: '/settings', label: 'Settings' },
];

function AppLayout() {
  // true when the menu is open on a small screen
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="layout">
      <header className="sidebar">
        <strong>TASKFLOW</strong>
        <span className="menu-btn">
          <Button text="Menu" onClick={toggleMenu} expanded={menuOpen} />
        </span>
        <nav className={menuOpen ? 'open' : ''}>
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
