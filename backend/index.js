const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors()); // ✅ allow frontend requests
app.use(express.json());

// simple login route
app.get("/login", (req, res) => {
  const { username, password } = req.query;

  if (username === "admin" && password === "1234") {
    res.send("✅ Login successful");
  } else {
    res.send("❌ Invalid username or password");
  }
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
