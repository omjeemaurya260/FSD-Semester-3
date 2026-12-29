/* global db, use */
use("studentDB");

db.createCollection("students");

print("Student collection is ready:");
printjson(db.getCollectionInfos({ name: "students" }));
