import {useState} from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";


export default function Login() {
    const { login, loading } = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const result = await login({ username, password });

        if (!result.success) {
            setError(result.message); // display the error
        } else {
            navigate("/profile");
        }
    };

    return (
        <section className="vh-100">
            <div className="container-fluid h-100">
                <div className="row d-flex align-items-center justify-content-center h-100">
                    <div className="col-lg-6 d-none d-lg-block">
                        <img
                            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
                            className="img-fluid"
                            alt="Login"
                        />
                    </div>

                    <div className="col-md-8 col-lg-6 col-xl-4">
                        <h2 className="text-warning text-center fw-bold">Login into SmartShop</h2>
                        <form onSubmit={handleSubmit}>
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}
                            <div className="mb-4 border-4">
                                <input type="text" onChange={e => setUsername(e.target.value)} className="form-control" placeholder="Username" />
                            </div>

                            <div className="mb-3">
                                <input type="password" onChange={e => setPassword(e.target.value)} className="form-control" placeholder="Password" />
                            </div>

                            <button type="submit" className="btn btn-warning w-100" disabled={loading}>{loading ? "Logging ..." : "login"}</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}