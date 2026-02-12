import React from 'react';
import { useCart } from '../../context/CartContext.jsx';
import MainLayout from '../../layouts/MainLayout.jsx';
import { createOrder } from '../../services/orderService.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNavigate, Link } from 'react-router-dom';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleCheckout = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const orderData = {
                clientId: user.id, // Assuming user ID is the client ID for now
                items: cartItems.map(item => ({
                    productId: item.id,
                    quantity: item.quantity
                })),
                totalAmount: cartTotal
            };

            await createOrder(orderData);
            alert("Order placed successfully!");
            clearCart();
            navigate('/profile');
        } catch (err) {
            console.error(err);
            alert("Failed to place order. Note: The backend currently maps this to /api/admin/orders, which may require ADMIN role.");
        }
    };

    if (cartItems.length === 0) {
        return (
            <MainLayout>
                <div className="text-center py-5">
                    <h2 className="fw-bold mb-4">Your Cart is Empty</h2>
                    <p className="text-muted mb-4">Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/shop" className="btn btn-warning fw-bold px-5 py-3 rounded-pill shadow-sm">
                        Start Shopping
                    </Link>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <h2 className="fw-bold mb-4">Shopping Cart</h2>
            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3 border-0">Product</th>
                                            <th className="px-4 py-3 border-0">Price</th>
                                            <th className="px-4 py-3 border-0">Quantity</th>
                                            <th className="px-4 py-3 border-0 text-end">Total</th>
                                            <th className="px-4 py-3 border-0"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cartItems.map(item => (
                                            <tr key={item.id}>
                                                <td className="px-4 py-3 border-0">
                                                    <div className="d-flex align-items-center">
                                                        <img src={item.imageUrl || 'https://via.placeholder.com/50'} alt="" width="50" height="50" className="rounded me-3" style={{ objectFit: 'cover' }} />
                                                        <span className="fw-bold">{item.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 border-0">${item.unitPrice?.toFixed(2)}</td>
                                                <td className="px-4 py-3 border-0" style={{ width: '150px' }}>
                                                    <div className="input-group input-group-sm border rounded-pill overflow-hidden">
                                                        <button className="btn btn-light border-0" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                                        <input type="text" className="form-control border-0 text-center bg-transparent" value={item.quantity} readOnly />
                                                        <button className="btn btn-light border-0" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 border-0 text-end fw-bold">${(item.unitPrice * item.quantity).toFixed(2)}</td>
                                                <td className="px-4 py-3 border-0 text-end">
                                                    <button className="btn btn-link text-danger p-0" onClick={() => removeFromCart(item.id)}>
                                                        Remove
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm p-4" style={{ borderRadius: '15px' }}>
                        <h5 className="fw-bold mb-4">Order Summary</h5>
                        <div className="d-flex justify-content-between mb-2">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span>Shipping</span>
                            <span className="text-success">Free</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between mb-4">
                            <span className="fw-bold h5">Total</span>
                            <span className="fw-bold h5 text-warning">${cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="btn btn-warning w-100 py-3 fw-bold rounded-pill shadow-sm mb-3" onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>
                        <Link to="/shop" className="btn btn-light w-100 py-3 fw-bold rounded-pill">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Cart;
