import React from 'react';
import Navbar from '../components/Navbar';

const MainLayout = ({ children, activeSection }) => {
    return (
        <div className="portfolio-shell">
            <Navbar active={activeSection} />
            <div className="portfolio-content">
                <main>{children}</main>
            </div>
        </div>
    );
};

export default MainLayout;
