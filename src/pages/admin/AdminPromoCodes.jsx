import React, { useState, useEffect } from 'react';
import { getPromoCodes, createPromoCode, deletePromoCode } from '../../services/promoCodeService.js';
import MainLayout from '../../layouts/MainLayout.jsx';

const AdminPromoCodes = () => {
    const [promoCodes, setPromoCodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newPromo, setNewPromo] = useState({ code: '', discountValue: 0, expirationDate: '' });

    useEffect(() => {
        fetchPromoCodes();
    }, []);

    const fetchPromoCodes = async () => {
        setLoading(true);
        try {
            const res = await getPromoCodes();
            setPromoCodes(res.data);
        } catch (err) {
            console.error("Failed to fetch promo codes", err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await createPromoCode(newPromo);
            fetchPromoCodes();
            setNewPromo({ code: '', discountValue: 0, expirationDate: '' });
        } catch (err) {
            alert("Failed to create promo code");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            try {
                await deletePromoCode(id, true);
                fetchPromoCodes();
            } catch (err) {
                alert("Failed to delete");
            }
        }
    };

    return (
        <MainLayout>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">Promo Codes</h2>
                <button className="btn btn-warning fw-bold px-4" data-bs-toggle="collapse" data-bs-target="#addPromoCollapse">
                    + New Code
                </button>
            </div>

            <div className="collapse mb-4" id="addPromoCollapse">
                <div className="card border-0 shadow-sm p-4" style={{ borderRadius: '15px' }}>
                    <form onSubmit={handleCreate} className="row g-3 align-items-end">
                        <div className="col-md-4">
                            <label className="form-label small fw-bold text-muted">CODE</label>
                            <input type="text" className="form-control" value={newPromo.code} onChange={e => setNewPromo({ ...newPromo, code: e.target.value.toUpperCase() })} required />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label small fw-bold text-muted">DISCOUNT (%)</label>
                            <input type="number" className="form-control" value={newPromo.discountValue} onChange={e => setNewPromo({ ...newPromo, discountValue: parseFloat(e.target.value) })} required />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label small fw-bold text-muted">EXPIRY DATE</label>
                            <input type="date" className="form-control" value={newPromo.expirationDate} onChange={e => setNewPromo({ ...newPromo, expirationDate: e.target.value })} required />
                        </div>
                        <div className="col-md-2">
                            <button type="submit" className="btn btn-warning w-100 fw-bold">Create</button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="row g-4">
                {loading ? (
                    <div className="col-12 text-center py-5">Loading...</div>
                ) : promoCodes.length > 0 ? promoCodes.map(promo => (
                    <div key={promo.id} className="col-md-6 col-lg-4">
                        <div className="card border-0 shadow-sm h-100 position-relative" style={{ borderRadius: '15px' }}>
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <h3 className="fw-bold text-warning mb-0">{promo.code}</h3>
                                    <button className="btn btn-sm btn-outline-danger border-0" onClick={() => handleDelete(promo.id)}>
                                        <i className="bi bi-trash"></i> Delete
                                    </button>
                                </div>
                                <h4 className="fw-bold mb-2">{promo.discountValue}% OFF</h4>
                                <p className="text-muted mb-0 small">Expires on: {promo.expirationDate || 'Never'}</p>
                            </div>
                            <div className="card-footer bg-transparent border-0 pt-0 pb-4 px-4 text-center">
                                <span className="badge bg-light text-dark border w-100 py-2">
                                    Active Code
                                </span>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-12 text-center py-5">No promo codes found.</div>
                )}
            </div>
        </MainLayout>
    );
};

export default AdminPromoCodes;
