const express = require("express");

const app = express();
const PORT = Number(process.env.PORT) || 3005;

app.use(express.json());

let students = [
  { id: 1, name: "Aarav", branch: "CSE", age: 20 },
  { id: 2, name: "Diya", branch: "IT", age: 21 }
];

app.get("/students", (_req, res) => {
  res.status(200).json(students);
});

app.get("/students/:id", (req, res) => {
  const student = students.find((item) => item.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  return res.status(200).json(student);
});

app.post("/students", (req, res) => {
  if (!req.body.name || !req.body.branch || !req.body.age) {
    return res.status(400).json({ message: "name, branch and age are required" });
  }

  const student = {
    id: students.length ? Math.max(...students.map((item) => item.id)) + 1 : 1,
    name: req.body.name,
    branch: req.body.branch,
    age: Number(req.body.age)
  };
  students.push(student);
  return res.status(201).json(student);
});

app.put("/students/:id", (req, res) => {
  const index = students.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students[index] = { ...students[index], ...req.body, id: students[index].id };
  return res.status(200).json(students[index]);
});

app.delete("/students/:id", (req, res) => {
  const index = students.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deleted = students.splice(index, 1)[0];
  return res.status(200).json({ message: "Student deleted", student: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
