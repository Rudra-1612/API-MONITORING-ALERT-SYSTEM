const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

let logs = []; // store API logs

app.get("/logs", (req, res) => {
  res.json(logs);
});

// receive logs from monitor
app.post("/log", (req, res) => {
  logs.push(req.body);
  res.json({ message: "Logged" });
});

app.listen(5000, () => console.log("Server running on 5000"));