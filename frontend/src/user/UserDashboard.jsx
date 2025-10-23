import React, { useState, useEffect, useCallback } from 'react';
import UserHome from './UserHome';
import UserProfile from './UserProfile';

const UserDashboard = () => {
    const PAGES = {
        Home: UserHome,
        Profile: UserProfile,
        Food: () => <div>Food Tracking Page</div>,
    };
    const DEFAULT_KEY = 'Home';

    const getInitialPageKey = () => {
        const hash = window.location.hash.substring(1);
        return PAGES.hasOwnProperty(hash) ? hash : DEFAULT_KEY;
    };

    const [activePageKey, setActivePageKey] = useState(getInitialPageKey);
    const handleNavigation = useCallback((key) => {
        window.location.hash = key;
        setActivePageKey(key); 
    }, []);

    useEffect(() => {
        const updatePage = () => setActivePageKey(getInitialPageKey());
        
        window.addEventListener('hashchange', updatePage);
        return () => window.removeEventListener('hashchange', updatePage);
    }, []); 
    const handleLogout = () => {
        localStorage.clear();
        window.location.hash = ''; 
        console.log("Logged out!");
    };

    const CurrentComponent = PAGES[activePageKey];

    return (
        <>
            <section>
                <div>
                    <ul>
                        {Object.keys(PAGES).map(key => (
                            <li 
                                key={key}
                                onClick={() => handleNavigation(key)}
                                style={{ fontWeight: activePageKey === key ? 'bold' : 'normal', cursor: 'pointer' }}
                            >
                                {key}
                            </li>
                        ))}
                        <li 
                            onClick={()=>{location.href="/login"}}
                            style={{ cursor: 'pointer' }}
                        >
                            Logout
                        </li>
                    </ul>
                </div>
                <div>
                    {CurrentComponent ? <CurrentComponent /> : <div>Page not found.</div>}
                </div>
            </section>
        </>
    );
};

export default UserDashboard;