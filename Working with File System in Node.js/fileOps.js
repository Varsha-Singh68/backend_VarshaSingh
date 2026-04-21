
const fs = require("fs");


fs.writeFileSync("studentLog.txt", "Student logged in\n");
console.log("File created & data written");


fs.appendFileSync("studentLog.txt", "Student viewed dashboard\n");
console.log("Data appended");


const data = fs.readFileSync("studentLog.txt", "utf-8");
console.log("File content:");
console.log(data);

