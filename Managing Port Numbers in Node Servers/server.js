// server.js
const http = require("http");

// read port from environment OR default
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`Server running on port ${PORT}`);
});

server.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});