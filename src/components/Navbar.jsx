import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
            <div className="container">
                <Link className="navbar-brand fw-bold text-warning fs-3" to="/">
                    SmartShop
                </Link>
                <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        {user?.role === 'ADMIN' && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link px-3" to="/shop">Shop (Admin View)</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle px-3" href="#" id="adminDropdown" role="button" data-bs-toggle="dropdown">
                                        Admin Panel
                                    </a>
                                    <ul className="dropdown-menu border-0 shadow-lg mt-2" style={{ borderRadius: '12px' }}>
                                        <li><Link className="dropdown-item py-2" to="/admin/products">Products</Link></li>
                                        <li><Link className="dropdown-item py-2" to="/admin/orders">Orders</Link></li>
                                        <li><Link className="dropdown-item py-2" to="/admin/clients">Clients</Link></li>
                                        <li><Link className="dropdown-item py-2" to="/admin/promocodes">Promo Codes</Link></li>
                                    </ul>
                                </li>
                            </>
                        )}
                    </ul>
                    <ul className="navbar-nav align-items-center">
                        {user?.role === 'ADMIN' && (
                            <li className="nav-item me-3">
                                <Link className="nav-link position-relative px-3" to="/cart">
                                    <i className="bi bi-cart3 fs-5"></i>
                                    {cartCount > 0 && (
                                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
                                            {cartCount}
                                        </span>
                                    )}
                                    <span className="ms-1">Cart</span>
                                </Link>
                            </li>
                        )}
                        {user ? (
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                                    <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-2.webp" width="32" height="32" className="rounded-circle me-2" alt="" />
                                    <span>{user.username || 'Account'}</span>
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg mt-2" style={{ borderRadius: '12px' }}>
                                    <li><Link className="dropdown-item py-2" to="/profile">My Profile</Link></li>
                                    {user.role === 'ADMIN' && (
                                        <li><Link className="dropdown-item py-2" to="/profile">My Orders</Link></li>
                                    )}
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><button className="dropdown-item py-2 text-danger" onClick={handleLogout}>Logout</button></li>
                                </ul>
                            </li>
                        ) : (
                            <li className="nav-item">
                                <Link className="btn btn-warning fw-bold px-4 rounded-pill" to="/login">Login</Link>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
