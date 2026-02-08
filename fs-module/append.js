const fs = require("fs");
fs.appendFile("file.txt", "New Line\n", (err) => {
    if (err) console.log(err);
});
