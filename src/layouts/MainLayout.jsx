import React from 'react';
import Navbar from '../components/Navbar.jsx';

const MainLayout = ({ children }) => {
    return (
        <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: "#f8f9fa" }}>
            <Navbar />
            <main className="flex-grow-1 container py-4">
                {children}
            </main>
            <footer className="py-4 bg-white border-top mt-auto">
                <div className="container text-center text-muted">
                    <p className="mb-0">&copy; {new Date().getFullYear()} SmartShop. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
