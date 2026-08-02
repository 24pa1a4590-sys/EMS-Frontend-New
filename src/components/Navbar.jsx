import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav
            className="navbar navbar-expand-lg navbar-dark"
            style={{ backgroundColor: "#2d3e70" }}
        >
            <div className="container">

                <Link className="navbar-brand fw-bold" to="/">
                    EMS
                </Link>

                <div className="navbar-nav ms-auto gap-2">

                    <Link className="nav-link" to="/">
                        Home
                    </Link>

                    <Link className="nav-link" to="/employees">
                        Employees
                    </Link>

                    <Link className="nav-link" to="/about">
                        About
                    </Link>

                    <Link className="nav-link" to="/contact">
                        Contact
                    </Link>

                    <Link
                        className="btn btn-light btn-sm ms-3"
                        to="/login"
                        style={{
                            color: "#6f42c1",
                            fontWeight: "bold"
                        }}
                    >
                        Login
                    </Link>

                </div>

            </div>
        </nav>
    );
}

export default Navbar;