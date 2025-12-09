import React, { useState, useEffect } from "react";
import axios from "axios";

const CustomerForm = () => {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", address: "", phone: "" });
  const [editId, setEditId] = useState(null);

  const fetchCustomers = () => {
    axios.get("http://localhost:5000/customers")
      .then(res => setCustomers(res.data));
  };

  useEffect(() => { fetchCustomers(); }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editId) {
      axios.put(`http://localhost:5000/customers/${editId}`, form)
        .then(() => { fetchCustomers(); setForm({ name: "", address: "", phone: "" }); setEditId(null); });
    } else {
      axios.post("http://localhost:5000/customers", form)
        .then(() => { fetchCustomers(); setForm({ name: "", address: "", phone: "" }); });
    }
  };

  const handleEdit = c => {
    setForm({ name: c.name, address: c.address, phone: c.phone });
    setEditId(c.id);
  };

  const handleDelete = id => {
    axios.delete(`http://localhost:5000/customers/${id}`).then(fetchCustomers);
  };

  return (
    <div>
      <h2>{editId ? "Edit Customer" : "Add Customer"}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      <h3>Customer List</h3>
      <ul>
        {customers.map(c => (
          <li key={c.id}>
            {c.name} - {c.address} - {c.phone} 
            <button onClick={() => handleEdit(c)}>Edit</button>
            <button onClick={() => handleDelete(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CustomerForm;
