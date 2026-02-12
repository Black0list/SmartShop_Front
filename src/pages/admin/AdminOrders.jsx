import React, { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus, getOrder } from '../../services/orderService.js';
import MainLayout from '../../layouts/MainLayout.jsx';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await getOrders();
            // Assuming Page<OrderResponseDTO> structure
            setOrders(res.data.content || res.data);
        } catch (err) {
            console.error("Failed to fetch orders", err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await updateOrderStatus(id, status);
            fetchOrders();
        } catch (err) {
            alert("Failed to update status");
        }
    };

    const viewOrderDetails = async (id) => {
        try {
            const res = await getOrder(id);
            setSelectedOrder(res.data);
        } catch (err) {
            alert("Failed to fetch order details");
        }
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'PENDING': return 'bg-warning-subtle text-warning-emphasis';
            case 'COMPLETED': return 'bg-success-subtle text-success-emphasis';
            case 'CANCELLED': return 'bg-danger-subtle text-danger-emphasis';
            case 'SHIPPED': return 'bg-info-subtle text-info-emphasis';
            default: return 'bg-secondary-subtle text-secondary-emphasis';
        }
    };

    return (
        <MainLayout>
            <div className="mb-4">
                <h2 className="fw-bold">Order Management</h2>
                <p className="text-muted">Track and manage customer orders.</p>
            </div>

            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="px-4 py-3 border-0">Order ID</th>
                                    <th className="px-4 py-3 border-0">Client</th>
                                    <th className="px-4 py-3 border-0">Total</th>
                                    <th className="px-4 py-3 border-0">Status</th>
                                    <th className="px-4 py-3 border-0">Date</th>
                                    <th className="px-4 py-3 border-0 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="6" className="text-center py-5">Loading...</td></tr>
                                ) : orders.length > 0 ? orders.map(order => (
                                    <tr key={order.id} className="align-middle">
                                        <td className="px-4 py-3 border-0 fw-bold">#{order.id}</td>
                                        <td className="px-4 py-3 border-0">{order.clientName || `Client ${order.clientId}`}</td>
                                        <td className="px-4 py-3 border-0 fw-bold">${order.totalAmount?.toFixed(2)}</td>
                                        <td className="px-4 py-3 border-0">
                                            <span className={`badge ${getStatusBadgeClass(order.status)} px-3 py-2 rounded-pill`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 border-0 text-muted">{order.orderDate || 'N/A'}</td>
                                        <td className="px-4 py-3 border-0 text-end">
                                            <div className="dropdown">
                                                <button className="btn btn-sm btn-link text-dark dropdown-toggle no-caret" data-bs-toggle="dropdown">
                                                    Manage
                                                </button>
                                                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0" style={{ borderRadius: '12px' }}>
                                                    <li><button className="dropdown-item" onClick={() => viewOrderDetails(order.id)} data-bs-toggle="modal" data-bs-target="#orderModal">View Details</button></li>
                                                    <li><hr className="dropdown-divider" /></li>
                                                    <li><button className="dropdown-item text-success" onClick={() => handleStatusUpdate(order.id, 'COMPLETED')}>Mark Completed</button></li>
                                                    <li><button className="dropdown-item text-info" onClick={() => handleStatusUpdate(order.id, 'SHIPPED')}>Mark Shipped</button></li>
                                                    <li><button className="dropdown-item text-danger" onClick={() => handleStatusUpdate(order.id, 'CANCELLED')}>Cancel Order</button></li>
                                                </ul>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="6" className="text-center py-5">No orders found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Order Details Modal */}
            <div className="modal fade" id="orderModal" tabIndex="-1">
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '20px' }}>
                        <div className="modal-header border-0 pb-0">
                            <h5 className="modal-title fw-bold">Order Details #{selectedOrder?.id}</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body p-4">
                            {selectedOrder ? (
                                <div>
                                    <div className="row mb-4">
                                        <div className="col-md-6">
                                            <p className="text-muted small fw-bold text-uppercase mb-1">Customer Info</p>
                                            <p className="mb-0 fw-bold">{selectedOrder.clientName}</p>
                                            <p className="mb-0">{selectedOrder.clientEmail}</p>
                                        </div>
                                        <div className="col-md-6 text-md-end">
                                            <p className="text-muted small fw-bold text-uppercase mb-1">Order Date</p>
                                            <p className="mb-0">{selectedOrder.orderDate}</p>
                                            <span className={`badge ${getStatusBadgeClass(selectedOrder.status)} px-3 py-1 rounded-pill`}>
                                                {selectedOrder.status}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="table-responsive">
                                        <table className="table">
                                            <thead className="table-light">
                                                <tr>
                                                    <th>Product</th>
                                                    <th className="text-center">Qty</th>
                                                    <th className="text-end">Price</th>
                                                    <th className="text-end">Total</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {selectedOrder.items?.map(item => (
                                                    <tr key={item.id}>
                                                        <td>{item.productName}</td>
                                                        <td className="text-center">{item.quantity}</td>
                                                        <td className="text-end">${item.unitPrice?.toFixed(2)}</td>
                                                        <td className="text-end fw-bold">${(item.quantity * item.unitPrice).toFixed(2)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                            <tfoot>
                                                <tr>
                                                    <td colSpan="3" className="text-end fw-bold">Total Amount</td>
                                                    <td className="text-end fw-bold text-warning h5">${selectedOrder.totalAmount?.toFixed(2)}</td>
                                                </tr>
                                            </tfoot>
                                        </table>
                                    </div>
                                </div>
                            ) : <p>Loading details...</p>}
                        </div>
                        <div className="modal-footer border-0 pt-0">
                            <button type="button" className="btn btn-light px-4" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .bg-warning-subtle { backgroundColor: #fff3cd; color: #664d03; }
                .bg-success-subtle { backgroundColor: #d1e7dd; color: #0f5132; }
                .bg-danger-subtle { backgroundColor: #f8d7da; color: #842029; }
                .bg-info-subtle { backgroundColor: #cff4fc; color: #055160; }
                .no-caret::after { display: none; }
            ` }} />
        </MainLayout>
    );
};

export default AdminOrders;
