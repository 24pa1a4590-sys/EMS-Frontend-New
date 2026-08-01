import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeList from "./components/EmployeeList";
import EditEmployee from "./components/EditEmployee";
import AddEmployee from "./components/AddEmployee";
import ViewEmployee from "./components/ViewEmployee";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Login from "./components/Login";

function App() {
  return (
    <BrowserRouter>
       <div className="d-flex flex-column min-vh-100">
    <Navbar />
       <div className="flex-grow-1">

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/edit-employee/:id"
          element={<EditEmployee />}
        />
        <Route
          path="/add-employee"
          element={<AddEmployee />}
       />
       <Route
    path="/view-employee/:id"
    element={<ViewEmployee />}
     />
     <Route
      path="/employees"
       element={<EmployeeList />}
        />
        <Route path="/about" 
        element={<About />} 
        />
        <Route path="/contact" 
        element={<Contact />}
         />
         <Route path="/login"
           element={<Login />}
          />
      </Routes>
      </div>
      <Footer />
      </div>
    </BrowserRouter>
   
  );
}

export default App;