use("studentDB");

const students = db.getCollection("students");

print("Inserting five student records...");
const insertResult = students.insertMany([
  { name: "Aarav", age: 19, course: "B.Tech CSE", city: "Ghaziabad" },
  { name: "Diya", age: 21, course: "B.Tech IT", city: "Noida" },
  { name: "Kabir", age: 22, course: "BCA", city: "Delhi" },
  { name: "Meera", age: 20, course: "B.Tech CSE", city: "Meerut" },
  { name: "Rohan", age: 23, course: "BCA", city: "Ghaziabad" }
]);
printjson(insertResult);

print("\nAll student records:");
printjson(students.find().toArray());

print("\nStudents older than 20:");
printjson(students.find({ age: { $gt: 20 } }).toArray());

print("\nUpdating Diya's age to 22:");
printjson(students.updateOne(
  { name: "Diya" },
  { $set: { age: 22 } }
));

print("\nDeleting Meera:");
printjson(students.deleteOne({ name: "Meera" }));

print("\nFinal collection contents:");
printjson(students.find().toArray());
