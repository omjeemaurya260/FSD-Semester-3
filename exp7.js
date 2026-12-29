/* global use, db */
const database = "collegeDB";
const collection = "students";

// Database select aur collection create
use(database);
db.createCollection(collection);

// Pehla student record insert
db.students.insertOne({
  rollNo: 101,
  name: "Rahul Sharma",
  branch: "CSE",
  marks: 85
});

// Insert hua data verify karne ke liye find
db.students.find();