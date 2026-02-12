import React, { useState, useEffect } from 'react';
import { getProducts, deleteProduct, createProduct, updateProduct } from '../../services/productService.js';
import MainLayout from '../../layouts/MainLayout.jsx';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalProduct, setModalProduct] = useState({ name: '', price: 0, qtyOnHand: 0, description: '', imageUrl: '' });
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await getProducts();
            setProducts(res.data);
        } catch (err) {
            console.error("Failed to fetch products", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await deleteProduct(id);
                fetchProducts();
            } catch (err) {
                alert("Failed to delete product");
            }
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await updateProduct(modalProduct.id, modalProduct);
            } else {
                await createProduct(modalProduct);
            }
            // Close modal manually if needed, or just refresh
            fetchProducts();
            // Reset form
            setModalProduct({ name: '', price: 0, qtyOnHand: 0, description: '', imageUrl: '' });
            setIsEditing(false);
        } catch (err) {
            alert("Failed to save product");
        }
    };

    const openEditModal = (product) => {
        setModalProduct(product);
        setIsEditing(true);
    };

    return (
        <MainLayout>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">Product Management</h2>
                <button className="btn btn-warning fw-bold px-4" data-bs-toggle="modal" data-bs-target="#productModal" onClick={() => {
                    setModalProduct({ name: '', price: 0, qtyOnHand: 0, description: '', imageUrl: '' });
                    setIsEditing(false);
                }}>
                    + Add Product
                </button>
            </div>

            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="px-4 py-3 border-0">Image</th>
                                    <th className="px-4 py-3 border-0">Name</th>
                                    <th className="px-4 py-3 border-0">Price</th>
                                    <th className="px-4 py-3 border-0">Stock</th>
                                    <th className="px-4 py-3 border-0 text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center py-5">Loading...</td></tr>
                                ) : products.length > 0 ? products.map(product => (
                                    <tr key={product.id} className="align-middle">
                                        <td className="px-4 py-3 border-0">
                                            <img src={product.imageUrl || 'https://via.placeholder.com/50'} alt="" width="50" height="50" className="rounded shadow-sm" style={{ objectFit: 'cover' }} />
                                        </td>
                                        <td className="px-4 py-3 border-0 fw-bold">{product.name}</td>
                                        <td className="px-4 py-3 border-0">${product.unitPrice?.toFixed(2)}</td>
                                        <td className="px-4 py-3 border-0">
                                            <span className={`badge ${product.qtyOnHand > 10 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'} px-3 py-2 rounded-pill`}>
                                                {product.qtyOnHand} units
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 border-0 text-end">
                                            <button className="btn btn-sm btn-outline-primary me-2 rounded-pill px-3" data-bs-toggle="modal" data-bs-target="#productModal" onClick={() => openEditModal(product)}>Edit</button>
                                            <button className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={() => handleDelete(product.id)}>Delete</button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan="5" className="text-center py-5">No products found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Product Modal */}
            <div className="modal fade" id="productModal" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '20px' }}>
                        <div className="modal-header border-0 pb-0">
                            <h5 className="modal-title fw-bold">{isEditing ? 'Edit Product' : 'Add New Product'}</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div className="modal-body p-4">
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-muted text-uppercase">Product Name</label>
                                    <input type="text" className="form-control border-0 bg-light p-3" value={modalProduct.name} onChange={e => setModalProduct({ ...modalProduct, name: e.target.value })} required />
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <label className="form-label small fw-bold text-muted text-uppercase">Price ($)</label>
                                        <input type="number" step="0.01" className="form-control border-0 bg-light p-3" value={modalProduct.unitPrice} onChange={e => setModalProduct({ ...modalProduct, price: parseFloat(e.target.value) })} required />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <label className="form-label small fw-bold text-muted text-uppercase">Stock Quantity</label>
                                        <input type="number" className="form-control border-0 bg-light p-3" value={modalProduct.qtyOnHand} onChange={e => setModalProduct({ ...modalProduct, qtyOnHand: parseInt(e.target.value) })} required />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-muted text-uppercase">Image URL</label>
                                    <input type="text" className="form-control border-0 bg-light p-3" value={modalProduct.imageUrl} onChange={e => setModalProduct({ ...modalProduct, imageUrl: e.target.value })} placeholder="https://example.com/image.jpg" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-muted text-uppercase">Description</label>
                                    <textarea className="form-control border-0 bg-light p-3" rows="3" value={modalProduct.description} onChange={e => setModalProduct({ ...modalProduct, description: e.target.value })}></textarea>
                                </div>
                            </div>
                            <div className="modal-footer border-0 pt-0">
                                <button type="button" className="btn btn-light px-4" data-bs-dismiss="modal">Cancel</button>
                                <button type="submit" className="btn btn-warning px-4 fw-bold" data-bs-dismiss="modal">Save Product</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .bg-success-subtle { backgroundColor: #d1e7dd; }
                .bg-danger-subtle { backgroundColor: #f8d7da; }
                .table-hover tbody tr:hover { backgroundColor: #f8f9fa; }
            ` }} />
        </MainLayout>
    );
};

export default AdminProducts;
