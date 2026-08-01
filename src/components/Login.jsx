import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        if (
        email === "admin@gmail.com" &&
        password === "admin123"
    ) {
        navigate("/employees");
    } else {
        alert("Invalid Email or Password");
    }
    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow border-0">

                        <div className="card-body p-4">

                            <h2 className="text-center fw-bold mb-4"
                               style={{ color: "#2d3e70" }}
                            >
                                Login
                            </h2>

                            <form onSubmit={handleLogin}>

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        Email
                                        </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">Password</label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />

                                </div>

                                <div className="form-check mb-3">

                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                    />

                                    <label className="form-check-label">
                                        Remember Me
                                    </label>

                                </div>
                                <button
                                 type="submit"
                                className="btn text-white w-100"
                                style={{ backgroundColor: "#2d3e70" }}
                                >
                               Login
                           </button>
                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Login;