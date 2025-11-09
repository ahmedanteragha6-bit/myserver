const express = require("express");
const app = express();
const fs = require("fs");
const port = process.env.PORT || 3000;

app.use(express.json());

app.post("/save", (req, res) => {
  const data = JSON.stringify(req.body);
  fs.appendFileSync("data.txt", data + "\n");
  res.send("Data saved!");
});

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
