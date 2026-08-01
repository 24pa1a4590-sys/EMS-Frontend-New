import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEmployeeById } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

function ViewEmployee() {

    const { id } = useParams();

    const [employee, setEmployee] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {

        getEmployeeById(id)
            .then((response) => {
                setEmployee(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, [id]);
    if (!employee) {
    return <h3 className="text-center mt-5">Loading...</h3>;
}

    return (
        <div>
            <div className="container mt-5">
    <div className="row justify-content-center">
        <div className="col-lg-6">
            <div className="card shadow border-0">
                <div className="card-body p-4">

            <h3 className="text-center fw-bold mb-4">
                 Employee Details
            </h3>

            <div className="row mb-3">
    <div className="col-4 fw-semibold">Name</div>
    <div className="col-8">{employee.name}</div>
</div>

<div className="row mb-3">
    <div className="col-4 fw-semibold">Email</div>
    <div className="col-8">{employee.email}</div>
</div>

<div className="row mb-3">
    <div className="col-4 fw-semibold">Department</div>
    <div className="col-8">{employee.department}</div>
</div>

<div className="row mb-3">
    <div className="col-4 fw-semibold">Salary</div>
    <div className="col-8">
        ₹{employee.salary? employee.salary.toLocaleString() : ""}
    </div>
</div>

<div className="row mb-3">
    <div className="col-4 fw-semibold">Contact</div>
    <div className="col-8">{employee.contact}</div>
</div>

<div className="row mb-3">
    <div className="col-4 fw-semibold">Status</div>
    <div className="col-8">
        {employee.status === "Active" ? (
            <span className="badge bg-success">Active</span>
        ) : (
            <span className="badge bg-danger">Inactive</span>
        )}
    </div>
</div>

           <div className="text-center mt-4">
            <button
        className="btn text-white"
        style={{ backgroundColor: "#1F4E79" }}
        onClick={() => navigate("/employees")}
    >
        Back
    </button>
</div>

        </div>
        </div>
        </div>
        </div>
        </div>
        </div>
    );
}

export default ViewEmployee;