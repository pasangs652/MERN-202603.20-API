import http from "http";

const server = http.createServer((request, response) => {
    response.end("Hello, welcome to MERN stack development");
});

server.listen(8000);