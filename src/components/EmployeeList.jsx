import { useEffect, useState } from "react";
import { getAllEmployees ,
           deleteEmployee
} from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOption, setSortOption] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [filterBy, setFilterBy] = useState("all");
    const employeesPerPage = 5;
    const indexOfLastEmployee = currentPage * employeesPerPage;
    const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees()
            .then((response) => {
                console.log(response.data);
                setEmployees(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);
     const totalEmployees = employees.length;

const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
).length;

const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive"
).length;

    const currentEmployees = employees
    .filter((emp) =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
        if (sortOption === "asc") {
            return a.name.localeCompare(b.name);
        }

        if (sortOption === "desc") {
            return b.name.localeCompare(a.name);
        }

        return 0;
    })
    .slice(indexOfFirstEmployee, indexOfLastEmployee);
    const totalPages = Math.ceil(
    employees
        .filter((emp) =>
            emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.department.toLowerCase().includes(searchTerm.toLowerCase())
        ).length / employeesPerPage
);

    const removeEmployee = (id) => {

const confirmDelete =
        window.confirm(
            "Are you sure you want to delete?"
        );

    if (!confirmDelete) {
        return;
    }
    deleteEmployee(id)
        .then(() => {

            alert("Employee Deleted Successfully");

            getAllEmployees()
                .then((response) => {
                    setEmployees(response.data);
                });

        })
        .catch((error) => {
            console.log(error);
        });
};

    return (

        <div className="container py-4">

          

       {/* ================= Heading + Add Button ================= */}
       <div className="d-flex justify-content-between align-items-center mb-3">

        <h3 className="fw-bold mb-0"
          style={{ color: "#2d3e70" }}
        >Employees</h3>

        <button
           className="btn text-white"
           style={{ backgroundColor: "#2d3e70" }}
           onClick={() => navigate("/add-employee")}
        >
        + Add Employee
       </button>
     </div>
       
       {/* ================= Employee Statistics Cards ================= */}

<div className="d-flex gap-4 mb-3 fs-5">

    <span className="fw-semibold">
        👥 Total: {totalEmployees}
    </span>

    <span className="fw-semibold text-success">
         Active: {activeEmployees}
    </span>

    <span className="fw-semibold text-danger">
         Inactive: {inactiveEmployees}
    </span>

</div>

      {/* ================= Search / Filter / Sort ================= */}

      <div className="d-flex justify-content-between align-items-center mb-3">
     {/* Search Box */}
    <input
        type="text"
        className="form-control shadow-sm"
        style={{ width: "320px" }}
        placeholder="Search by name, email or department..."
        value={searchTerm}
        onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
        }}
    />
    {/* Filter Dropdown */}
    <select
        className="form-select shadow-sm"
        style={{ width: "180px" }}
        value={filterBy}
        onChange={(e) => setFilterBy(e.target.value)}
    >
        <option value="all">All</option>
        <option value="name">Name</option>
        <option value="email">Email</option>
        <option value="department">Department</option>
    </select>

    {/* Sort Dropdown */}
    <div className="d-flex align-items-center">

        <label className="me-2 fw-semibold">
            Sort By
        </label>

        <select
            className="form-select shadow-sm"
            style={{ width: "180px" }}
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
        >
            <option value="">Select</option>
            <option value="asc">Name (A-Z)</option>
            <option value="desc">Name (Z-A)</option>
        </select>

    </div>

</div>
        {/* ================= Employee Table ================= */}
      <div className="table-responsive shadow-sm rounded">

       <table className="table table-bordered table-hover text-center align-middle mb-0">
            <thead style={{ backgroundColor: "#2d3e70", color: "white" }}>
  
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {currentEmployees.length > 0 ? (
                currentEmployees
                       .filter((emp) => {
    const search = searchTerm.toLowerCase();

    if (filterBy === "name") {
        return emp.name.toLowerCase().includes(search);
    }

    if (filterBy === "email") {
        return emp.email.toLowerCase().includes(search);
    }

    if (filterBy === "department") {
        return emp.department.toLowerCase().includes(search);
    }

    return (
        emp.name.toLowerCase().includes(search) ||
        emp.email.toLowerCase().includes(search) ||
        emp.department.toLowerCase().includes(search)
    );
})
                       .sort((a, b) => {
                            if (sortOption === "asc") {
                               return a.name.localeCompare(b.name);
                       }

                         if (sortOption === "desc") {
                            return b.name.localeCompare(a.name);
                         }

                       return 0;
                  })
                .map((emp) => (
                    <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.department}</td>
                        <td>{emp.salary.toLocaleString()}</td>
                        <td>{emp.contact}</td>  
                        <td>
    {emp.status === "Active" ? (
        <span className="badge rounded-pill bg-success px-3 py-2">Active</span>
    ) : (
        <span className="badge rounded-pill bg-danger px-3 py-2">Inactive</span>
    )}
</td>
                        <td>
                            <div className="d-flex justify-content-center gap-2">

                            <button
                            className="btn btn-sm btn-outline-primary"
                           onClick={() =>
                           navigate(`/view-employee/${emp.id}`)
                            }
                            >
                            View
                           </button>
                             <button
                               className="btn btn-sm btn-outline-success"
                                 onClick={() => navigate(`/edit-employee/${emp.id}`) }
                             >
                             Edit
                            </button>
                            <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() =>
                            removeEmployee(emp.id)
                            }
                           >
                            Delete
                         </button>
                         </div>
                         </td>
                    </tr>
                ))
                ) : (
        <tr>
            <td colSpan="8" className="text-center text-muted">
                No employees found.
            </td>
        </tr>
    )}
            </tbody>
        </table>
        </div>
          {/* ================= Pagination ================= */}
        <div className="d-flex justify-content-between align-items-center mt-2">

    <p className="mb-0">
    Showing {indexOfFirstEmployee + 1} to{" "}
    {Math.min(indexOfLastEmployee, employees.length)} of{" "}
    {employees.length} entries
</p>
    <nav>
        <ul className="pagination mb-0">

            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button className="page-link"
                onClick={() => setCurrentPage(currentPage - 1)}>
                    Previous
                </button>
            </li>

            <li className="page-item active">
                <button 
                className="page-link text-white"
                style={{ backgroundColor: "#2d3e70", borderColor: "#2d3e70" }}
                >
                    {currentPage}
                </button>
            </li>

            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <button className="page-link"
                onClick={() => setCurrentPage(currentPage + 1)}>
                    Next
                </button>
            </li>

        </ul>
    </nav>

</div>
</div>
);
}
export default EmployeeList;