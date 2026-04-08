import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./css/admin.css";

const AdminDashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [form, setForm] = useState({
    name: "",
    party: "",
    image: ""
  });

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCandidates();
  }, []);

  // ✅ Fetch Candidates
  const fetchCandidates = async () => {
    try {
      setLoading(true);
      const res = await API.get("/candidates");
      setCandidates(res.data);
    } catch (err) {
      alert("Error fetching candidates");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Add / Update Candidate
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/candidates/${editId}`, form);
        alert("Updated Successfully ✅");
      } else {
        await API.post("/candidates", form);
        alert("Candidate Added ✅");
      }

      setForm({ name: "", party: "", image: "" });
      setEditId(null);
      fetchCandidates();

    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  // ✅ Delete Candidate
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await API.delete(`/candidates/${id}`);
      alert("Deleted Successfully ❌");
      fetchCandidates();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  // ✅ Edit Candidate
  const handleEdit = (c) => {
    setForm({
      name: c.name,
      party: c.party,
      image: c.image || ""
    });
    setEditId(c._id);
  };

  return (
    <div className="admin-container">

      <h2>⚙️ Admin Dashboard</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="admin-form">

        <input
          name="name"
          placeholder="Candidate Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="party"
          placeholder="Party Name"
          value={form.party}
          onChange={handleChange}
          required
        />
        <input
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />

        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />

        <button type="submit">
          {editId ? "Update Candidate ✏️" : "Add Candidate ➕"}
        </button>

      </form>

      {/* LOADING */}
      {loading && <p style={{ color: "white" }}>Loading...</p>}

      {/* LIST */}
      <div className="admin-list">
        {candidates.map((c) => (
          <div key={c._id} className="admin-card">

            <img
              src={c.image || "https://via.placeholder.com/100"}
              alt={c.name}
            />

            <h3>{c.name}</h3>
            <p>{c.party}</p>
            <p>{c.age}</p>

            <div className="actions">
              <button onClick={() => handleEdit(c)}>✏️ Edit</button>
              <button onClick={() => handleDelete(c._id)}>🗑 Delete</button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default AdminDashboard;
