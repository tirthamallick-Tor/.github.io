const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Read users from users.json
function readUsers() {
  if (!fs.existsSync("users.json")) return [];
  return JSON.parse(fs.readFileSync("users.json"));
}

// Save users to users.json
function saveUsers(users) {
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
}

// ===== Signup Route =====
app.post("/signup", (req, res) => {
  const { username, password } = req.body;
  let users = readUsers();

  // Check if username already exists
  if (users.find(u => u.username === username)) {
    return res.send("❌ Username already exists. Try another one.");
  }

  // Add new user
  users.push({ username, password });
  saveUsers(users);

  res.send("✅ Signup successful! Now go back and login.");
});

// ===== Login Route =====
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  let users = readUsers();

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    res.send("✅ Login successful! Welcome " + username);
  } else {
    res.send("❌ Invalid username or password!");
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
