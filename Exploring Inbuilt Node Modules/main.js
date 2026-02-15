// main.js

// Import modules
const os = require("os");
const path = require("path");
const url = require("url");
const fs = require("fs");

console.log("===== OS MODULE =====");
console.log("Platform:", os.platform());
console.log("CPU Architecture:", os.arch());
console.log("Free Memory:", os.freemem());
console.log("Home Directory:", os.homedir());

console.log("\n===== PATH MODULE =====");
const filePath = path.join(__dirname, "logs", "student.txt");
console.log("Joined Path:", filePath);
console.log("File Extension:", path.extname(filePath));

console.log("\n===== URL MODULE =====");
const myUrl = new url.URL("https://example.com/student?id=101&name=Arjun");
console.log("Host:", myUrl.host);
console.log("Pathname:", myUrl.pathname);
console.log("Search Params:", myUrl.searchParams.get("name"));

console.log("\n===== FILE SYSTEM OPERATIONS =====");

// File creation & writing
fs.writeFileSync("studentLog.txt", "Student logged in\n");
console.log("File created and written");

// Append data
fs.appendFileSync("studentLog.txt", "Student opened module\n");
console.log("Data appended");

// Read data
const data = fs.readFileSync("studentLog.txt", "utf-8");
console.log("File Content:\n", data);