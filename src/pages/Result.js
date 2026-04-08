import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./css/result.css";

const Results = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await API.get("/candidates/vote/count");
      setResults(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Find max votes
  const maxVotes = Math.max(...results.map(r => r.voteCount), 0);

  return (
    <div className="results-container">

      <h2 className="title">📊 Election Results</h2>

      <div className="results-list">
        {results.map((r, index) => (
          <div
            key={index}
            className={`result-card ${r.voteCount === maxVotes ? "winner" : ""}`}
          >
            <h3>
              {r.party}
              {r.voteCount === maxVotes && " 🏆"}
            </h3>

            <p>{r.voteCount} Votes</p>

            {/* Progress Bar */}
            <div className="progress-bar">
              <div
                className="progress"
                style={{
                  width: `${(r.voteCount / maxVotes) * 100}%`
                }}
              ></div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Results;
