import React, { useState } from "react";

function StudentForm() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [studentClass, setStudentClass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Form Submitted!\nName: ${name}\nAge: ${age}\nClass: ${studentClass}`);
    setName("");
    setAge("");
    setStudentClass("");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Student Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label><br />
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} /><br /><br />

        <label>Age:</label><br />
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} /><br /><br />

        <label>Class:</label><br />
        <input type="text" value={studentClass} onChange={(e) => setStudentClass(e.target.value)} /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default StudentForm;
