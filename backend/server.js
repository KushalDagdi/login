const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// API to receive user data
app.post("/api/user", (req, res) => {
  const { given_name, family_name, email, picture } = req.body;

  console.log("User received:", req.body);

  const user = {
    firstName: given_name,
    lastName: family_name,
    email,
    profilePicture: picture,
  };

  res.json({
    success: true,
    user,
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});