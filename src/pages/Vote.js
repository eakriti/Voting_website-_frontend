import React from "react";
import API from "../services/api";

const Vote = ({ candidateId }) => {

  const vote = async () => {
    try {
      await API.post(`/candidates/vote/${candidateId}`);
      alert("Voted successfully");
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return <button onClick={vote}>Vote</button>;
};

export default Vote;
