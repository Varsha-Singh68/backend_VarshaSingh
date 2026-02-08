const http = require("http");
const fs = require("fs");

http.createServer((req, res) => {
    
    if (req.url === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    const date = new Date().toLocaleString();

    fs.appendFile(
        "log.txt",
        `${date}:New request recorded\n`,
        (err) => {
            if (err) console.log(err);
        }
    );

    res.setHeader("varsha", "*");
    res.write("server");
    res.end("server responded successfullly");

}).listen(8000, "localhost", (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("server is listening on http://localhost:8000");
});