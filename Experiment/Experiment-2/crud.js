const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "students.txt");

function createFile() {
  fs.writeFileSync(filePath, "Aarav,21\nDiya,20\n", "utf8");
  console.log("CREATE: Added initial student records");
}

function readFile() {
  console.log("READ:");
  console.log(fs.readFileSync(filePath, "utf8"));
}

function updateFile() {
  fs.appendFileSync(filePath, "Kabir,22\n", "utf8");
  console.log("UPDATE: Appended Kabir");
}

function deleteFile() {
  fs.unlinkSync(filePath);
  console.log("DELETE: Removed students.txt");
}

createFile();
readFile();
updateFile();
readFile();
deleteFile();
