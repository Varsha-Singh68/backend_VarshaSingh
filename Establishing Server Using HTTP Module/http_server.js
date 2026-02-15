// http_server.js

const http = require("http");

const server = http.createServer((req, res) => {

    res.writeHead(200, { "Content-Type": "text/plain" });

    if (req.url === "/") {
        res.end("Welcome to Node HTTP Server");
    }
    else if (req.url === "/about") {
        res.end("About Page - Pure Node.js");
    }
    else if (req.url === "/api") {
        res.end("API endpoint working");
    }
    else {
        res.end("404 Not Found");
    }
});

server.listen(8080, () => {
    console.log("Server running on port 8080");
});