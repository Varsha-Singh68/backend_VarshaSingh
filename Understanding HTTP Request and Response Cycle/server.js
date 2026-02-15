const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {

    // parse URL
    const parsedUrl = url.parse(req.url, true);

    console.log("----- New Request -----");
    console.log("Method:", req.method);
    console.log("URL:", req.url);
    console.log("Headers:", req.headers);
    console.log("Query:", parsedUrl.query);

    res.writeHead(200, { "Content-Type": "application/json" });

    // Custom response based on method
    if (req.method === "GET") {
        res.end(JSON.stringify({
            message: "GET request received",
            query: parsedUrl.query
        }));
    }
    else if (req.method === "POST") {
        res.end(JSON.stringify({
            message: "POST request received"
        }));
    }
    else {
        res.end(JSON.stringify({
            message: "Other request received"
        }));
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});