const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const USERS_FILE = "./users.json";

// ✅ SIGNUP (Register New Student)
app.post("/signup", (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ message: "Name and password required" });
  }

  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  const existingUser = users.find((u) => u.name === name);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists!" });
  }

  users.push({ name, password });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  res.status(201).json({ message: "Signup successful!" });
});

// ✅ LOGIN (Existing Student)
app.post("/login", (req, res) => {
  const { name, password } = req.body;
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  const user = users.find((u) => u.name === name && u.password === password);

  if (user) {
    res.json({ message: `Welcome, ${name}! Access granted ✅` });
  } else {
    res.status(401).json({ message: "Invalid credentials ❌" });
  }
});

// 🚀 Start Server
app.listen(3000, () => {
  console.log("Gatekeeper running at http://localhost:3000");
});
