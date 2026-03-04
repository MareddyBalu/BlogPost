import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header = ({ toggleTheme, isDarkMode }) => {
    return (
        <header className="header glass-panel animate-slide-up">
            <div className="container header-container">
                <Link to="/" className="logo">
                    <span className="logo-icon">✨</span>
                    <span className="logo-text text-gradient">Antigravity</span>
                </Link>

                <nav className="nav">
                    <ul className="nav-list">
                        <li>
                            <NavLink
                                to="/articles"
                                className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
                            >
                                Articles
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/about"
                                className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
                            >
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/newsletter"
                                className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
                            >
                                Newsletter
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                <button className="theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}>
                    {isDarkMode ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="5"></circle>
                            <line x1="12" y1="1" x2="12" y2="3"></line>
                            <line x1="12" y1="21" x2="12" y2="23"></line>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                            <line x1="1" y1="12" x2="3" y2="12"></line>
                            <line x1="21" y1="12" x2="23" y2="12"></line>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                    )}
                </button>
            </div>
        </header>
    );
};

export default Header;
