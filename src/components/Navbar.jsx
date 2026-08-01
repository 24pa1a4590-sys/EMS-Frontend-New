function Navbar() {
    return (
        <nav
           className="navbar navbar-expand-lg navbar-dark"
           style={{ backgroundColor: "#2d3e70" }}
        >
            <div className="container">

                <a className="navbar-brand fw-bold" 
                href="/">
                    EMS
                </a>

                <div className="navbar-nav ms-auto gap-2">

                    <a className="nav-link" href="/">
                        Home
                    </a>
                    <a className="nav-link" href="/employees">
                        Employees
                    </a>

                    <a className="nav-link" href="/about">
                       About
                    </a>
                    <a className="nav-link" href="/contact">
                      Contact
                    </a>
                    <button
                       className="btn btn-light btn-sm ms-3"
                       onClick={() => window.location.href="/login"}
                       style={{
                         color: "#6f42c1",
                         fontWeight: "bold"
                         }}
                        >
                       Login
                       </button>

                </div>

            </div>
        </nav>
    );
}

export default Navbar;