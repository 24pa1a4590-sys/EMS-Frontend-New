import { useState } from "react";
import { addEmployee } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";
function AddEmployee() {

     const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("");
    const [salary, setSalary] = useState("");
    const [contact, setContact] = useState("");
    const [status, setStatus] = useState("Active");

    const [errors, setErrors] = useState({
        name: "",
        email: "",
        department: "",
        salary: "",
        contact:"",
        status:""
    });

    const validateForm = () => {

    let valid = true;

    const errorsCopy = {
        name: "",
        email: "",
        department: "",
        salary: "",
        contact:"",
        status:""
    };

    if (name.trim() === "") {
        errorsCopy.name = "Name is required";
        valid = false;
    }

    if (email.trim() === "") {
        errorsCopy.email = "Email is required";
        valid = false;
    }

    if (department.trim() === "") {
        errorsCopy.department = "Department is required";
        valid = false;
    }

    if (salary === "" || salary <= 0) {
        errorsCopy.salary = "Salary must be greater than 0";
        valid = false;
    }
    if (!/^\d{10}$/.test(contact)) {
    errorsCopy.contact = "Contact number must be 10 digits";
    valid = false;
    }

    setErrors(errorsCopy);

    return valid;
};

const saveEmployee = (e) => {

    e.preventDefault();

    if (!validateForm()) {
    return;
}

    const employee = {
        name,
        email,
        department,
        salary,
        contact,
        status
    };
    

    addEmployee(employee)
        .then((response) => {
            console.log(response.data);
            alert("Employee Saved Successfully");
             navigate("/");
        })
        .catch((error) => {
            console.log(error);
        });
};
    return (
        <div className="container mt-5">

        <div className="row justify-content-center">

            <div className="col-md-6">

                <div className="card shadow">

                    <div className="card-body p-4">
            <h2 className="text-center mb-2 fw-bold">
                Add Employee</h2>

            <form onSubmit={saveEmployee}>

                <div className="mb-0.5">
    <label className="form-label fw-semibold">
        Name
    </label>
    <input
        type="text"
        className="form-control"
        value={name}
        onChange={(e) => setName(e.target.value)}
    />
    {errors.name && (
        <small className="text-danger">
            {errors.name}
        </small>
    )}
         </div>
        <br/>
                <div className=" row mb-0.5">
                    <label className="form-label fw-semibold">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        {errors.email && (
                            <small className="text-danger">
                                {errors.email}
                            </small>
                        )}
                    </div>
                <br/>
                <div className="row mb-0.5">
                    <label className="form-label fw-semibold">Department</label>
                        <input
                            type="text"
                            className="form-control"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                        />
                        {errors.department && (
                            <small className="text-danger">
                                {errors.department}
                            </small>
                        )}
                    </div>
                <br/>
                <div className="row mb-0.5">
                    <label className="form-label fw-semibold">Salary</label>
                        <input
                            type="number"
                            className="form-control"
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)}
                        />
                        {errors.salary && (
                            <small className="text-danger">
                                {errors.salary}
                            </small>
                        )}
                    </div>
                <br/>
                <div className="row mb-0.5">
                    <label className="form-label fw-semibold">Contact</label>
                        <input
                            type="text"
                            className="form-control"
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                        />
                        {errors.contact && (
                            <small className="text-danger">
                                {errors.contact}
                            </small>
                        )}
                    </div>
                <br/>
         <div className="row mb-0.5">
             <label className="form-label fw-semibold">Status</label>
             <select
                 className="form-select"
                 value={status}
                 onChange={(e) => setStatus(e.target.value)}
             >
                 <option value="Active">Active</option>
                 <option value="Inactive">Inactive</option>
             </select>
         </div>
         <br/>
                {/* ================= Action Buttons ================= */}
<div className="d-flex justify-content-center gap-2 mt-3">

    <button
        type="submit"
        onClick={saveEmployee}
        className="btn text-white px-4"
        style={{ backgroundColor: "#2d3e70" }}
    >
        Save Employee
    </button>

    <button
        type="button"
        className="btn btn-outline-secondary px-4"
        onClick={() => navigate("/employees")}
    >
        Back
    </button>

</div>
          </form>
            </div>
            </div>
            </div>
            </div>
        </div>
    );
}

export default AddEmployee;