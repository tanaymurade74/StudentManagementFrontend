import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StudentView from "./StudentView";
import StudentForm from "./StudentForm";
import StudentDetail from "./StudentDetail";
import ClassView from "./ClassView";
import SchoolStats from "./SchoolStats";
import { Link } from "react-router-dom";
function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Router>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
          <Link className="navbar-brand" to="/">
            Student App
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav">
              <Link className="nav-link" to="/">
                Students
              </Link>
              <Link className="nav-link" to="/classView">
                Class View
              </Link>
              <Link className="nav-link" to="/classStats">
                School Stats
              </Link>
            </div>
          </div>
        </nav>
        <div className="flex-grow-1 pb-5 mb-5">
        <Routes>
          <Route path="/" element={<StudentView />} />
          <Route path="/addStudent" element={<StudentForm />} />
          <Route path="/studentDetails/:id" element={<StudentDetail />} />
          <Route path="/classStats" element={<SchoolStats />} />
          <Route path="/classView" element={<ClassView />} />
        </Routes>
        </div>
         <footer className="bg-dark text-light text-center py-2 mt-auto fixed-bottom">
        <p className="mb-1">Student Management App</p>
        
      </footer>
      </Router>

     
    </div>
  );
}

export default App;
