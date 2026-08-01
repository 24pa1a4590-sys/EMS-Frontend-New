import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllEmployees } from "../services/EmployeeService";
import employeeImage from "../assets/employee.png";
function Home() {

    const navigate = useNavigate();

    return (
        <div className="container py-3">

    <div className="row align-items-center">

        <div className="col-md-6">

            <h1 className="fw-bold"
                   style={{ fontSize: "55px", color: "#2d3e70" }}>
                Welcome to <br />
                <span style={{ color: "#2d3e70" }}>
                    Employee Management System
                </span>
            </h1>

            <p className="lead text-secondary mt-4">
                Manage your organization employees efficiently and effectively.
            </p>

            <button
             className="btn text-white px-4 py-2"
            style={{ backgroundColor: "#1F4E79" }}
            onClick={() => navigate("/employees")}
            >
                Get Started<span className="ms-2">→</span>
            </button>

        </div>

        <div className="col-md-6 text-center">

            <img
                src={employeeImage}
                alt="Employee"
                className="img-fluid"
                style={{ maxHeight: "400px" }}
            />

        </div>

    </div>

</div>

    )
}

export default Home;