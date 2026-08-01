import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getEmployeeById,
  updateEmployee
} from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

function EditEmployee() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {

    getEmployeeById(id)
      .then((response) => {

        setName(response.data.name);
        setEmail(response.data.email);
        setDepartment(response.data.department);
        setSalary(response.data.salary);
        setContact(response.data.contact);
        setStatus(response.data.status);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  const saveOrUpdateEmployee = (e) => {

    e.preventDefault();

    const employee = {
      name,
      email,
      department,
      salary,
      contact,
      status
    };

    updateEmployee(id, employee)
      .then((response) => {

        console.log(response.data);
        alert("Employee Updated Successfully");
         navigate("/");

      })
      .catch((error) => {
        console.log(error);
      });

  };

  return (
         <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-lg-6">
                <div className="card shadow border-0">
                    <div className="card-body p-4">

                        <h3 className="text-center fw-bold mb-4">
                            Edit Employee
                        </h3>
       <form onSubmit={saveOrUpdateEmployee}>

        <div className="mb-3">
          <label className="form-label fw-semibold">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) =>
              setName(e.target.value)}
          />
        </div>
        <br/>
        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)}
          />
        </div>
        <br/>
        <div className="mb-3">
          <label className="form-label fw-semibold">Department</label>
          <input
            type="text"
            className="form-control"
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)}
          />
        </div>
        <br/>
        <div className="mb-3">
          <label className="form-label fw-semibold">Salary</label>
          <input
            type="number"
            className="form-control"
            value={salary}
            onChange={(e) =>
              setSalary(e.target.value)}
          />
        </div>
        <br/>
        <div className="mb-3">
    <label className="form-label fw-semibold">Contact</label>
    <input
        type="text"
         className="form-control"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
    />
</div>
<br/>
<div className="mb-3">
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
<br />
        <div className="d-flex justify-content-between mt-4">

    <button
        type="button"
        className="btn btn-outline-secondary"
        onClick={() => navigate("/employees")}
    >
        Back
    </button>

    <button
        type="submit"
        className="btn text-white"
        style={{ backgroundColor: "#1F4E79" }}
    >
        Update Employee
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

export default EditEmployee;