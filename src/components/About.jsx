function About() {
    return (
        <div className="container mt-5">

            <div className="card shadow border-0">

                <div className="card-body p-4">

                    <h2 className="text-center fw-bold mb-4"
                        style={{ color: "#2d3e70" }}
                        >
                        About Employee Management System
                    </h2>

                    <p className="text-center text-muted">
                        Employee Management System (EMS) is a web application
                        developed to simplify employee management within an organization.
                    </p>

                    <hr />

                    <h4 className="fw-semibold" style={{ color: "#2d3e70" }}>
                        Technologies Used
                        </h4>

                    <ul>
                        <li>React.js</li>
                        <li>Spring Boot</li>
                        <li>REST API</li>
                        <li>H2 Database</li>
                        <li>Bootstrap 5</li>
                    </ul>

                    <h4 className="mt-4 fw-semibold" style={{ color: "#2d3e70" }}>
                        Features
                        </h4>

                    <ul>
                        <li>Add Employee</li>
                        <li>View Employee</li>
                        <li>Edit Employee</li>
                        <li>Delete Employee</li>
                        <li>Search Employees</li>
                        <li>Sort Employees</li>
                        <li>Pagination</li>
                    </ul>

                </div>

            </div>

        </div>
    );
}

export default About;