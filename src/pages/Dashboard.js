import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./css/dashboard.css";

const Dashboard = () => {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await API.get("/candidates");
      setCandidates(res.data);
      console.log("DATA:", res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const vote = async (id) => {
    try {
      await API.post(`/candidates/vote/${id}`);
      alert("Vote successful ");
      fetchCandidates();
    } catch (err) {
      alert(err.response?.data?.message || "Error voting ");
    }
  };

  return (
    <div className="dashboard">

      <h2 className="title">Vote Your Candidate</h2>

      <div className="card-grid">
        {candidates.map((c) => (
          <div key={c._id} className="card">

            <div className="avatar">
              {c.name.charAt(0).toUpperCase()}
            </div>

            <div className="card-body">
              <h3>{c.name}</h3>
              <p className="party">🏛️ {c.party}</p>

              <p className="votes">🗳️ {c.voteCount} Votes</p>

              <button onClick={() => vote(c._id)} className="vote-btn">
                Vote Now
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;
