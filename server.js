const express = require('express');
const app = express();
const port = 3000;

const notes = [];

app.use(express.json()); // middleware to parse JSON request bodies

app.post('/notes', (req, res) => {
  const note = req.body;
  notes.push(note);
  res.send({ message: 'Note added successfully', note });
});

app.get('/notes', (req, res) => {
  res.send(notes);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});