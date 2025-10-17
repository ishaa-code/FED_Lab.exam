import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentForm from "./StudentForm";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>Student Portal</h1>
        <Link to="/studentform">Go to Student Form</Link>

        <Routes>
          <Route path="/studentform" element={<StudentForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
