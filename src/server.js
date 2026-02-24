const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.post("/led/on", (req, res) => {
  console.log("LED ON request received");
  res.json({ message: "LED turned ON" });
});

app.post("/led/off", (req, res) => {
  console.log("LED OFF request received");
  res.json({ message: "LED turned OFF" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});