import React, { useState } from 'react';

export default function UserDashboard() {
  const [name, setName] = useState("");
  const [showProfile, setShowProfile] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [count, setCount] = useState(0);
  const [profile, setProfile] = useState({
    age: "",
    email: ""
  });

  const addTask = () => {
    setTasks([...tasks, `Task ${tasks.length + 1}`]);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 pt-18 text-gray-800 font-sans">
      <div className="max-w-xl mx-auto bg-white shadow-md rounded-xl p-6 space-y-6">
        <h1 className="text-3xl font-bold text-center text-blue-600">👤 User Dashboard</h1>

        {/* Name Input */}
        <div>
          <label className="block mb-1 text-sm font-medium">Enter Your Name</label>
          <input
            className="border border-gray-300 rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            placeholder="Type your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <p className="mt-2 text-gray-700">Hello, <strong>{name || "Guest"}</strong> 👋</p>
        </div>

        {/* Toggle Profile */}
        <div>
          <button
            className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 py-2 rounded w-full"
            onClick={() => setShowProfile(!showProfile)}
          >
            {showProfile ? "Hide" : "Show"} Profile Info
          </button>
        </div>

        {/* Profile Info */}
        {showProfile && (
          <div className="bg-gray-50 border rounded-lg p-4 space-y-3">
            <h2 className="text-lg font-semibold text-gray-700">Profile Information</h2>
            <input
              type="text"
              name="age"
              placeholder="Age"
              value={profile.age}
              onChange={handleProfileChange}
              className="border border-gray-300 rounded px-3 py-2 w-full"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={profile.email}
              onChange={handleProfileChange}
              className="border border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>
        )}

        {/* Counter */}
        <div className="text-center">
          <p className="mb-2 text-lg">You clicked <strong>{count}</strong> times.</p>
          <button
            className="bg-green-500 hover:bg-green-600 transition text-white px-4 py-2 rounded"
            onClick={() => setCount(count + 1)}
          >
            Increment
          </button>
        </div>

        {/* Task List */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold text-gray-700">📝 Task List</h2>
            <button
              className="bg-purple-500 hover:bg-purple-600 transition text-white px-3 py-1 rounded"
              onClick={addTask}
            >
              Add Task
            </button>
          </div>
          {tasks.length === 0 ? (
            <p className="text-sm text-gray-500">No tasks added yet.</p>
          ) : (
            <ul className="list-disc list-inside space-y-1">
              {tasks.map((task, index) => (
                <li key={index} className="text-gray-800">{task}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
