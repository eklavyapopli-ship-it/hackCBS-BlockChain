"use client";

import { useState } from "react";

export default function CreateFundPage() {
  const [fundName, setFundName] = useState("");
  const [goal, setGoal] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = () => {
    alert(`Creating Fund: ${fundName} (${goal} ETH)`);
  };

  return (
    <div className="max-w-xl bg-white shadow-md p-8 rounded-2xl">
      <h1 className="text-2xl font-bold mb-4">Create New Fund</h1>
      <div className="space-y-4">
        <input
          className="w-full border rounded-lg px-4 py-2"
          placeholder="Fund Name"
          value={fundName}
          onChange={(e) => setFundName(e.target.value)}
        />
        <input
          className="w-full border rounded-lg px-4 py-2"
          placeholder="Goal (in ETH)"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />
        <textarea
          className="w-full border rounded-lg px-4 py-2"
          placeholder="Fund Description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          onClick={handleCreate}
          className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
        >
          Create Fund
        </button>
      </div>
    </div>
  );
}
