const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let bins = [];

app.post('/api/bin', (req, res) => {
  bins.push(req.body);
  console.log("Data received:", req.body);
  res.send("OK");
});

app.get('/api/bins', (req, res) => {
  res.json(bins);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
