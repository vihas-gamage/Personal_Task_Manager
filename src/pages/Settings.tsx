import Button from '../components/common/Button';
import Select from '../components/common/Select';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';

const themeOptions = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
];

function Settings() {
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    const theme = useThemeStore((state) => state.theme);
    const setTheme = useThemeStore((state) => state.setTheme);

    return (
        <div>
            <h1>Settings</h1>

            <section className="card">
                <h2>Profile</h2>
                <p>Name: {user ? user.name : ''}</p>
                <p>Email: {user ? user.email : ''}</p>
            </section>

            <section className="card">
                <h2>Display</h2>
                <Select
                    id="theme"
                    label="Theme"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value === 'dark' ? 'dark' : 'light')}
                    options={themeOptions}
                />
            </section>

            <section className="card">
                <h2>About TASKFLOW</h2>
                <p>A personal task manager made for a university coursework.</p>
                <p>
                    Login is a simulation. Task changes are kept only while the app is open, so a refresh
                    brings back the original tasks.
                </p>
            </section>

            <Button text="Logout" variant="secondary" onClick={logout} />
        </div>
    );
}

export default Settings;