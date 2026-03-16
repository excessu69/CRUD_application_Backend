const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

let nextId = 3;

let notes = [
  { id: 1, content: "Первая заметка" },
  { id: 2, content: "Вторая заметка" },
];

app.get("/notes", (req, res) => {
  console.log("GET notes");
  res.json(notes);
});

app.post("/notes", (req, res) => {
  console.log("POST note:", req.body);

  const { content } = req.body;

  const newNote = {
    id: nextId++,
    content,
  };

  notes.push(newNote);

  res.status(201).json(newNote);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  console.log("DELETE note:", id);

  notes = notes.filter((note) => note.id !== id);

  res.status(204).send();
});

const PORT = process.env.PORT || 7070;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
