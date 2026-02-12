import { useAuth } from "../../context/AuthContext.jsx";
import { useEffect, useState } from "react";
import { getProfile } from "../../services/authService.js";
import MainLayout from "../../layouts/MainLayout.jsx";


export default function Profile() {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await getProfile();
                setProfile(res.data);
                console.log("Profile data : ", res.data);
            } catch (err) {
                setError("Failed to load profile");
                console.log(err.response?.data?.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return (
        <MainLayout>
            <div className="d-flex justify-content-center align-items-center py-5">
                <div className="spinner-border text-warning" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        </MainLayout>
    );

    if (error) return (
        <MainLayout>
            <div className="alert alert-danger">{error}</div>
        </MainLayout>
    );

    return (
        <MainLayout>
            <section className="py-4">
                <div className="row d-flex justify-content-center">
                    <div className="col col-lg-8 col-xl-6">
                        <div
                            className="card border-0 shadow-sm"
                            style={{ borderRadius: "20px", backgroundColor: "#ffffff" }}
                        >
                            <div className="card-body p-5">
                                {/* Header */}
                                <div className="d-flex align-items-center mb-4">
                                    <div className="position-relative">
                                        <img
                                            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-2.webp"
                                            alt="Avatar"
                                            className="rounded-circle border border-4 border-warning shadow-sm me-4"
                                            width="100"
                                            height="100"
                                            style={{ objectFit: 'cover' }}
                                        />
                                        <span className="position-absolute bottom-0 end-0 badge rounded-pill bg-success border border-white p-2">
                                            <span className="visually-hidden">Online</span>
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="fw-bold mb-1">{profile.name}</h3>
                                        <p className="text-muted mb-2">
                                            <i className="bi bi-person-fill me-1"></i>
                                            @{profile.user.username} · <span className="badge bg-light text-dark border">{profile.user.role}</span>
                                        </p>
                                        <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold">
                                            <i className="bi bi-star-fill me-1"></i>
                                            {profile.loyaltyLevel} MEMBER
                                        </span>
                                    </div>
                                </div>

                                <hr className="my-4 opacity-10" />

                                {/* Contact Info */}
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <h6 className="text-uppercase small fw-bold text-muted mb-3">Contact Information</h6>
                                        <p className="mb-2">
                                            <i className="bi bi-envelope me-2 text-warning"></i>
                                            <strong>Email:</strong><br />
                                            <span className="text-muted ms-4">{profile.email}</span>
                                        </p>
                                        <p className="mb-0">
                                            <i className="bi bi-telephone me-2 text-warning"></i>
                                            <strong>Phone:</strong><br />
                                            <span className="text-muted ms-4">{profile.phone}</span>
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <h6 className="text-uppercase small fw-bold text-muted mb-3">Shop Statistics</h6>
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="bg-warning-subtle p-3 rounded-4 me-3">
                                                <i className="bi bi-bag-check fs-4 text-warning"></i>
                                            </div>
                                            <div>
                                                <h5 className="fw-bold mb-0">{profile.totalOrders}</h5>
                                                <small className="text-muted">Total Orders</small>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <div className="bg-success-subtle p-3 rounded-4 me-3">
                                                <i className="bi bi-currency-dollar fs-4 text-success"></i>
                                            </div>
                                            <div>
                                                <h5 className="fw-bold mb-0">${profile.totalSpent.toFixed(2)}</h5>
                                                <small className="text-muted">Total Spent</small>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <hr className="my-4 opacity-10" />

                                {/* Dates */}
                                <div className="row bg-light rounded-4 p-3 mx-0">
                                    <div className="col-6 text-center border-end">
                                        <small className="text-muted d-block mb-1">First Order</small>
                                        <span className="fw-semibold">{profile.firstOrderDate ?? "—"}</span>
                                    </div>
                                    <div className="col-6 text-center">
                                        <small className="text-muted d-block mb-1">Last Order</small>
                                        <span className="fw-semibold">{profile.lastOrderDate ?? "—"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style dangerouslySetInnerHTML={{
                __html: `
                .bg-warning-subtle { background-color: #fff3cd; }
                .bg-success-subtle { background-color: #d1e7dd; }
                .opacity-10 { opacity: 0.1; }
            ` }} />
        </MainLayout>
    );
}