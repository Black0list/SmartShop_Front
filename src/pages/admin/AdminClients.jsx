import React, { useState, useEffect } from 'react';
import { getClients, deleteClient } from '../../services/clientService.js';
import MainLayout from '../../layouts/MainLayout.jsx';

const AdminClients = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        setLoading(true);
        try {
            const res = await getClients();
            setClients(res.data);
        } catch (err) {
            console.error("Failed to fetch clients", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this client?")) {
            try {
                await deleteClient(id);
                fetchClients();
            } catch (err) {
                alert("Failed to delete client");
            }
        }
    };

    return (
        <MainLayout>
            <div className="mb-4">
                <h2 className="fw-bold">Client Management</h2>
                <p className="text-muted">Manage your registered customers.</p>
            </div>

            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="px-4 py-3 border-0">Name</th>
                                    <th className="px-4 py-3 border-0">Email</th>
                                    <th className="px-4 py-3 border-0">Phone</th>
                                    <th className="px-4 py-3 border-0">Loyalty Level</th>
                                    <th className="px-4 py-3 border-0 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center py-5">Loading...</td></tr>
                                ) : clients.length > 0 ? clients.map(client => (
                                    <tr key={client.id} className="align-middle">
                                        <td className="px-4 py-3 border-0 fw-bold">{client.name}</td>
                                        <td className="px-4 py-3 border-0">{client.email}</td>
                                        <td className="px-4 py-3 border-0">{client.phone}</td>
                                        <td className="px-4 py-3 border-0">
                                            <span className="badge bg-primary-subtle text-primary-emphasis px-3 py-2 rounded-pill">
                                                {client.loyaltyLevel || 'STANDARD'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 border-0 text-end">
                                            <button className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={() => handleDelete(client.id)}>Remove</button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="5" className="text-center py-5">No clients found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default AdminClients;
