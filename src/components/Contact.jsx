function Contact() {
    return (
        <div className="container mt-5">

            <div className="card shadow border-0">

                <div className="card-body p-4">

                    <h2 className="text-center fw-bold mb-4"
                        style={{ color: "#2d3e70" }}
                        >
                        Contact Us
                    </h2>

                    <p className="text-center fw-bold text-muted">
                        If you have any questions or suggestions, feel free to contact us.
                    </p>

                    <hr />

                    <h5 className="fw-semibold" style={{ color: "#2d3e70" }}>Email</h5>
                    <p className="text-muted mb-3">support@ems.com</p>

                    <h5 className="fw-semibold" style={{ color: "#2d3e70" }}>Phone</h5>
                    <p className="text-muted mb-3">+91 98765 43210</p>

                    <h5 className="fw-semibold" style={{ color: "#2d3e70" }}>Address</h5>
                    <p className="text-muted mb-3">Hyderabad, Telangana, India</p>

                </div>

            </div>

        </div>
    );
}

export default Contact;