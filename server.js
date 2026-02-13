require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const User = require("./modules/user");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());


// Save User
app.post("/api/users", async (req, res) => {
  try {
    const { name, email, age, password } = req.body;

    const user = new User({ name, email, age, password });
    const savedUser = await user.save();

    res.status(201).json(savedUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Get All Users
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
