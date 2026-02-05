import {useAuth} from "../../context/AuthContext.jsx";
import {useEffect, useState} from "react";
import {getProfile} from "../../services/authService.js";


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
                console.log("Profile data : ",res.data);
            } catch (err) {
                setError("Failed to load profile");
                console.log(err.response?.data?.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="text-danger">{error}</p>;

    return (
        <section className="vh-100" style={{ backgroundColor: "#eee" }}>
            <div className="container py-5 h-100">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col col-md-9 col-lg-7 col-xl-5">
                        <div
                            className="card shadow"
                            style={{ borderRadius: "15px", backgroundColor: "#ffffff" }}
                        >
                            <div className="card-body p-4 text-black">

                                {/* Header */}
                                <div className="d-flex align-items-center mb-4">
                                    <img
                                        src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-profiles/avatar-2.webp"
                                        alt="Avatar"
                                        className="rounded-circle border border-3 me-3"
                                        width="80"
                                    />
                                    <div>
                                        <h4 className="mb-0">{profile.name}</h4>
                                        <p className="text-muted mb-1">
                                            @{profile.user.username} · {profile.user.role}
                                        </p>
                                        <span className="badge bg-success">
                      {profile.loyaltyLevel} MEMBER
                    </span>
                                    </div>
                                </div>

                                <hr />

                                {/* Contact Info */}
                                <h6 className="text-uppercase fw-bold mb-3">Contact</h6>
                                <p className="mb-1">
                                    <strong>Email:</strong> {profile.email}
                                </p>
                                <p className="mb-3">
                                    <strong>Phone:</strong> {profile.phone}
                                </p>

                                <hr />

                                {/* Stats */}
                                <h6 className="text-uppercase fw-bold mb-3">Statistics</h6>
                                <div className="row text-center">
                                    <div className="col">
                                        <h5 className="fw-bold">{profile.totalOrders}</h5>
                                        <small className="text-muted">Orders</small>
                                    </div>
                                    <div className="col">
                                        <h5 className="fw-bold">${profile.totalSpent.toFixed(2)}</h5>
                                        <small className="text-muted">Total Spent</small>
                                    </div>
                                </div>

                                <hr />

                                {/* Dates */}
                                <p className="mb-1">
                                    <strong>First Order:</strong>{" "}
                                    {profile.firstOrderDate ?? "—"}
                                </p>
                                <p className="mb-4">
                                    <strong>Last Order:</strong>{" "}
                                    {profile.lastOrderDate ?? "—"}
                                </p>

                                {/* Actions */}
                                <div className="d-grid">
                                    <button className="btn btn-warning btn-lg">
                                        Edit Profile
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}