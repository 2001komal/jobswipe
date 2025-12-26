const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../data/users.json');

// Read all users
function readUsers() {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data || "[]");
  } catch (err) {
    return [];
  }
}

// Save users
function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// --- LOGIN ROUTE ---
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  console.log(`\n[LOGIN ATTEMPT] Email: ${email}`);

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const users = readUsers();
  const user = users.find(u => u.email === email);

  if (!user) {
    console.log(`[LOGIN FAILED] User not found: ${email}`);
    return res.status(401).json({ success: false, message: 'User not found.' });
  }

  // SIMPLE PASSWORD MATCH (plain text)
  if (password !== user.password) {
    console.log(`[LOGIN FAILED] Wrong password for: ${email}`);
    return res.status(401).json({ success: false, message: 'Invalid password.' });
  }

  console.log(`[LOGIN SUCCESS] ${user.email} (${user.role})`);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    role: user.role,
    user: {
      id: user.id,
      email: user.email,
      name: user.name || ""
    }
  });
});

// --- SIGNUP ROUTE ---
router.post('/createacc', (req, res) => {
  const { email, password, role } = req.body;
  console.log('--- CREATE ACCOUNT ROUTE HIT ---');

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const users = readUsers();
  const existing = users.find(u => u.email === email);

  if (existing) {
    return res.status(409).json({ success: false, message: 'User already exists with this email.' });
  }

  // STORE PASSWORD AS PLAIN TEXT
  const newUser = {
    id: Date.now().toString(),
    email,
    password, // <-- NO HASHING
    role: role || 'user'
  };

  users.push(newUser);
  saveUsers(users);

  return res.status(201).json({ success: true, message: 'Account created successfully!' });
});

module.exports = router;
