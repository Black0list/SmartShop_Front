import React, { useState, useEffect } from 'react';
import { getProducts } from '../../services/productService.js';
import MainLayout from '../../layouts/MainLayout.jsx';
import { useCart } from '../../context/CartContext.jsx';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await getProducts();
                setProducts(res.data);
            } catch (err) {
                setError("Failed to fetch products. You might need to be an ADMIN to see them currently based on the backend API structure.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) return (
        <MainLayout>
            <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
                <div className="spinner-border text-warning" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        </MainLayout>
    );

    return (
        <MainLayout>
            <div className="mb-5">
                <h2 className="fw-bold text-dark">Discover our Products</h2>
                <p className="text-muted">High quality products for your smart shop.</p>
            </div>

            {error && <div className="alert alert-info shadow-sm">{error}</div>}

            <div className="row g-4">
                {products.length > 0 ? products.map(product => (
                    <div key={product.id} className="col-12 col-md-6 col-lg-4 col-xl-3">
                        <div className="card h-100 border-0 shadow-sm hover-shadow transition-all" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                            <div className="position-relative">
                                <img
                                    src={product.imageUrl || "https://via.placeholder.com/300x200?text=No+Image"}
                                    className="card-img-top"
                                    alt={product.name}
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />
                                <div className="position-absolute top-0 end-0 m-3">
                                    <span className="badge bg-warning text-dark fw-bold px-3 py-2 rounded-pill shadow-sm">
                                        ${product.unitPrice?.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                            <div className="card-body d-flex flex-column p-4">
                                <h5 className="card-title fw-bold mb-2">{product.name}</h5>
                                <p className="card-text text-muted small flex-grow-1">
                                    {product.description || "No description available for this product."}
                                </p>
                                <div className="mt-3 d-flex justify-content-between align-items-center">
                                    <span className={`small fw-bold ${product.qtyOnHand > 0 ? 'text-success' : 'text-danger'}`}>
                                        {product.qtyOnHand > 0 ? `${product.qtyOnHand} in stock` : 'Out of stock'}
                                    </span>
                                    <button
                                        className="btn btn-dark rounded-pill px-4 btn-sm fw-bold"
                                        onClick={() => addToCart(product)}
                                        disabled={product.qtyOnHand <= 0}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-12 text-center py-5">
                        <h3 className="text-muted">No products found.</h3>
                    </div>
                )}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .hover-shadow:hover {
                    box-shadow: 0 1rem 3rem rgba(0,0,0,.1) !important;
                    transform: translateY(-5px);
                }
                .transition-all {
                    transition: all 0.3s ease;
                }
            ` }} />
        </MainLayout>
    );
};

export default Shop;
