
import React, { useState, useEffect } from "react";
import axios from "axios";


const EmployeeForm = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: "", position: "", salary: "", hireDate: "" });
  const [editId, setEditId] = useState(null);

  const fetchEmployees = () => {
    axios.get("http://localhost:5000/employees")
      .then(res => setEmployees(res.data));
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editId) {
      axios.put(`http://localhost:5000/employees/${editId}`, form)
        .then(() => { fetchEmployees(); setForm({ name: "", position: "", salary: "", hireDate: "" }); setEditId(null); });
    } else {
      axios.post("http://localhost:5000/employees", form)
        .then(() => { fetchEmployees(); setForm({ name: "", position: "", salary: "", hireDate: "" }); });
    }
  };

  const handleEdit = emp => {
    setForm({ name: emp.name, position: emp.position, salary: emp.salary, hireDate: emp.hire_date });
    setEditId(emp.id);
  };

  const handleDelete = id => {
    axios.delete(`http://localhost:5000/employees/${id}`).then(fetchEmployees);
  };

  return (
    <div>
      <h2>{editId ? "Edit Employee" : "Add Employee"}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="position" placeholder="Position" value={form.position} onChange={handleChange} />
        <input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} />
        <input name="hireDate" placeholder="Hire Date" value={form.hireDate} onChange={handleChange} />
    
        <button type="submit">{editId ? "Update" : "Add"}</button>
        </form>
        <h3>Employee List</h3>
        <ul>
        {employees.map(emp => (
            <li key={emp.id}>       
            {emp.name} - {emp.position} - {emp.salary} - {emp.hire_date}
            <button onClick={() => handleEdit(emp)}>Edit</button>
            <button onClick={() => handleDelete(emp.id)}>Delete</button>
            </li>
        ))}
        </ul>
    </div>
  );
};


export default EmployeeForm;