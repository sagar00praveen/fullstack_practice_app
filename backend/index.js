const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let users = ["Sagar", "Praveen"]; // temporary in-memory storage

// Get all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Add a new user
app.post('/api/users', (req, res) => {
  const { name } = req.body;
  if (name) {
    users.push(name);
    res.json({ message: "User added", users });
  } else {
    res.status(400).json({ error: "Name is required" });
  }
});

// Delete a user by index
app.delete('/api/users/:index', (req, res) => {
  const index = parseInt(req.params.index);

  if (index >= 0 && index < users.length) {
    users.splice(index, 1); // remove user
    res.json({ message: 'User deleted', users });
  } else {
    res.status(400).json({ error: 'Invalid index' });
  }
});

// Update a user by index
app.put('/api/users/:index', (req, res) => {
  const index = parseInt(req.params.index);
  const { name } = req.body;

  if (index >= 0 && index < users.length && name) {
    users[index] = name; // replace old name with new one
    res.json({ message: 'User updated', users });
  } else {
    res.status(400).json({ error: 'Invalid index or name' });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
