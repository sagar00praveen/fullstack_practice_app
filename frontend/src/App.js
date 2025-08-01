import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const API_URL = "http://localhost:5000/api/users";

  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editName, setEditName] = useState("");

  // Fetch users from backend
  useEffect(() => {
    axios.get(API_URL)
      .then(res => setUsers(res.data))
      .catch(err => console.error("Error fetching users:", err));
  }, []);

  const handleAddUser = () => {
    if (newUser.trim()) {
      axios.post(API_URL, { name: newUser })
        .then(res => {
          setUsers(res.data.users);
          setNewUser("");
        })
        .catch(err => console.error("Error adding user:", err));
    }
  };

  const handleDeleteUser = (index) => {
    axios.delete(`${API_URL}/${index}`)
      .then(res => setUsers(res.data.users))
      .catch(err => console.error("Error deleting user:", err));
  };

  const handleUpdateUser = () => {
    if (editName.trim()) {
      axios.put(`${API_URL}/${editingIndex}`, { name: editName })
        .then(res => {
          setUsers(res.data.users);
          setEditingIndex(null);
          setEditName("");
        })
        .catch(err => console.error("Error updating user:", err));
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>User Manager (Full Stack)</h2>

      {/* Add User */}
      <input
        type="text"
        value={newUser}
        onChange={(e) => setNewUser(e.target.value)}
        placeholder="Enter name"
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <button onClick={handleAddUser}>Add</button>

      {/* Edit User */}
      {editingIndex !== null && (
        <div style={{ marginTop: '10px' }}>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Enter new name"
          />
          <button onClick={handleUpdateUser}>Save</button>
          <button onClick={() => setEditingIndex(null)}>Cancel</button>
        </div>
      )}

      {/* User List */}
      {users.length === 0 ? (
        <p>No users found. Add one above.</p>
      ) : (
        <ul>
          {users.map((user, index) => (
            <li key={index}>
              👤 {user}
              <button
                onClick={() => handleDeleteUser(index)}
                style={{ marginLeft: '10px', color: 'red' }}
              >
                Delete
              </button>
              <button
                onClick={() => {
                  setEditingIndex(index);
                  setEditName(user);
                }}
                style={{ marginLeft: '10px' }}
              >
                Edit
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
